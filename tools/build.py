#!/usr/bin/env python3
"""Genera la web estática de Virtual English.

Uso:  python3 tools/build.py
Escribe un index.html por página en la raíz del repositorio. Todos los enlaces
internos son relativos, así que la web funciona igual en la dirección de prueba
de GitHub Pages que en virtual-english.com.
"""
import html, json, os, re
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://virtual-english.com'
TEST = 'https://script.google.com/macros/s/AKfycbx6wIXg9Kn5MAYnQFKQyAkIQJFXkGGD7IVM2X7pNHP-R6uJ8oNNfqtDilpnNiNocdol/exec'
CAMPUS = 'https://virtual-english-aulavirtual.com/'
WA = 'https://wa.me/34650356286'
VID = 'https://virtual-english-aulavirtual.com/pluginfile.php/5892/mod_label/intro/'
TIKTOK = 'https://www.tiktok.com/@virtual_english_'
INSTA = 'https://www.instagram.com/virtual_english_/'
TCP = 'https://www.tusclasesparticulares.com/academia/virtual-english.aspx#reviews'
e = html.escape

def wa(msg):
    from urllib.parse import quote
    return WA + '?text=' + quote(msg)

# ---------------------------------------------------------------- datos
def sep_total():
    # Precio de todos los cursos comprados por separado (General English 89 €, exámenes 129 €)
    return 89 * len(GEN) + 129 * len(EXC)

def eur(n):
    return f'{n:,}'.replace(',', '.')

GEN = [
    ('A1', 'Empieza desde cero: presentarte, tu rutina, compras, viajes y tus primeras frases en pasado.', 'https://buy.stripe.com/00w8wP0XKfemeMz2TI1VK2m', 'Curso_A1.mp4'),
    ('A2', 'Habla de tu vida, tus planes y tus experiencias: pasado, comparativos, futuro y presente perfecto.', 'https://buy.stripe.com/4gMbJ1bCo2rAgUH2TI1VK2n', 'Curso_A2.mp4'),
    ('B1', 'Gana soltura: tiempos narrativos, pasiva, condicionales, estilo indirecto y oraciones de relativo.', 'https://buy.stripe.com/fZu28r6i43vE9sfeCq1VK2o', 'Curso_B1.mp4'),
    ('B2', 'Inglés seguro y fluido: condicionales mixtos, modales perfectos, inversión y writing tipo First.', 'https://buy.stripe.com/6oUaEX49W6HQ1ZNeCq1VK2p', 'Curso_B2.mp4'),
    ('C1', 'Inglés para estudiar y trabajar: estructuras avanzadas, registro formal y writing de 220-260 palabras.', 'https://buy.stripe.com/28EaEX0XK2rAeMz1PE1VK2q', 'Curso_C1.mp4'),
    ('C2', 'Domina los matices: registro y estilo, lenguaje figurado, idioms y recursos retóricos.', 'https://buy.stripe.com/cNiaEX5e05DMbAn51Q1VK2r', 'Curso_C2.mp4'),
]
EXC = [
    ('Aptis General', 'Guía del examen, test de gramática aleatorio, 10 tests de vocabulario y 10 de reading, writing y speaking con fotos reales.', 'https://buy.stripe.com/dRm9AT49Weai5bZ1PE1VK2s', 'Curso_Aptis_General.mp4'),
    ('Aptis Advanced', 'Lo mismo para el nivel B1-C2: gramática, 10 tests de vocabulario y 10 de reading, writing y speaking.', 'https://buy.stripe.com/eVq8wPdKwc2a0VJ8e21VK2t', 'Curso_Aptis_Advanced.mp4'),
    ('Cambridge B2 First', 'Guía del examen, 10 tests de Use of English y 10 de Reading tipo examen, writing con respuestas modelo y speaking con fotos reales.', 'https://buy.stripe.com/eVqbJ121OaY67k7dym1VK2u', 'Curso_Cambridge_B2_First.mp4'),
    ('Cambridge C1 Advanced', 'Guía del examen, 10 tests de Use of English y 10 de Reading tipo examen, writing con respuestas modelo y speaking con fotos reales.', 'https://buy.stripe.com/3cI6oH5e0giqcErbqe1VK2v', 'Curso_Cambridge_C1_Advanced.mp4'),
    ('Cambridge C2 Proficiency', 'Guía del examen, 10 tests de Use of English y 10 de Reading tipo examen, writing con respuestas modelo y speaking con fotos reales.', 'https://buy.stripe.com/8x27sL0XKeai5bZ9i61VK2C', None),
]
PACK2 = 'https://buy.stripe.com/5kQfZheOA2rA9sf79Y1VK2A'
TOTAL = 'https://buy.stripe.com/6oU00jeOA8PY7k71PE1VK2B'
TOTAL_PRICE = 499
PACKS = [('Light', 1, '69,95', '49,95'), ('Standard', 2, '139,95', '89,95'), ('Plus', 3, '199,95', '129,95'), ('Intensive', 4, '249,95', '169,95')]
BONOS = [(5, 110, '22,00', 'Para empezar', '', 'https://buy.stripe.com/14A8wP6i4fem47Vcui1VK2w'),
         (10, 200, '20,00', 'Ahorras 20 €', 'El más elegido', 'https://buy.stripe.com/4gM8wPdKweai8obgKy1VK2x'),
         (15, 295, '19,67', 'Ahorras 35 €', '', 'https://buy.stripe.com/28EeVddKw4zI8ob2TI1VK2y'),
         (20, 385, '19,25', 'Ahorras 55 €', '', 'https://buy.stripe.com/9B6dR99uggiqeMz1PE1VK2z')]

# Trucos: (nivel, categoría, título, gancho, slug si ya tiene página)
TRICKS = [
    ('B2', 'Gramática', 'Used to, be used to y get used to', '¿Preparando el B2? Este error te quita puntos', 'used-to-be-used-to-get-used-to'),
    ('A2', 'Pronunciación', 'Las 3 formas de decir -ed', "'Worked' no se pronuncia 'work-ed'", ''),
    ('B1', 'Gramática', 'Present perfect vs past simple', 'Si dices CUÁNDO, usa el pasado', ''),
    ('C1', 'Gramática', 'Inversión negativa', "Habla como en una película: 'Never have I…'", ''),
    ('A1', 'Errores típicos', "La edad: I'm 25", 'En inglés no TIENES años', ''),
    ('C2', 'Gramática', 'El subjuntivo en inglés', 'Sí, en inglés también hay subjuntivo', ''),
    ('B2', 'Gramática', 'Wish / if only', "Cómo decir 'ojalá' como un nativo", ''),
    ('A2', 'Errores típicos', "'I am agree' → 'I agree'", "Nunca digas 'I am agree'", ''),
    ('B1', 'Gramática', 'For vs since', '¿For o since? Mira lo que va detrás', ''),
    ('C1', 'Gramática', 'Cleft sentences', 'Cómo dar énfasis sin levantar la voz', ''),
    ('A1', 'Día a día', 'Preséntate en 3 frases', 'Preséntate en inglés en 5 segundos', ''),
    ('C2', 'Vocabulario', 'Phrasal verbs con muchos significados', "'Pick up' tiene al menos 5 significados", ''),
    ('A2', 'Viajes', 'Check-in en el hotel', 'Llegas al hotel: esto es lo que tienes que decir', ''),
    ('B1', 'Errores típicos', 'Bored vs boring', 'Puedes estar diciendo que eres aburrido', ''),
    ('A1', 'Viajes', 'Pedir en una cafetería', "Deja de decir 'I want' en el bar", ''),
]

# Resultados reales sacados de las opiniones de alumnos
PASSES = [('Aptis B1', 'Luis, en 3 meses'), ('Cambridge C1', 'Nuria (CAE)'), ('Aptis B2', 'Luisa, para su oposición'),
          ('Aptis B2', 'Lucas, en 4 meses'), ('B2 First', 'Xavi, en 4 meses'), ('Cambridge B2', 'José'),
          ('Aptis', 'Pedro J., en 3 meses'), ('B2', 'Ainara, a la primera'), ('Cambridge', 'Marcos, para su Erasmus'),
          ('Aptis', 'Carlos, con buena nota'), ('Oposiciones', 'José'), ('Selectividad', 'el hijo de Gabriel'),
          ('B1', 'Lucas, para su grado'), ('Título', 'Mario R., en 5 meses'), ('Bachillerato', 'Laura')]

