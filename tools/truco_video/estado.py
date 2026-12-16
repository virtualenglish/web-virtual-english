#!/usr/bin/env python3
"""Muestra-gancho para estados de WhatsApp (sin la solución: para que entren en la web).
Uso: python3 -I tools/truco_video/estado.py "$PWD" <slug>   (después de make.py, reutiliza sus audios)
Salida en /mnt/project-files/trucos/estado/: estado-<slug>.jpg (1080x1920), estado-<slug>.mp4 (corte corto
que se queda en la pregunta + cuenta atrás y termina en la imagen) y estado-<slug>.txt (texto con el enlace)."""
import json, re, sys, html, os, subprocess
from playwright.sync_api import sync_playwright
repo, slug = sys.argv[1], sys.argv[2]
out = os.environ.get('ESTADO_OUT', '/mnt/project-files/trucos/estado')
os.makedirs(out, exist_ok=True)
t = next(x for x in json.load(open(f'{repo}/tools/trucos.json')) if x.get('slug') == slug)
A = f'file://{repo}/tools/truco_video/assets'
def hl(s): return re.sub(r'\*(.+?)\*', r'<span class="m">\1</span>', html.escape(s))
els = [e for sc in t['video']['scenes'] for e in sc.get('els', [])]
box = next((e['v'] for e in els if e['k'] == 'box'), None)
url = f'virtual-english.com/trucos/{slug}/'
q = (f'<div class="q">¿Cómo lo dirías en inglés?</div><div class="box">{hl(box)}</div>' if box
     else f'<div class="box">{html.escape(t["hook"])}</div>')
page = f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:LS;src:url({A}/league-spartan.woff2) format('woff2');font-weight:100 900}}
*{{margin:0;box-sizing:border-box}}
body{{width:1080px;height:1920px;font-family:LS,sans-serif;background:#f2f5f2;color:#1b263b;display:flex;flex-direction:column;align-items:center;text-align:center;padding:110px 80px 90px;position:relative;overflow:hidden}}
.c1{{position:absolute;right:-160px;top:180px;width:420px;height:420px;border-radius:50%;background:#dce9de}}
.c2{{position:absolute;left:-180px;bottom:520px;width:460px;height:460px;border-radius:50%;background:#dce9de}}
.top{{display:flex;align-items:center;gap:24px;z-index:1}} .top img{{width:120px}}
.pill{{background:#1b263b;color:#fff;border-radius:40px;padding:16px 38px 8px;font-weight:800;font-size:42px}} .pill i{{font-style:normal;color:#b4d4b9}}
.mid{{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:40px;z-index:1}}
.big{{width:230px;height:230px;border-radius:50%;background:#b4d4b9;box-shadow:0 12px 0 #1b263b;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:170px;padding-top:24px;margin-bottom:30px}}
h1{{font-weight:900;font-size:64px;line-height:1.1;opacity:.75}}
.q{{font-weight:900;font-size:76px;line-height:1.08}}
.box{{background:#fff;border:5px solid #1b263b;border-radius:24px;padding:34px 46px 22px;font-weight:700;font-size:62px;line-height:1.15;max-width:920px}}
.m{{background:#b4d4b9;padding:0 10px;border-radius:8px}}
.foot{{background:#1b263b;color:#fff;border-radius:36px;padding:44px 50px 34px;width:100%;z-index:1}}
.foot b{{display:block;font-weight:900;font-size:60px;color:#b4d4b9}} .foot span{{display:block;font-weight:600;font-size:38px;margin-top:6px}}
</style><div class="c1"></div><div class="c2"></div>
<div class="top"><img src="{A}/logo_round.png"><div class="pill">Truco de inglés <i>{t["level"]}</i></div></div>
<div class="mid"><div class="big">?</div><h1>{hl(t["title"])}</h1>{q}</div>
<div class="foot"><b>La respuesta, en el enlace 👇</b><span>{url}</span></div>'''
open('/tmp/estado.html', 'w').write(page)
jpg = f'{out}/estado-{slug}.jpg'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}); pg.goto('file:///tmp/estado.html'); pg.wait_for_timeout(500)
    pg.screenshot(path=jpg, type='jpeg', quality=90); b.close()
# vídeo corto: gancho (escena 1) + pregunta hasta el final de la cuenta atrás, y cierre con la imagen
full = f'/tmp/truco_work/{slug}/truco-{slug}.mp4'
if os.path.exists(full):
    sys.path.insert(0, f'{repo}/tools/truco_video'); import make
    sc, T, _ = make.timeline(t)
    qi = next((i for i, s in enumerate(sc) if s.get('pause')), None)
    cuts = [(sc[0]['t0'], sc[0]['t1'])] + ([(sc[qi]['t0'], sc[qi]['pause']['b'] - 0.05)] if qi is not None else [])
    fc, ins = '', ''
    for i, (a, b2) in enumerate(cuts):
        fc += f'[0:v]trim={a:.2f}:{b2:.2f},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={a:.2f}:{b2:.2f},asetpts=PTS-STARTPTS[a{i}];'
        ins += f'[v{i}][a{i}]'
    n = len(cuts)
    fc += f'[1:v]scale=1080:1920,fps=30,format=yuv420p,setsar=1[ve];[2:a]atrim=0:3[ae];{ins}[ve][ae]concat=n={n+1}:v=1:a=1[v][a]'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', full, '-loop', '1', '-t', '3', '-i', jpg,
                    '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo', '-filter_complex', fc,
                    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac',
                    '-movflags', '+faststart', f'{out}/estado-{slug}.mp4'], check=True)
    print(f'{out}/estado-{slug}.mp4')
pre = f'¿Sabrías decir «{re.sub(r"[*]", "", box)}» en inglés? 🤔' if box else f'{t["hook"]} 🤔'
txt = f'{pre}\n\nLa respuesta y el truco ({t["level"]}) aquí 👉 https://{url}\n\nVídeo de 1 minuto + ejercicio gratis.'
open(f'{out}/estado-{slug}.txt', 'w').write(txt)
print(jpg); print(txt)
