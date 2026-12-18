/* ---------- Email de resultado (diseño Donky 18/12/2026) ---------- */
var NIVEL_CORTO = {A1: 'principiante', A2: 'básico', B1: 'intermedio', B2: 'intermedio-alto', C1: 'avanzado', C2: 'maestría'};
function emailResultadoDonky_(d) {
  var nv = d.nivel, info = NIVELES_TXT[nv] || ['', ''];
  var orden = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], pos = orden.indexOf(nv);
  var escala = '<table role="presentation" width="100%" cellspacing="4" cellpadding="0" style="margin:10px 0 2px"><tr>' +
    orden.map(function (l, i) {
      var st = l === nv ? 'background:#1B263B;color:#ffffff' : (i < pos ? 'background:#B4D4B9;color:#1B263B' : 'background:#eef2ef;color:#8a93a0');
      return '<td align="center" style="padding:7px 0;border-radius:6px;font-weight:bold;font-size:13px;' + st + '">' + l + '</td>';
    }).join('') + '</tr></table>';
  var cuerpo = dkHola_(d.nombre) +
    '<p style="margin:0 0 4px">Tu nivel de inglés es</p>' +
    '<div style="font-size:54px;font-weight:bold;line-height:1;color:#1B263B">' + esc(nv) +
    ' <span style="font-size:18px;color:#6b7686;font-weight:normal">' + (NIVEL_CORTO[nv] || '') + '</span></div>' +
    escala + dkPeque_(esc(d.puntuacion) + ' de 40 puntos') +
    '<p>' + info[1] + '</p>';
  if (d.pruebaAuto) {
    cuerpo += dkCaja_('<table role="presentation" cellspacing="0" cellpadding="0"><tr><td style="font-size:26px;padding-right:12px;vertical-align:top">🎁</td>' +
      '<td><b>Te regalo una semana gratis</b> de General English ' + esc(nv) + ': la Unit 1 entera, ya activada. En unos minutos te llegan tus claves (si no, mira en spam o Promociones).</td></tr></table>');
  } else {
    cuerpo += '<p>El curso que te toca es <b>General English ' + esc(nv) + '</b>: 12 unidades y Donky te corrige al momento.</p>' +
      dkBoton_(WEB_SEG + '/cursos-online/#' + nv.toLowerCase(), 'Ver mi curso ' + esc(nv));
  }
  var ex = EXAMENES[nv];
  if (ex) cuerpo += dkPeque_('¿Necesitas un título oficial? Con tu nivel te encaja ' + ex.map(function (k) {
    return '<a href="' + WEB_SEG + '/cursos-online/#' + EXINFO[k].a + '" style="color:#1B263B">' + EXINFO[k].n + '</a>';
  }).join(' o ') + '.');
  return dkPlantilla_(cuerpo, 'Resultado orientativo, no es un certificado oficial de Cambridge English. Recibes este email porque has hecho el test de nivel en virtual-english.com. Si no quieres recibir más emails, responde con la palabra BAJA.');
}