MONTHS = 'ene feb mar abr may jun jul ago sep oct nov dic'.split()
REVIEWS = json.load(open(os.path.join(ROOT, 'tools', 'reviews.json'), encoding='utf-8'))
SCHOOL = re.compile(r'\b(hij[oa]s?|eso|primaria|bachillerato|selectividad|colegio|refuerzo|extraescolar|niños)\b', re.I)
EXAM = re.compile(r'\b(aptis|cambridge|first|cae|b1|b2|examen|oposici\w*|t[ií]tulo|certific\w*|erasmus)\b', re.I)
KINDS = {'exam': 'Examen oficial', 'school': 'Apoyo escolar', 'general': 'Inglés general'}

def kind(t):
    return 'school' if SCHOOL.search(t) else 'exam' if EXAM.search(t) else 'general'

def fdate(d):
    y, m, _ = d.split('-')
    return f'{MONTHS[int(m) - 1]} {y}'

def rev_card(r):
    name, d, t = r
    k = kind(t)
    return (f'<figure class="rev" data-k="{k}"><span class="kind">{KINDS[k]}</span><q>{e(t)}</q>'
            f'<figcaption class="who"><b>{e(name)}</b><span>{fdate(d)}</span></figcaption></figure>')

FEATURED = ['Luis Lopez', 'Nuria', 'luisa', 'Francisco', 'Ainara Ramos', 'Luis']
NREV = len(REVIEWS)

# ---------------------------------------------------------------- plantilla
NAV = [('', 'Inicio'), ('cursos-online/', 'Cursos online'), ('clases/', 'Clases'), ('examenes/', 'Exámenes'),
       ('apoyo-escolar/', 'Apoyo escolar'), ('trucos/', 'Trucos'), ('opiniones/', 'Opiniones'), ('contacto/', 'Contacto')]

WA_SVG = '<svg width="32" height="32" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>'

ORG = {
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', 'name': 'Virtual English',
    'url': SITE + '/', 'logo': SITE + '/assets/img/logo.png', 'email': 'admin@virtual-english.com',
    'telephone': '+34650356286', 'foundingDate': '2023',
    'address': {'@type': 'PostalAddress', 'addressLocality': 'Camaleño', 'addressRegion': 'Cantabria', 'postalCode': '39587', 'addressCountry': 'ES'},
    'sameAs': [TIKTOK, INSTA],
}

PAGES = []

def page(path, title, desc, body, nav=None, ld=None, bare=False, scripts=(), noindex=False):
    depth = path.count('/')
    r = '/' if path == '404.html' else ('../' * depth or './')
    body = body.replace('@/', r)
    url = SITE + '/' + path
    cur = ' aria-current="page"'
    menu = ''.join(f'<a href="{r}{p}"{cur if nav == p else ""}>{e(t)}</a>' for p, t in NAV)
    lds = ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in (ld or []))
    header = '' if bare else f'''<a class="skip" href="#main">Saltar al contenido</a>
<header class="nav"><div class="wrap">
<a class="brand" href="{r}"><img src="{r}assets/img/logo.png" alt="" width="46" height="46">Virtual English</a>
<nav class="menu" id="menu" aria-label="Principal">{menu}<a class="mcta" href="{r}test-de-nivel/">Test de nivel gratis</a></nav>
<a class="btn m cta sm" href="{r}test-de-nivel/">Test de nivel gratis</a>
<button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i></button>
</div></header>'''
    footer = '' if bare else f'''<footer class="band"><div class="wrap">
<div class="cols">
<div><a class="brand" href="{r}" style="color:#fff"><img src="{r}assets/img/logo.png" alt="" width="46" height="46" loading="lazy">Virtual English</a>
<p style="margin-top:12px">Tu academia de inglés, 100 % online. Sin matrícula ni permanencia.</p>
<p class="small">Lunes a viernes, de 10:00 a 22:00<br><a href="{WA}" style="display:inline">+34 650 35 62 86</a> · <a href="mailto:admin@virtual-english.com" style="display:inline">admin@virtual-english.com</a></p></div>
<div><h2>Aprende</h2><a href="{r}cursos-online/">Cursos online</a><a href="{r}clases/">Clases con profesor</a><a href="{r}examenes/">Exámenes oficiales</a><a href="{r}apoyo-escolar/">Apoyo escolar y PAU</a><a href="{r}empresas/">Empresas</a></div>
<div><h2>Gratis</h2><a href="{r}test-de-nivel/">Test de nivel</a><a href="{r}trucos/">Trucos de inglés</a><a href="{r}regala-ingles/">Regala inglés</a><a href="{CAMPUS}">Campus virtual</a></div>
<div><h2>Síguenos</h2><a href="{TIKTOK}">TikTok</a><a href="{INSTA}">Instagram</a><a href="{WA}">WhatsApp</a><a href="{r}opiniones/">Opiniones</a></div>
</div>
<div class="legalrow"><span>© {date.today().year} Virtual English · Óscar Besoy</span><a href="{r}aviso-legal/">Aviso legal</a><a href="{r}politica-de-privacidad/">Política de privacidad</a><a href="{r}politica-de-privacidad/#cookies">Cookies</a></div>
</div></footer>
<a class="wa" href="{WA}" aria-label="Escríbenos por WhatsApp">{WA_SVG}</a>'''
    extra_js = ''.join(f'<script src="{r}{x}" defer></script>' for x in scripts)
    robots = '<meta name="robots" content="noindex">' if noindex else ''
    doc = f'''<!DOCTYPE html>
<html lang="es" data-root="{r}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">{robots}
<meta property="og:type" content="website"><meta property="og:site_name" content="Virtual English">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/assets/img/og.jpg">
<meta property="og:locale" content="es_ES">
<meta name="theme-color" content="#1B263B">
<link rel="icon" href="{r}assets/img/favicon.png" type="image/png"><link rel="apple-touch-icon" href="{r}assets/img/apple-touch-icon.png">
<link rel="preload" href="{r}assets/fonts/league-spartan.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}assets/site.css">
{lds}</head><body>
{header}
<main id="main">
{body}
</main>
{footer}
<script src="{r}assets/site.js" defer></script>{extra_js}
</body></html>
'''
    out = os.path.join(ROOT, path, 'index.html') if path.endswith('/') or path == '' else os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w', encoding='utf-8').write(doc)
    if path != '404.html' and not noindex:
        PAGES.append(path)

def btn_test(cls='m', label='Hacer el test de nivel gratis'):
    return f'<a class="btn {cls}" href="{TEST}" target="_blank" rel="noopener">{label}</a>'

def seal():
    return '''<div class="seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="c" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0"/></defs><text font-size="11.5" font-weight="700" fill="#B5D4BA" letter-spacing="2.2"><textPath href="#c">APROBADOS · CAMBRIDGE · APTIS · IELTS · PAU ·</textPath></text></svg><b>100%<small>APROBADOS</small></b></div>'''

def marquee():
    items = ''.join(f'<span class="pass"><i>{e(a)}</i>{e(b)}</span>' for a, b in PASSES)
    return f'<div class="marquee" aria-hidden="true"><div class="track">{items}{items}</div></div>'

def teachers(dark=False):
    return '''<div class="grid2">
<article class="card person"><img src="@/assets/img/oscar.webp" alt="Óscar Besoy, fundador de Virtual English" width="120" height="120" loading="lazy"><div><h3 style="margin-bottom:2px">Óscar Besoy</h3><div class="small muted">Fundador y director</div><p style="margin:8px 0 0">Maestro especializado en exámenes oficiales, inglés profesional y apoyo escolar.</p></div></article>
<article class="card person"><img src="@/assets/img/lorena.webp" alt="Lorena Cordeiro, profesora de Virtual English" width="120" height="120" loading="lazy"><div><h3 style="margin-bottom:2px">Lorena Cordeiro</h3><div class="small muted">Profesora</div><p style="margin:8px 0 0">Fluidez y comprensión auditiva a través de conversación real: inglés académico, viajes y cultura.</p></div></article>
</div>'''

