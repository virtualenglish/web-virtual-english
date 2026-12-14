#!/usr/bin/env python3
"""Vídeo vertical (1080x1920) de un truco de inglés, a partir de tools/trucos.json.

Uso:  python3 tools/truco_video/make.py <slug> [preview]
Necesita: pip install playwright · chromium (CHROME) · ffmpeg · acceso a la API de Gemini
(generativelanguage.googleapis.com; en las sesiones de Claude la clave la pone el proxy).
Escribe assets/video/truco-<slug>.mp4 y assets/img/truco-<slug>.jpg (portada) y, si existe,
una copia en /mnt/project-files/trucos/ para subir a TikTok / Instagram.
"""
import asyncio, base64, json, os, shutil, subprocess, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
CHROME = os.environ.get('CHROME', '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
MODEL = os.environ.get('TTS_MODEL', 'gemini-2.5-flash-preview-tts')
FALLBACK = os.environ.get('TTS_FALLBACK', 'gemini-2.5-pro-preview-tts')
FPS = 30
TEMPO = float(os.environ.get('TEMPO', '1.06'))
WORK = os.environ.get('WORK', '/tmp/truco_work')
FEM = ('Sulafat', 'Kore', 'Gacrux', 'Vindemiatrix', 'Aoede')
ES = ('Lee este texto con acento de España (castellano de Madrid, con la z y la c pronunciadas como en España, distinción '
      'entre s y z), nunca latinoamericano. Eres {w} profesor{a} de inglés español{a2} grabando un vídeo corto para TikTok: '
      'voz cercana, clara y con energía, ritmo ágil. Si aparecen palabras en inglés, pronúncialas con buen acento inglés. '
      'Lee solo el texto, sin añadir nada.\n\nTexto: ')
EN = ('Say the following in clear, natural British English, slowly and distinctly, like a teacher modelling '
      'pronunciation for students. Read only the text.\n\nText: ')

def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

def tts(text, voice, en, out):
    if os.path.exists(out):
        return
    fem = voice in FEM
    st = EN if en else ES.format(w='una' if fem else 'un', a='a' if fem else '', a2='a' if fem else '')
    body = {'contents': [{'parts': [{'text': st + text}]}],
            'generationConfig': {'responseModalities': ['AUDIO'],
                                 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    r = None
    for k in range(10):
        model = MODEL if k < 4 else FALLBACK  # si se agota la cuota del modelo principal, usa el de reserva
        try:
            req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
                                         data=json.dumps(body).encode(),
                                         headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GEMINI_API_KEY', 'dummy')})
            r = json.load(urllib.request.urlopen(req, timeout=180))
            if 'content' in r['candidates'][0]:
                break
            print('TTS sin audio', r['candidates'][0].get('finishReason'), 'reintento'); r = None; continue
        except urllib.error.HTTPError as e:
            if e.code in (400, 429, 500, 503):
                print('TTS', model, e.code, 'reintento'); time.sleep(20); continue
            raise
        except (TimeoutError, urllib.error.URLError, ConnectionError) as e:
            print('TTS', model, 'error de red', e, 'reintento'); time.sleep(5); continue
    pcm = base64.b64decode(r['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    open(out + '.pcm', 'wb').write(pcm)
    tr = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', out + '.pcm',
                    '-af', f'{tr},atempo={TEMPO}', '-ar', '48000', out], check=True)
    os.remove(out + '.pcm')

def timeline(t):
    voice = t.get('voice', 'Charon')
    scenes, placed, now, n = [], [], 0.0, 0
    for i, sc in enumerate(t['video']['scenes']):
        t0 = now
        cur = now + (0.3 if i == 0 else 0.2)
        lines, slots, pause = [], [], None
        for it in sc['say']:
            if isinstance(it, str):
                it = {'t': it}
            if 'pause' in it:
                slots.append(cur); pause = {'a': cur, 'b': cur + it['pause']}; cur += it['pause'] + 0.2
                continue
            f = os.path.join(WORK, t['slug'], f'{n:02d}.wav'); n += 1
            tts(it['t'], voice, it.get('en', False), f)
            d = dur(f)
            slots.append(cur)
            lines.append({'a': cur, 'b': cur + d, 'text': it.get('cap', it['t']), 'en': it.get('en', False)})
            placed.append((f, cur)); cur += d + (0.35 if it.get('en') else 0.18)
        cur += sc.get('hold', 0.35)
        scenes.append({'type': sc.get('type', 'els'), 'els': sc.get('els', []), 't0': t0, 't1': cur,
                       'lines': lines, 'slots': slots, 'pause': pause})
        now = cur
    return scenes, now, placed

def mix(placed, T, out):
    cmd = ['ffmpeg', '-y', '-v', 'error']
    for f, _ in placed:
        cmd += ['-i', f]
    parts = [f'[{i}:a]aresample=48000,adelay={int(a*1000)}|{int(a*1000)},apad[a{i}]' for i, (f, a) in enumerate(placed)]
    n = len(placed)
    fc = ';'.join(parts) + ';' + ''.join(f'[a{i}]' for i in range(n)) + \
        f'amix=inputs={n}:normalize=0:duration=longest,atrim=0:{T:.3f},highpass=f=60,acompressor=threshold=-20dB:ratio=2.2:attack=10:release=150:makeup=1.5,loudnorm=I=-14:TP=-1.5:LRA=7[out]'
    subprocess.run(cmd + ['-filter_complex', fc, '-map', '[out]', '-ac', '2', '-c:a', 'aac', '-b:a', '160k', out], check=True)

async def render(data, T, out, shots=None):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('PAGE ERROR', e))
        await pg.goto('file://' + os.path.join(HERE, 'render.html'))
        await pg.evaluate('d=>setup(d)', data)
        await pg.wait_for_timeout(300)
        if shots:
            for tt, path in shots:
                await pg.evaluate(f'render({tt})'); await pg.wait_for_timeout(50)
                await pg.screenshot(path=path, type='jpeg', quality=85)
        else:
            ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
            for f in range(int(T * FPS)):
                await pg.evaluate(f'render({f / FPS})')
                ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close(); ff.wait()
        await b.close()

def main():
    slug = sys.argv[1]
    allt = json.load(open(os.path.join(ROOT, 'tools', 'trucos.json'), encoding='utf-8'))
    t = next(x for x in allt if x['slug'] == slug)
    os.makedirs(os.path.join(WORK, slug), exist_ok=True)
    scenes, T, placed = timeline(t)
    print('Duración', round(T, 1), 's ·', [round(s['t0'], 1) for s in scenes])
    data = {'scenes': scenes, 'T': T, 'level': t['level'], 'ctaTitle': t['video'].get('cta', f"Domina el {t['level']}")}
    w = os.path.join(WORK, slug)
    if len(sys.argv) > 2 and sys.argv[2] == 'preview':
        shots = []
        for i, s in enumerate(scenes):
            shots.append((s['t1'] - 0.1, os.path.join(w, f'prev_{i:02d}.jpg')))
        asyncio.run(render(data, T, None, shots))
        subprocess.run(['ffmpeg', '-y', '-v', 'error'] + sum([['-i', p] for _, p in shots], []) +
                       ['-filter_complex', ''.join(f'[{i}:v]scale=270:-1[v{i}];' for i in range(len(shots))) +
                        ''.join(f'[v{i}]' for i in range(len(shots))) + f'hstack={len(shots)}', os.path.join(w, 'preview.jpg')], check=True)
        print('preview', os.path.join(w, 'preview.jpg'))
        return
    mix(placed, T, os.path.join(w, 'a.m4a'))
    asyncio.run(render(data, T, os.path.join(w, 'v.mp4')))
    full = os.path.join(w, f'truco-{slug}.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(w, 'v.mp4'), '-i', os.path.join(w, 'a.m4a'),
                    '-c', 'copy', '-shortest', '-movflags', '+faststart', full], check=True)
    # copia para la web (más ligera) + portada
    web = os.path.join(ROOT, 'assets', 'video', f'truco-{slug}.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', full, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow',
                    '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', web], check=True)
    poster = os.path.join(ROOT, 'assets', 'img', f'truco-{slug}.jpg')
    asyncio.run(render(data, T, None, [(scenes[0]['t1'] - 0.1, os.path.join(w, 'poster.jpg'))]))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(w, 'poster.jpg'), '-vf', 'scale=540:-2', '-q:v', '5', poster], check=True)
    if os.path.isdir('/mnt/project-files'):
        os.makedirs('/mnt/project-files/trucos/videos', exist_ok=True)
        shutil.copy(full, f"/mnt/project-files/trucos/videos/Truco {t['level']} - {t['title'].replace('/', '-')}.mp4")
    t['duration'] = round(T)
    json.dump(allt, open(os.path.join(ROOT, 'tools', 'trucos.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('OK', web, round(T, 1), 's', os.path.getsize(web) // 1024, 'KB')

if __name__ == '__main__':
    main()