/* ---------- Seguimiento: días 1, 5 y 7 de la semana gratis ---------- */
function contenidoPaso_(paso, d) {
  var nv = d.nivel, curso = 'General English ' + nv, n = dkNombre_(d.nombre);
  var aula = 'https://virtual-english-aulavirtual.com/my/';
  switch (paso) {
    case 0: return {
      asunto: (n ? n + ', tu' : 'Tu') + ' Unit 1 ya está abierta (15 min hoy)',
      cuerpo: dkHola_(d.nombre) +
        '<p>Tu <b>semana gratis de ' + curso + '</b> ya ha empezado. Hoy solo te pido 15 minutos:</p>' +
        ['Mira el vídeo de la Unit 1', 'Haz los ejercicios: cada fallo te lo explico en español', 'Escríbeme un párrafo y te lo corrijo al momento'].map(function (t, i) {
          return '<table role="presentation" cellspacing="0" cellpadding="0" style="margin:8px 0"><tr><td style="width:28px;height:28px;border-radius:14px;background:#B4D4B9;text-align:center;font-weight:bold;font-size:14px">' + (i + 1) + '</td><td style="padding-left:10px">' + t + '</td></tr></table>';
        }).join('') +
        dkBoton_(aula, 'Entrar a mi Unit 1') +
        dkPeque_('¿No encuentras tus claves? Mira en spam o responde a este email.')};
    case 1: return {
      asunto: 'Te quedan 2 días (y una cosa que no has probado)',
      cuerpo: dkHola_(d.nombre) + '<p>Llevas 5 días de tu semana gratis.</p>' +
        '<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) {
          return '<td style="padding:0 3px"><div style="height:10px;border-radius:5px;background:' + (i < 5 ? '#1B263B' : '#e3ebe4') + '"></div></td>'; }).join('') + '</tr></table>' +
        dkPeque_('Día 5 de 7') +
        '<p style="margin-top:16px">Antes de que acabe, prueba lo que más gusta: <b>hablar conmigo en inglés</b>. Pulsas el micro, me contestas y te digo qué mejorar.</p>' +
        dkBoton_(aula, 'Hablar con Donky') +
        dkCaja_('<b>¿Es para tu hijo o hija?</b> Lo puede usar solo desde el móvil, 15 minutos al día, y cada fallo se le explica en español.')};
    case 2:
      var pagar = STRIPE_SEG[nv] ? STRIPE_SEG[nv] + '?prefilled_promo_code=PROPOSITO2027&prefilled_email=' + encodeURIComponent(d.email || '') : WEB_SEG + '/cursos-online/';
      return {
      asunto: (n ? n + ', hoy' : 'Hoy') + ' termina tu semana gratis',
      cuerpo: dkHola_(d.nombre) + '<p>Hoy a las 23:59 se cierra tu Unit 1. Si te apuntas, sigues justo donde lo dejaste.</p>' +
        dkCaja_('<div style="text-align:center"><div style="font-size:14px;color:#6b7686">' + curso + ' · 12 meses</div>' +
          '<div style="margin:6px 0"><s style="color:#9aa3ae;font-size:20px">89 €</s> &nbsp;<b style="font-size:38px">69 €</b></div>' +
          '<div style="font-size:14px">12 unidades · Donky te corrige · certificado al terminar</div>' +
          '<div style="font-size:13px;color:#6b7686;margin-top:6px">Código PROPOSITO2027 ya aplicado · pago único · Tiempos verbales de regalo</div></div>', true) +
        dkBoton_(pagar, 'Seguir con mi curso') +
        dkPeque_('Paga con este mismo email para conservar tu progreso. ¿Dudas? WhatsApp 650 356 286. Este es mi último email sobre la prueba.')};
  }
}
function pieSeg_(token) {
  return 'Recibes este email porque hiciste el test de nivel en virtual-english.com y aceptaste recibir información. ' +
    'Si no quieres recibir más emails, <a href="' + (token ? enlaceBaja_(token) : '#') + '" style="color:#1B263B">date de baja aquí</a> o responde con la palabra BAJA.';
}
function enviarPaso_(paso, d, para) {
  d.email = para;
  var c = contenidoPaso_(paso, d);
  dkEnviar_({to: para, replyTo: AVISAR_A, subject: c.asunto, htmlBody: dkPlantilla_(c.cuerpo, pieSeg_(d.token))});
}
/* Pruebas: te envía a ti el resultado + los 3 de seguimiento con datos de ejemplo */
function enviarPruebasSeguimiento() {
  var d = {nombre: 'Óscar', nivel: 'B2', puntuacion: 27, pruebaAuto: true, email: AVISAR_A, fechaTest: new Date(Date.now() - 864e5), token: 'prueba0000000000'};
  dkEnviar_({to: AVISAR_A, replyTo: AVISAR_A, subject: '[PRUEBA resultado] Óscar, tu nivel de inglés es B2', htmlBody: emailResultadoDonky_(d)});
  for (var p = 0; p < PASOS_SEG.length; p++) {
    var c = contenidoPaso_(p, d);
    dkEnviar_({to: AVISAR_A, replyTo: AVISAR_A, subject: '[PRUEBA día ' + PASOS_SEG[p] + '] ' + c.asunto, htmlBody: dkPlantilla_(c.cuerpo, pieSeg_(d.token))});
  }
  Logger.log('Pruebas enviadas a ' + AVISAR_A);
}