def trick_card(t):
    lv, cat, title, hook, slug = t
    if slug:
        return (f'<a class="tc live" href="@/trucos/{slug}/" data-l="{lv}" data-c="{e(cat)}"><span class="lv">{lv}</span>'
                f'<b>{e(title)}</b><span class="hook">{e(hook)}</span><span class="small" style="font-weight:700">Ver vídeo y ejercicio →</span></a>')
    return (f'<div class="tc" data-l="{lv}" data-c="{e(cat)}"><span class="lv">{lv}</span><b>{e(title)}</b>'
            f'<span class="hook">{e(hook)}</span><span class="small muted">Próximamente · {e(cat)}</span></div>')

def course_video(lv, v):
    # Vídeo nuevo alojado en la web si existe; si no, el del campus
    f = f'assets/video/curso-{lv.lower()}.mp4'
    return '@/' + f if os.path.exists(os.path.join(ROOT, f)) else VID + v

def course_cards():
    out = []
    for lv, d, buy, v in GEN:
        out.append(f'''<article class="card course" id="{lv.lower()}"><div class="top"><span class="lv">{lv}</span><span class="pr">89 €</span></div>
<p>{e(d)}</p><div class="row"><a class="btn n" href="{buy}">Comprar {lv} · 89 €</a><button class="vlink" data-video="{course_video(lv, v)}">Ver vídeo del curso</button></div></article>''')
    return ''.join(out)

EXAM_IDS = {'Aptis General': 'aptis-general', 'Aptis Advanced': 'aptis-advanced', 'Cambridge B2 First': 'cambridge-b2',
            'Cambridge C1 Advanced': 'cambridge-c1', 'Cambridge C2 Proficiency': 'cambridge-c2'}

def exam_video(n, v):
    # Vídeo nuevo alojado en la web si existe; si no, el del campus (o ninguno)
    f = f'assets/video/curso-{EXAM_IDS.get(n, "x")}.mp4'
    if os.path.exists(os.path.join(ROOT, f)):
        return '@/' + f
    return VID + v if v else ''

def exam_cards():
    out = []
    for n, d, buy, v in EXC:
        vid = exam_video(n, v)
        btn = f'<button class="vlink" data-video="{vid}">Ver vídeo del curso</button>' if vid else ''
        out.append(f'''<article class="card course" id="{EXAM_IDS.get(n, '')}"><div class="top"><h3 style="margin:0">{e(n)}</h3><span class="pr">129 €</span></div>
<p class="muted">{e(d)}</p><div class="row"><a class="btn n" href="{buy}">Comprar · 129 €</a>{btn}</div></article>''')
    return ''.join(out)

VDLG = '<dialog class="vid" id="vdlg" aria-label="Vídeo del curso"><button aria-label="Cerrar vídeo">×</button><video controls playsinline preload="none"></video></dialog>'

def faq(items):
    return ''.join(f'<details><summary>{e(q)}</summary><p>{a}</p></details>' for q, a in items)

def faq_ld(items):
    return {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': re.sub('<[^>]+>', '', a)}} for q, a in items]}

def crumbs(*items):
    links = [f'<a href="@/">Inicio</a>'] + [f'<a href="@/{p}">{e(t)}</a>' if p else f'<span>{e(t)}</span>' for p, t in items]
    return '<nav class="crumbs" aria-label="Migas de pan">' + ' / '.join(links) + '</nav>'

# ---------------------------------------------------------------- INICIO
featured = [next(r for r in REVIEWS if r[0] == n) for n in FEATURED]
page('', 'Virtual English · Academia de inglés online: clases, cursos y exámenes oficiales',
     'Academia de inglés 100 % online: clases en directo con profesor, cursos a tu ritmo de A1 a C2 y preparación de Cambridge, Aptis, IELTS, Trinity y PAU. 100 % de aprobados. Test de nivel gratis.',
     f'''
<section class="hero dark band"><div class="wrap">
<div>
<h1>Inglés con objetivos claros. <span class="hl">Resultados que se certifican.</span></h1>
<p class="lead">Clases en directo con profesor o cursos a tu ritmo con corrector de IA. Tú eliges cómo; nosotros te llevamos al nivel que necesitas.</p>
<div class="chips"><span>Cambridge</span><span>Aptis</span><span>IELTS</span><span>Trinity</span><span>PAU</span><span>A1 – C2</span></div>
<div class="row"><a class="btn m" href="@/cursos-online/">Cursos desde 89 €</a><a class="btn o" href="@/clases/">Clases desde 49,95 €/mes</a></div>
<div class="hero-proof">{seal()}<p style="margin:0">Todos nuestros alumnos que se han presentado a un examen oficial <b>lo han aprobado</b>.<br><a href="@/opiniones/" style="color:var(--mint)">Lee sus {NREV} opiniones →</a></p></div>
</div>
<div class="quiz" id="quiz" data-test="{TEST}" aria-live="polite"></div>
</div></section>

<section class="mintbg band"><div class="wrap">
<div class="grid2" style="align-items:center">
<div><div class="big100">100%</div><p style="font-size:24px;font-weight:700;margin:16px 0 0">de aprobados en los exámenes oficiales presentados.</p></div>
<div><h2>Sin letra pequeña</h2><p class="muted" style="font-size:19px">No es una media ni un «casi todos». Desde 2023, cada alumno que ha preparado con nosotros un examen oficial (Cambridge, Aptis, IELTS, Trinity, PAU u oposiciones) lo ha aprobado.</p><a class="btn n" href="@/examenes/">Prepara tu examen</a></div>
</div>
{marquee()}
</div></section>

<section class="band"><div class="wrap">
<h2>¿Cómo quieres aprender?</h2><p class="muted">Dos formas, un mismo método. Sin matrícula ni permanencia.</p>
<div class="grid2" style="margin-top:24px">
<article class="card dark" style="border-color:var(--navy)"><span class="tag">Con profesor</span><h3>Clases en directo, individuales o en grupo reducido</h3>
<div class="price">49,95 € <small>/mes en grupo</small></div><div class="small muted">Individual desde 69,95 €/mes · bonos desde 19,25 € la sesión</div>
<ul class="check"><li>Plan a tu medida y profesor especializado</li><li>Exámenes oficiales con simulacros</li><li>Plataforma 24/7 con cientos de ejercicios</li></ul>
<a class="btn m" href="@/clases/">Calcular mi precio</a></article>
<article class="card"><span class="tag">A tu ritmo</span><h3>Cursos online de A1 a C2, Aptis y Cambridge</h3>
<div class="price">89 € <small>pago único</small></div><div class="small muted">12 meses de acceso · exámenes 129 € · acceso total {TOTAL_PRICE} €</div>
<ul class="check"><li>Corrector de writing con IA y speaking grabado</li><li>Listening con voces naturales y vídeos de gramática</li><li>Certificado y curso de Tiempos verbales de regalo</li></ul>
<a class="btn n" href="@/cursos-online/">Ver los cursos</a></article>
</div></div></section>

<section class="dark band"><div class="wrap">
<h2>Tu camino de A1 a C2</h2><p class="muted">Toca un nivel para ver qué sabrás hacer y con qué curso llegas.</p>
<div class="climb" id="climb"></div>
<div class="lvbox" id="lvbox"></div>
</div></section>

<section class="band"><div class="wrap">
<div class="row" style="justify-content:space-between;align-items:end"><div><span class="tag">{NREV} opiniones reales</span><h2>Lo que dicen nuestros alumnos</h2></div><a class="btn o" href="@/opiniones/">Ver las {NREV} opiniones</a></div>
<div class="revs" style="margin-top:24px">{''.join(rev_card(r) for r in featured)}</div>
<p class="small muted">Opiniones publicadas por nuestros alumnos en <a href="{TCP}" target="_blank" rel="noopener">tusclasesparticulares.com</a>.</p>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap">
<h2>Quién te enseña</h2><p class="muted">Profesores especializados en exámenes oficiales, cercanos y siempre pendientes por WhatsApp.</p>
{teachers()}
</div></section>

<section class="band" style="padding-top:0"><div class="wrap">
<h2>Así empiezas</h2>
<div class="steps3" style="margin-top:20px">
<div><h3>Test de nivel gratis</h3><p class="muted">En 10-15 minutos: gramática, vocabulario, lectura y listening. Al terminar sabrás tu nivel (A1–C2).</p></div>
<div><h3>Plan personalizado</h3><p class="muted">Te proponemos el programa, el ritmo y el profesor que mejor encajan con tu objetivo.</p></div>
<div><h3>Clases y campus virtual</h3><p class="muted">Clases en directo por videollamada y plataforma interactiva 24/7 para practicar entre sesiones.</p></div>
</div>
<div class="row" style="margin-top:12px">{btn_test('n')}<a class="btn o" href="{WA}">Escribir por WhatsApp</a></div>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap">
<div class="card phrase"><div><span class="tag">Frase del día</span><div class="en" id="pen"></div><div class="muted" id="pes" style="font-size:19px;margin-top:6px"></div></div>
<button class="speak" id="speak" aria-label="Escuchar la frase"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg></button></div>
</div></section>

<section class="band" style="padding-top:0"><div class="wrap grid2" style="align-items:center">
<div><span class="tag">Trucos de inglés</span><h2>Un truco al día, con vídeo y ejercicio</h2><p class="muted">Los mismos trucos de nuestro TikTok e Instagram, con explicación y práctica. Gratis.</p><a class="btn n" href="@/trucos/">Ver todos los trucos</a></div>
<div class="tgrid">{''.join(trick_card(t) for t in TRICKS[:2])}</div>
</div></section>

<section class="dark band"><div class="wrap grid2" style="align-items:center">
<div><span class="tag">Regala inglés</span><h2>El regalo que dura 12 meses</h2><p class="muted">Elige un curso, pon el nombre de quien lo recibe y le enviamos un vale regalo con sus claves del campus.</p><a class="btn m" href="@/regala-ingles/">Crear mi vale regalo</a></div>
<div class="gift"><div class="small" style="color:var(--mint)">Vale regalo · Virtual English</div><div class="to">Para ti: 12 meses de inglés</div><div class="small">General English B1 · campus online</div></div>
</div></section>
''', nav='', ld=[ORG])

# ---------------------------------------------------------------- CURSOS ONLINE
FAQ_C = [
    ('¿Es un pago único?', 'Sí. Pagas una sola vez, sin suscripción ni permanencia. El precio incluye el IVA.'),
    ('¿Cuánto tiempo tengo acceso?', '12 meses desde que te damos de alta en el campus.'),
    ('¿Qué es el regalo de Tiempos verbales?', 'Un curso completo para repasar todos los tiempos verbales del inglés, con explicaciones en español. Lo recibes gratis con cualquier curso.'),
    ('¿Los cursos incluyen clases con profesor?', 'No: son cursos para estudiar a tu ritmo. Si quieres clases en directo, mira nuestras <a href="@/clases/">clases individuales y en grupo</a>.'),
    ('¿Cómo uso el código PROPOSITO2027?', 'En la página de pago, pulsa «Añadir código promocional», escribe PROPOSITO2027 y se descontarán 20 €.'),
    ('¿Puedo regalar un curso?', 'Sí. En la página de pago rellena «Regalo: nombre de quien lo recibe» y «Regalo: email de quien lo recibe», y elige si enviamos las claves a esa persona o a ti. Creamos su usuario automáticamente y enviamos un email con forma de vale regalo, con el usuario, la contraseña y el acceso al campus. Si el curso es para ti, deja esos campos en blanco.'),
    ('No sé qué nivel tengo', f'Haz nuestro <a href="{TEST}" target="_blank" rel="noopener">test de nivel gratis</a>: en 15 minutos sabrás tu nivel y qué curso te conviene.'),
]
course_ld = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [
    {'@type': 'ListItem', 'position': i + 1, 'item': {'@type': 'Course', 'name': n, 'description': d,
     'provider': {'@type': 'Organization', 'name': 'Virtual English', 'sameAs': SITE + '/'},
     'offers': {'@type': 'Offer', 'price': p, 'priceCurrency': 'EUR', 'category': 'Paid'},
     'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'Online', 'courseWorkload': 'P12M'}}}
    for i, (n, d, p) in enumerate([('General English ' + g[0], g[1], '89') for g in GEN] + [(x[0], x[1], '129') for x in EXC])]}
page('cursos-online/', 'Cursos de inglés online a tu ritmo, de A1 a C2 · Aptis y Cambridge | Virtual English',
     'Cursos de inglés online con pago único desde 89 €: General English de A1 a C2, Aptis y Cambridge B2 First, C1 Advanced y C2 Proficiency. Corrector de writing con IA, 12 meses de acceso y certificado.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Cursos online'))}<span class="tag">A tu ritmo</span><h1>Cursos online de inglés</h1>
<p class="muted">Unidades interactivas con la explicación en español de cada error, repasos y examen final. Pago único, sin suscripción, 12 meses de acceso y, de regalo, el curso de Tiempos verbales.</p>
<div class="card mintbg" style="border:0;margin-top:12px"><b>🎯 Propósito 2027:</b> 20 € de descuento con el código <b>PROPOSITO2027</b> al pagar.</div>
<p class="small muted" style="margin-top:14px">¿No sabes tu nivel? <a href="{TEST}" target="_blank" rel="noopener">Haz el test gratis</a>.</p></div></section>
<section class="band"><div class="wrap"><h2>General English, de A1 a C2</h2><p class="muted">89 € por nivel · IVA incluido · 12 unidades, 4 repasos y examen final · corrector de writing con IA, speaking grabado, listening con voces naturales, 12 vídeos de gramática y certificado</p>
<div class="grid3">{course_cards()}</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Preparación de exámenes oficiales</h2><p class="muted">129 € por curso · IVA incluido · simulacro cronometrado, corrector de writing con IA, speaking grabado, listening con voces naturales y certificado</p>
<div class="grid2">{exam_cards()}</div></div></section>
<section class="dark band"><div class="wrap"><h2>Packs: más cursos, mejor precio</h2><p class="muted">Pago único · IVA incluido · 12 meses de acceso · curso de Tiempos verbales de regalo</p>
<div class="grid2" style="margin-top:20px">
<article class="card"><span class="tag">Ahorra 29 €</span><h3>Pack 2 niveles General English</h3><div class="price">149 €</div><p class="muted">Elige 2 niveles (A1, A2, B1, B2, C1 o C2) al pagar y estudia los dos durante 12 meses.</p><a class="btn m" href="{PACK2}">Comprar pack · 149 €</a></article>
<article class="card mintbg" style="border:0"><span class="tag" style="background:var(--navy);color:var(--mint)">Ahorra {eur(sep_total() - TOTAL_PRICE)} €</span><h3>Acceso total</h3><div class="small" style="font-weight:600">Por separado: <s>{eur(sep_total())} €</s></div><div class="price">{TOTAL_PRICE} €</div><p>Los 11 cursos: General English A1 a C2, Aptis General y Advanced, Cambridge B2 First, C1 Advanced y C2 Proficiency, con simulacros y certificados.</p><a class="btn n" href="{TOTAL}">Comprar acceso total · {TOTAL_PRICE} €</a></article>
</div></div></section>
<section class="band"><div class="wrap"><h2>Cómo funciona</h2>
<div class="steps3" style="margin-top:20px">
<div><h3>Elige y paga</h3><p class="muted">Pulsa el botón de tu curso y paga con tarjeta en la página segura de Stripe.</p></div>
<div><h3>Te damos de alta</h3><p class="muted">Te inscribimos en el campus y te enviamos tus datos de acceso.</p></div>
<div><h3>Empieza cuando quieras</h3><p class="muted">Estudia a tu ritmo, desde el móvil o el ordenador, durante 12 meses.</p></div>
</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap grid2"><div><h2>Preguntas frecuentes</h2><p class="muted">¿Más dudas antes de comprar?</p><a class="btn o" href="{wa('Hola, tengo una duda sobre los cursos online')}">Escríbenos por WhatsApp</a></div><div>{faq(FAQ_C).replace('@/', '../')}</div></div></section>
{VDLG}
''', nav='cursos-online/', ld=[course_ld, faq_ld(FAQ_C)])

# ---------------------------------------------------------------- CLASES
packs_rows = ''.join(f'<tr><td><b>{n}</b></td><td class="r">{s}</td><td class="r">{i} €</td><td class="r">{g} €</td></tr>' for n, s, i, g in PACKS)
bonos = ''.join(f'''<div class="card row" style="justify-content:space-between;padding:16px 20px"><div><b style="font-size:20px">{n} sesiones</b>{f' <span class="tag" style="margin:0 0 0 6px">{tag}</span>' if tag else ''}<div class="small muted">{per} € por sesión · {sub}</div></div><div class="row"><b style="font-size:26px">{p} €</b><a class="btn n sm" href="{buy}">Comprar bono</a></div></div>''' for n, p, per, sub, tag, buy in BONOS)
page('clases/', 'Clases de inglés online con profesor, individuales o en grupo | Virtual English',
     'Clases de inglés en directo por videollamada, individuales desde 69,95 €/mes o en grupo reducido desde 49,95 €/mes. Bonos sin cuota desde 19,25 € la sesión. Plataforma 24/7 incluida.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Clases con profesor'))}<span class="tag">Con profesor</span><h1>Clases de inglés en directo</h1><p class="muted">Individuales o en grupos reducidos, por videollamada, con un plan hecho a tu medida. Todos los packs incluyen la plataforma interactiva 24/7, con cientos de ejercicios autocorregibles y la explicación de cada respuesta.</p></div></section>
<section class="band"><div class="wrap calc">
<div class="card"><h2 style="font-size:28px">Calcula tu precio</h2>
<label>Tipo de clase</label><div class="seg" id="ctype"><button class="on" data-v="g">En grupo</button><button data-v="i">Individual</button></div>
<label for="ses">Sesiones por semana: <b id="sesv">2</b></label><input type="range" id="ses" min="1" max="4" value="2">
<p class="small muted" id="pack"></p></div>
<div class="card dark" style="border:0;display:flex;flex-direction:column;justify-content:center"><div class="muted">Tu precio al mes</div><div class="big" id="cprice" aria-live="polite"></div><div id="cper" class="muted" style="margin:6px 0 18px"></div><a class="btn m" id="cbook" href="{WA}" style="align-self:flex-start">Reservar por WhatsApp</a></div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap grid2">
<div><h2>Todos los packs</h2><div class="scroll"><table><thead><tr><th>Pack</th><th class="r">Sesiones/semana</th><th class="r">Individual</th><th class="r">Grupo</th></tr></thead><tbody>{packs_rows}</tbody></table></div><p class="small muted">Precios mensuales. En los packs grupales, el precio es por alumno.</p></div>
<div><h2>Bonos sin cuota</h2><p class="muted">Compras las sesiones y las usas a tu ritmo.</p><div style="display:grid;gap:10px">{bonos}</div></div>
</div></section>
<section class="dark band"><div class="wrap"><h2>Quién te enseña</h2>{teachers()}</div></section>
<section class="band"><div class="wrap center"><h2>¿No sabes por dónde empezar?</h2><p class="muted">Haz el test de nivel y te proponemos el plan que encaja con tu objetivo.</p><div class="row" style="justify-content:center">{btn_test('n')}<a class="btn o" href="{wa('Hola, quiero información sobre las clases de inglés')}">Preguntar por WhatsApp</a></div></div></section>
''', nav='clases/')

# ---------------------------------------------------------------- EXÁMENES
EXAMS = [
    ('Cambridge', 'B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency. Use of English, reading, writing y speaking con simulacros.', True),
    ('Aptis', 'General y Advanced. Ideal para acreditar nivel rápido para oposiciones, universidad o trabajo. Muchos alumnos lo consiguen en 3-4 meses.', True),
    ('IELTS', 'Academic y General Training, para estudiar o trabajar en el extranjero.', False),
    ('Trinity', 'ISE de B1 a C1, con los módulos de speaking y listening bien preparados.', False),
    ('PAU', 'El examen de inglés de acceso a la universidad, con práctica de exámenes de otros años.', False),
    ('Oposiciones y universidad', 'Acredita el B1 o el B2 que te piden para sumar puntos o terminar el grado.', True),
]
exams = ''.join(f'''<article class="card"><h3>{e(n)}</h3><p class="muted">{e(d)}</p><div class="row"><a class="btn n sm" href="{wa('Hola, quiero preparar el examen ' + n)}">Con profesor</a>{'<a class="btn o sm" href="@/cursos-online/">A tu ritmo</a>' if c else ''}</div></article>''' for n, d, c in EXAMS)
exrev = ''.join(rev_card(r) for r in REVIEWS if kind(r[2]) == 'exam')
page('examenes/', 'Preparación de exámenes oficiales de inglés: Cambridge, Aptis, IELTS | Virtual English',
     'Prepara Cambridge (B1, B2 First, C1 Advanced, C2), Aptis, IELTS, Trinity y PAU online, con simulacros y corrección de writing y speaking. 100 % de aprobados en los exámenes presentados.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Exámenes oficiales'))}<span class="tag">Exámenes oficiales</span><h1>Prepárate para aprobar a la primera</h1><p class="muted">Preparación específica por examen y nivel, con simulacros y corrección detallada de writing y speaking. Con profesor o a tu ritmo.</p></div></section>
<section class="band"><div class="wrap grid3">{exams}</div></section>
<section class="mintbg band"><div class="wrap grid2" style="align-items:center"><div class="big100">100%</div><div><h2>de aprobados</h2><p style="font-size:19px">Todos los alumnos que han preparado un examen oficial con nosotros lo han aprobado.</p>{btn_test('n', 'Empieza con el test de nivel')}</div></div>{marquee()}</section>
<section class="band"><div class="wrap"><h2>Alumnos que ya aprobaron</h2><div class="revs" style="margin-top:20px">{exrev}</div></div></section>
''', nav='examenes/')

# ---------------------------------------------------------------- APOYO ESCOLAR
screv = ''.join(rev_card(r) for r in REVIEWS if kind(r[2]) == 'school')
page('apoyo-escolar/', 'Apoyo escolar de inglés online: Primaria, ESO, Bachillerato y PAU | Virtual English',
     'Refuerzo de inglés online para Primaria, ESO y Bachillerato y preparación del examen de inglés de la PAU. Clases amenas, adaptadas a lo que dan en el colegio, y plataforma para practicar en casa.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Apoyo escolar y PAU'))}<span class="tag">Familias</span><h1>Apoyo escolar de inglés y PAU</h1><p class="muted">Refuerzo para Primaria, ESO y Bachillerato, adaptado a lo que están dando en el colegio, y preparación del examen de inglés de la PAU. Clases online amenas y una plataforma con ejercicios interactivos para practicar en casa.</p>
<div class="row" style="margin-top:8px"><a class="btn n" href="{wa('Hola, quiero información sobre Apoyo escolar y PAU')}">Pedir información</a><a class="btn o" href="@/clases/">Ver precios</a></div></div></section>
<section class="band"><div class="wrap grid4">
<article class="card"><h3>Primaria</h3><p class="muted">Base sólida y gusto por el inglés desde pequeños, jugando.</p></article>
<article class="card"><h3>ESO</h3><p class="muted">Refuerzo de gramática, vocabulario y exámenes del cole.</p></article>
<article class="card"><h3>Bachillerato</h3><p class="muted">Writing, reading y preparación de los exámenes del curso.</p></article>
<article class="card"><h3>PAU</h3><p class="muted">Práctica con exámenes de otros años y técnica de examen.</p></article>
</div></section>
<section class="dark band"><div class="wrap"><h2>Lo que dicen las familias</h2><div class="revs" style="margin-top:20px">{screv}</div></div></section>
''', nav='apoyo-escolar/')

# ---------------------------------------------------------------- TEST DE NIVEL
page('test-de-nivel/', 'Test de nivel de inglés gratis (A1–C2) en 15 minutos | Virtual English',
     'Descubre gratis tu nivel de inglés (A1–C2) en 15 minutos con el test de Virtual English, basado en el formato de los exámenes de Cambridge. Resultado al instante en pantalla y en tu email.',
     f'''
<section class="hero dark band"><div class="wrap">
<div>{crumbs(('', 'Test de nivel'))}<h1>Test de nivel de inglés <span class="hl">gratis</span></h1>
<p class="lead">Descubre tu nivel (A1–C2) en 15 minutos con un test basado en el formato de los exámenes de Cambridge: gramática, vocabulario, comprensión lectora y comprensión auditiva.</p>
<ul class="check"><li>40 preguntas de más fácil a más difícil, del A1 al C2</li><li>Resultado al instante en pantalla y en tu email</li><li>Te recomendamos el curso perfecto para tu nivel</li></ul>
<div class="row">{btn_test('m', 'Empezar el test de nivel')}</div>
<p class="note" style="margin-top:20px"><b>📱 ¿Vienes de Instagram o TikTok?</b> Su navegador interno no carga el test. Toca los tres puntos (⋯) de arriba a la derecha y elige «Abrir en el navegador» (Safari o Chrome). Así funciona perfecto.</p>
<p class="small muted" style="margin-top:14px">Necesitarás auriculares o altavoces para la parte de listening. Resultado orientativo; no es un certificado oficial de Cambridge English.</p>
</div>
<div><p class="muted" style="margin:0 0 10px">¿Solo tienes un minuto? Prueba antes el diagnóstico rápido:</p>
<div class="quiz" id="quiz" data-test="{TEST}" aria-live="polite"></div></div>
</div></section>
''', nav=None)


# ---------------------------------------------------------------- TEST DE NIVEL (versión web)
SOURCES = ['TikTok', 'Instagram', 'YouTube', 'Facebook', 'Google', 'Me lo recomendó alguien', 'Ya soy alumno/a', 'Otro']
TEST_BODY = f'''
<section class="dark band" style="padding-bottom:clamp(28px,4vw,48px)"><div class="wrap">{crumbs(('', 'Test de nivel'))}<h1>Test de nivel de inglés <span class="hl">gratis</span></h1>
<p class="lead">Descubre tu nivel según el Marco Común Europeo (A1, A2, B1, B2, C1 o C2) con preguntas basadas en los formatos de los exámenes de Cambridge English.</p></div></section>
<section class="band" style="padding-top:28px"><div class="wrap vt" id="vt" data-endpoint="{TEST}">
<div class="card" id="vt-start">
<div class="grid2">
<div><h2 style="font-size:30px">Antes de empezar</h2>
<ul class="check"><li><b>40 preguntas</b>: gramática y vocabulario, open cloze, lectura y listening</li><li><b>Unos 15 minutos</b> (máximo 20)</li><li>Necesitas <b>auriculares o altavoz</b> para el listening</li><li>Hazlo <b>sin diccionario ni traductor</b> para que el resultado sea fiable. Es normal no saber las últimas preguntas</li><li>Resultado al instante en pantalla y en tu email, con el curso que te recomendamos</li></ul></div>
<div>
<label for="vt-nombre">Nombre *</label><input type="text" id="vt-nombre" autocomplete="given-name">
<label for="vt-apellidos">Apellidos *</label><input type="text" id="vt-apellidos" autocomplete="family-name">
<label for="vt-email">Email *</label><input type="email" id="vt-email" autocomplete="email">
<label for="vt-wa">WhatsApp (opcional)</label><input type="tel" id="vt-wa" autocomplete="tel" placeholder="+34 600 000 000">
<label for="vt-src">¿Cómo nos has conocido? *</label><select id="vt-src"><option value="">Elige una opción</option>{''.join(f'<option>{e(x)}</option>' for x in SOURCES)}</select>
<div class="vt-hp" aria-hidden="true"><label for="vt-hp">No rellenar</label><input type="text" id="vt-hp" tabindex="-1" autocomplete="off"></div>
<label class="vt-consent"><input type="checkbox" id="vt-ok"> <span>Acepto recibir mi resultado y, por email o WhatsApp, consejos e información sobre los cursos de Virtual English. Puedo darme de baja cuando quiera.</span></label>
<details class="vt-rgpd"><summary>Información sobre protección de datos</summary><p><b>Responsable:</b> Virtual English (virtual-english.com). <b>Finalidad:</b> enviarte el resultado del test y, si lo aceptas, información sobre nuestros cursos. <b>Legitimación:</b> tu consentimiento. <b>Destinatarios:</b> no se ceden datos a terceros; se guardan en Google Workspace (Google). <b>Derechos:</b> puedes acceder, rectificar, suprimir tus datos o darte de baja escribiendo a admin@virtual-english.com o respondiendo a cualquiera de nuestros emails. Más información en la <a href="@/politica-de-privacidad/">política de privacidad</a>.</p></details>
<p class="vt-err" id="vt-starterr" role="alert"></p>
<button class="btn n" id="vt-go" style="width:100%;margin-top:6px">Empezar el test</button>
<p class="small muted" style="margin-top:12px">Resultado orientativo. No es un certificado oficial de Cambridge English.</p>
</div></div></div>
<div id="vt-test" hidden>
<div class="vt-top"><span id="vt-partlbl" class="small muted"></span><div class="bar"><i id="vt-barfill"></i></div><span class="vt-timer" id="vt-timer" aria-label="Tiempo restante">20:00</span></div>
<div class="card" id="vt-part"></div>
<button class="btn n" id="vt-next" style="margin-top:18px">Siguiente parte</button>
</div>
<div id="vt-result" hidden aria-live="polite"></div>
</div></section>
'''
page('test-de-nivel/nuevo/', 'Test de nivel de inglés gratis (A1–C2) | Virtual English',
     'Descubre gratis tu nivel de inglés (A1–C2) en 15 minutos.', TEST_BODY, scripts=['assets/test.js'], noindex=True)

# ---------------------------------------------------------------- TRUCOS
lv_btn = ''.join(f'<button data-l="{x}" class="{"on" if x == "all" else ""}">{"Todos los niveles" if x == "all" else x}</button>' for x in ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
cats = ['all', 'Gramática', 'Día a día', 'Viajes', 'Errores típicos', 'Vocabulario', 'Pronunciación']
cat_btn = ''.join(f'<button data-c="{e(x)}" class="{"on" if x == "all" else ""}">{"Todos los temas" if x == "all" else e(x)}</button>' for x in cats)
page('trucos/', 'Trucos de inglés para cada nivel, con vídeo y ejercicio | Virtual English',
     'Trucos de inglés cortos de A1 a C2: gramática, pronunciación, errores típicos, viajes y día a día. Cada truco con su vídeo, la explicación y un ejercicio para practicar. Gratis.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Trucos'))}<span class="tag">Gratis</span><h1>Trucos de inglés para cada nivel</h1><p class="muted">Un vídeo corto, la explicación y un ejercicio. Cada semana añadimos nuevos trucos de nuestro <a href="{TIKTOK}">TikTok</a> e <a href="{INSTA}">Instagram</a>.</p></div></section>
<section class="band" style="padding-top:8px"><div class="wrap" id="tfilter"><div class="filters">{lv_btn}</div><div class="filters" style="margin-top:-10px">{cat_btn}</div>
<div class="tgrid" id="tgrid">{''.join(trick_card(t) for t in TRICKS)}</div><p class="muted" id="tnone" hidden>Aún no hay trucos con este filtro.</p></div></section>
''', nav='trucos/')

EXQ = [{'p': 'When I was a child, I ___ play football every day.', 'o': ['used to', 'was used to'], 'a': 0, 'w': 'Hábito pasado que ya no existe: used to + infinitivo.'},
       {'p': "Don't worry, I'm used to ___ late.", 'o': ['work', 'working'], 'a': 1, 'w': 'Estar acostumbrado: be used to + -ing.'},
       {'p': "I'm getting used to ___ in London.", 'o': ['live', 'living'], 'a': 1, 'w': 'Acostumbrarse: get used to + -ing.'}]
video_ld = {'@context': 'https://schema.org', '@type': 'VideoObject', 'name': 'Used to, be used to y get used to: truco de inglés B2',
            'description': 'La diferencia entre used to, be used to y get used to explicada en menos de un minuto.',
            'thumbnailUrl': SITE + '/assets/img/truco-used-to.jpg', 'contentUrl': SITE + '/assets/video/truco-used-to.mp4',
            'uploadDate': '2026-12-13', 'duration': 'PT59S', 'inLanguage': 'es'}
page('trucos/used-to-be-used-to-get-used-to/', 'Used to, be used to y get used to: diferencia y truco (B2) | Virtual English',
     'Used to, be used to y get used to parecen lo mismo, pero no lo son. El truco: mira lo que va detrás. Vídeo de un minuto, explicación y ejercicio para el B2.',
     f'''
<section class="band"><div class="wrap">
{crumbs(('trucos/', 'Trucos'), ('', 'Used to'))}
<div class="trick" style="margin-top:16px">
<div class="phone"><video controls playsinline preload="metadata" poster="@/assets/img/truco-used-to.jpg" src="@/assets/video/truco-used-to.mp4"></video></div>
<div><span class="tag">B2 · Gramática</span><h1>Used to, be used to y get used to</h1>
<p class="muted" style="font-size:19px">Parecen lo mismo, pero no lo son. El truco: mira lo que va detrás.</p>
<div class="rule"><div><b>used to + infinitivo</b>Algo pasado que ya no existe.<br><i>I used to smoke.</i></div><div><b>be / get used to + -ing</b>Costumbre: estar o acostumbrarse.<br><i>I'm used to working late.</i></div></div>
<div class="card" id="ex" data-q="{e(json.dumps(EXQ, ensure_ascii=False))}"><h2 style="font-size:26px">Pruébate</h2></div>
<div class="card dark" style="border:0;margin-top:20px"><h2 style="font-size:26px">¿Preparando el B2?</h2><p class="muted">Curso General English B2 a tu ritmo, o clases con profesor para el B2 First.</p><div class="row"><a class="btn m" href="@/cursos-online/#b2">Curso B2 · 89 €</a><a class="btn o" href="@/examenes/">Preparar el examen</a></div></div>
</div></div></div></section>
''', nav='trucos/', ld=[video_ld])

# ---------------------------------------------------------------- OPINIONES
counts = {k: sum(1 for r in REVIEWS if kind(r[2]) == k) for k in KINDS}
rf = f'<button data-k="all" class="on">Todas ({NREV})</button>' + ''.join(f'<button data-k="{k}">{v} ({counts[k]})</button>' for k, v in KINDS.items())
page('opiniones/', f'Opiniones de alumnos de Virtual English ({NREV} reseñas reales)',
     f'{NREV} opiniones reales de alumnos y familias de Virtual English: exámenes oficiales aprobados (Aptis, Cambridge, oposiciones), apoyo escolar e inglés para el trabajo.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Opiniones'))}<span class="tag">{NREV} opiniones reales</span><h1>Lo que dicen nuestros alumnos</h1><p class="muted">Todas las opiniones que nos han dejado alumnos y familias en tusclasesparticulares.com, sin filtrar y tal como las escribieron.</p><a class="btn o" href="{TCP}" target="_blank" rel="noopener">Verlas en tusclasesparticulares.com</a></div></section>
<section class="band" style="padding-top:8px"><div class="wrap"><div class="filters" id="rfilter">{rf}</div><div class="revs" id="revs">{''.join(rev_card(r) for r in REVIEWS)}</div></div></section>
<section class="mintbg band"><div class="wrap center"><h2>¿Empiezas tú?</h2><div class="row" style="justify-content:center">{btn_test('n')}<a class="btn o" href="{WA}">Escribir por WhatsApp</a></div></div></section>
''', nav='opiniones/')

# ---------------------------------------------------------------- REGALA INGLÉS
gopts = ''.join(f'<option value="{buy}" data-n="General English {lv}" data-p="89"{" selected" if lv == "B1" else ""}>General English {lv} · 89 €</option>' for lv, _, buy, _ in GEN)
gopts += ''.join(f'<option value="{buy}" data-n="{e(n)}" data-p="129">{e(n)} · 129 €</option>' for n, _, buy, _ in EXC)
gopts += f'<option value="{PACK2}" data-n="Pack 2 niveles" data-p="149">Pack 2 niveles · 149 €</option><option value="{TOTAL}" data-n="Acceso total" data-p="{TOTAL_PRICE}">Acceso total · {TOTAL_PRICE} €</option>'
page('regala-ingles/', 'Regala un curso de inglés online: vale regalo de 12 meses | Virtual English',
     'Regala un curso de inglés online con 12 meses de acceso. Al pagar, indica el nombre y el email de quien lo recibe y le enviamos un vale regalo con sus claves del campus.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Regala inglés'))}<span class="tag">Regala inglés</span><h1>Regala 12 meses de inglés</h1><p class="muted">Elige el curso y diseña cómo quedaría su vale. Al pagar, rellena «Regalo: nombre de quien lo recibe» y «Regalo: email de quien lo recibe»: creamos su usuario y le enviamos el vale con sus claves del campus, o te lo enviamos a ti para que se lo des.</p></div></section>
<section class="band"><div class="wrap grid2" style="align-items:center">
<div class="card"><label for="gname" style="margin-top:0">Para</label><input type="text" id="gname" value="Lucía" maxlength="28">
<label for="gcourse">Curso</label><select id="gcourse">{gopts}</select>
<label for="gmsg">Tu mensaje (para imaginar el vale)</label><input type="text" id="gmsg" value="¡Este año, por fin, el B2!" maxlength="48">
<div class="row" style="margin-top:16px"><b class="price" style="font-size:34px" id="gprice"></b><a class="btn n" id="gbuy" href="{PACK2}">Regalar este curso</a></div>
<p class="small muted" style="margin-top:12px">El pago se hace en la página segura de Stripe. El código PROPOSITO2027 también vale para regalos.</p></div>
<div class="gift" id="gcard" aria-live="polite"><div class="small" style="color:var(--mint)">Vale regalo · Virtual English</div><div><div class="to" id="gto"></div><div id="gm" style="margin-top:8px"></div></div><div class="small" id="gc"></div></div>
</div></section>
''', nav=None)

# ---------------------------------------------------------------- EMPRESAS
page('empresas/', 'Formación de inglés para empresas, bonificable por FUNDAE | Virtual English',
     'Cursos de inglés a medida para equipos: test de nivel para la plantilla, grupos por nivel, inglés profesional e informes de progreso. Entidad inscrita en el Registro Estatal de Entidades de Formación.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Empresas'))}<span class="tag">Empresas</span><h1>Inglés para tu equipo</h1><p class="muted">Formación a medida, 100 % online, con seguimiento de progreso y facturación a empresa.</p></div></section>
<section class="band"><div class="wrap grid2">
<div><ul class="check" style="font-size:19px"><li>Test de nivel para todo el equipo</li><li>Grupos por nivel u horarios flexibles</li><li>Inglés profesional: reuniones, emails, presentaciones</li><li>Informes de progreso para RR. HH.</li><li>Formación bonificable a través de FUNDAE</li><li>Facturación a empresa</li></ul>
<p class="small muted">Entidad inscrita en el Registro Estatal de Entidades de Formación con el código 9900034945.</p></div>
<div class="card dark" style="border:0"><h2 style="font-size:30px">Pide una propuesta</h2><p class="muted">Cuéntanos cuántas personas sois y qué necesitáis. Te respondemos en el día.</p>
<div class="row"><a class="btn m" href="{wa('Hola, quiero información sobre formación de inglés para mi empresa')}">Por WhatsApp</a><a class="btn o" href="mailto:admin@virtual-english.com?subject=Formaci%C3%B3n%20de%20ingl%C3%A9s%20para%20empresa">Por email</a></div></div>
</div></section>
''', nav=None)

# ---------------------------------------------------------------- CONTACTO
page('contacto/', 'Contacto · Virtual English, academia de inglés online',
     'Habla con Virtual English por WhatsApp (+34 650 35 62 86) o email (admin@virtual-english.com), de lunes a viernes de 10:00 a 22:00.',
     f'''
<section class="band page-head"><div class="wrap">{crumbs(('', 'Contacto'))}<span class="tag">Contacto</span><h1>Hablemos</h1><p class="muted">Lunes a viernes, de 10:00 a 22:00. Respondemos rápido por WhatsApp.</p></div></section>
<section class="band"><div class="wrap grid2">
<div class="card dark" style="border:0"><h2 style="font-size:28px">WhatsApp</h2><p class="big" style="font-size:40px">+34 650 35 62 86</p><a class="btn m" href="{WA}">Abrir WhatsApp</a>
<h2 style="font-size:28px;margin-top:28px">Email</h2><p><a href="mailto:admin@virtual-english.com">admin@virtual-english.com</a></p>
<h2 style="font-size:28px;margin-top:28px">¿Ya eres alumno?</h2><a class="btn o" href="{CAMPUS}">Entrar al campus virtual</a></div>
<div><h2 style="font-size:28px">Quién te enseña</h2><div style="display:grid;gap:16px">{teachers().replace('class="grid2"', 'style="display:grid;gap:16px"')}</div></div>
</div></section>
''', nav='contacto/')

# ---------------------------------------------------------------- ENLACES (bio de redes)
page('enlaces/', 'Enlaces · Virtual English', 'Test de nivel gratis, cursos online de inglés y WhatsApp de Virtual English.',
     f'''
<section class="band dark" style="min-height:100vh"><div class="links">
<img src="@/assets/img/logo.png" alt="Virtual English" width="110" height="110">
<h1 style="font-size:34px">Aprende inglés a tu ritmo</h1><p class="muted">Cursos online del A1 al C2 · Cambridge · Aptis</p>
<a class="btn m" href="{TEST}" target="_blank" rel="noopener">🎯 Test de nivel GRATIS</a>
<a class="btn m" href="@/cursos-online/">📚 Ver los cursos online</a>
<a class="btn o" href="@/trucos/">💡 Trucos de inglés con ejercicio</a>
<a class="btn o" href="@/clases/">👩‍🏫 Clases con profesor</a>
<a class="btn o" href="{WA}">💬 WhatsApp 650 356 286</a>
<a class="btn o" href="@/">virtual-english.com</a>
<p class="small muted" style="margin-top:22px">Si el test no carga, toca ⋯ arriba a la derecha y elige «Abrir en el navegador».</p>
</div></section>
''', bare=True)

# ---------------------------------------------------------------- LEGAL
TITULAR = '''<p>Titular: Óscar Besoy (nombre comercial: Virtual English)<br>NIF: 72089666F<br>Domicilio: Calle Tanarrio 18, 39587 Tanarrio, Camaleño (Cantabria)<br>Email: <a href="mailto:admin@virtual-english.com">admin@virtual-english.com</a><br>Teléfono: +34 650 35 62 86</p>'''
page('aviso-legal/', 'Aviso legal · Virtual English', 'Aviso legal de virtual-english.com: datos del titular, condiciones de uso y propiedad intelectual.',
     f'''
<section class="band"><div class="wrap legal">{crumbs(('', 'Aviso legal'))}<h1>Aviso legal</h1>
<h2>1. Datos identificativos del titular</h2>{TITULAR.replace('</p>', '<br>Actividad: Enseñanza de inglés en línea (IAE epígrafe 826)<br>Registro: Entidad inscrita en el Registro Estatal de Entidades de Formación, código 9900034945</p>')}
<h2>2. Condiciones de uso</h2><p>El acceso a este sitio web es libre y supone la aceptación de este aviso legal. El usuario se compromete a usar el sitio y sus contenidos de forma lícita y a no dañar los sistemas de Virtual English ni de terceros.</p>
<h2>3. Propiedad intelectual</h2><p>Los textos, imágenes, logotipos, materiales didácticos y actividades del sitio web y del campus virtual pertenecen a Virtual English o a sus licenciantes. Queda prohibida su reproducción, distribución o comunicación pública sin autorización, salvo para uso personal del alumnado dentro de su curso.</p>
<h2>4. Responsabilidad</h2><p>Virtual English no se responsabiliza de las interrupciones del servicio por causas ajenas a su voluntad ni de los contenidos de sitios web de terceros enlazados desde esta página.</p>
<h2>5. Protección de datos</h2><p>Consulte la <a href="@/politica-de-privacidad/">Política de privacidad</a>.</p>
<h2>6. Legislación aplicable</h2><p>Este aviso legal se rige por la legislación española. Cuando el usuario sea un consumidor, serán competentes los juzgados de su domicilio.</p>
</div></section>
''')

ROWS = [
    ('Responder consultas por email, WhatsApp o teléfono', 'Nombre, contacto, contenido de la consulta', 'Consentimiento y medidas precontractuales (art. 6.1.a y b RGPD)', 'Hasta resolver la consulta y 1 año después'),
    ('Test de nivel online', 'Nombre, email, respuestas y resultado', 'Consentimiento / medidas precontractuales', '2 años o hasta que retire el consentimiento'),
    ('Prestar las clases y los cursos online (alta en Moodle, aula virtual, seguimiento, evaluación y certificados)', 'Identificativos, contacto, nivel, asistencia, actividad y resultados', 'Ejecución del contrato (art. 6.1.b)', 'Mientras dure la relación y los plazos legales posteriores'),
    ('Cobro y facturación', 'Identificativos, fiscales y de pago (la tarjeta la gestiona Stripe; no accedemos a sus datos)', 'Contrato y obligación legal fiscal (art. 6.1.b y c)', 'Plazos fiscales y mercantiles (hasta 6 años)'),
    ('Formación para empresas y formación bonificada por FUNDAE', 'Trabajadores participantes: identificativos, laborales, académicos y de conexión al aula virtual', 'Contrato con la empresa e interés legítimo; obligaciones legales de la formación para el empleo (RD 694/2017)', 'Curso y 4 años más a disposición de los órganos de control'),
    ('Envío de novedades y ofertas por email o WhatsApp', 'Nombre y contacto', 'Consentimiento (o interés legítimo con clientes, art. 21 LSSI); puede oponerse en cualquier momento', 'Hasta que se dé de baja'),
]
rows = ''.join('<tr>' + ''.join(f'<td>{e(c)}</td>' for c in r) + '</tr>' for r in ROWS)
page('politica-de-privacidad/', 'Política de privacidad · Virtual English', 'Política de privacidad y cookies de Virtual English: qué datos tratamos, para qué y cómo ejercer tus derechos.',
     f'''
<section class="band"><div class="wrap legal">{crumbs(('', 'Política de privacidad'))}<h1>Política de privacidad</h1>
<h2>1. ¿Quién es el responsable del tratamiento?</h2>{TITULAR}
<h2>2. ¿Qué datos tratamos y para qué?</h2><div class="scroll"><table><thead><tr><th>Finalidad</th><th>Datos</th><th>Base jurídica</th><th>Conservación</th></tr></thead><tbody>{rows}</tbody></table></div>
<h2>3. Menores de edad</h2><p>Para el apoyo escolar y la preparación de la PAU, los datos de menores de 14 años solo se tratan con el consentimiento de sus padres, madres o tutores legales (art. 7 LOPDGDD), que serán quienes contraten el servicio.</p>
<h2>4. ¿A quién comunicamos sus datos?</h2><p>Administraciones públicas cuando exista obligación legal (Agencia Tributaria; en la formación bonificada, la empresa empleadora, FUNDAE, el SEPE y los órganos de control).</p>
<p>Proveedores que tratan datos por nuestra cuenta (encargados del tratamiento): alojamiento de la web (GitHub Pages, de GitHub Inc.), alojamiento del campus virtual Moodle, test de nivel (Google), videoconferencia (Zoom y Google Meet), correo y almacenamiento, pagos (Stripe) y mensajería (WhatsApp, de Meta).</p>
<p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, por ejemplo en EE. UU. Lo hacen con las garantías del RGPD: Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo de la Comisión Europea.</p>
<h2>5. Sus derechos</h2><p>Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar su consentimiento en cualquier momento, escribiendo a admin@virtual-english.com e indicando qué derecho ejerce. Si considera que no hemos atendido correctamente su solicitud, puede reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).</p>
<h2>6. Seguridad</h2><p>Aplicamos medidas técnicas y organizativas adecuadas: acceso con contraseñas seguras, roles restringidos en Moodle, comunicaciones cifradas y copias de seguridad. Las clases no se graban salvo que se le informe previamente.</p>
<h2 id="cookies">7. Cookies</h2><p>Esta web no instala cookies propias ni de terceros con fines de análisis o publicidad, por eso no le mostramos ningún aviso de cookies. La tipografía se sirve desde nuestro propio servidor. Si pulsa un enlace externo (Stripe, el test de nivel, WhatsApp, el campus o las redes sociales), esos servicios aplican sus propias políticas.</p>
<p class="small muted">Última actualización: 13 de diciembre de 2026.</p>
</div></section>
''')

# ---------------------------------------------------------------- 404
page('404.html', 'Página no encontrada · Virtual English', 'Esta página no existe.',
     '''<section class="band"><div class="wrap center"><div class="big100">404</div><h1>Esta página no existe</h1><p class="muted">Puede que el enlace sea antiguo. Prueba desde aquí:</p><div class="row" style="justify-content:center"><a class="btn n" href="/">Ir al inicio</a><a class="btn o" href="/cursos-online/">Cursos online</a><a class="btn o" href="/test-de-nivel/">Test de nivel</a></div></div></section>''')

# ---------------------------------------------------------------- sitemap / robots
today = date.today().isoformat()
sm = ''.join(f'<url><loc>{SITE}/{p}</loc><lastmod>{today}</lastmod></url>' for p in PAGES)
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>\n')
open(os.path.join(ROOT, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')
open(os.path.join(ROOT, '.nojekyll'), 'w').write('')
print('Páginas:', len(PAGES), '· opiniones:', NREV, counts)
