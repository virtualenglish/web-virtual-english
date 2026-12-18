/* ===== 1) SUSTITUYE el bloque "} else if (r[P_ESTADO] === 'ACTIVA') { ... }" de procesarPruebas() por: ===== */
      } else if (r[P_ESTADO] === 'ACTIVA') {
        var inicio = new Date(r[P_INICIO]), fin = new Date(r[P_FIN]);
        var hora = Number(Utilities.formatDate(ahora, 'Europe/Madrid', 'H'));
        var hoyTxt = Utilities.formatDate(ahora, 'Europe/Madrid', 'yyyy-MM-dd');
        var ultimoTxt = Utilities.formatDate(new Date(fin.getTime() - 60000), 'Europe/Madrid', 'yyyy-MM-dd');
        var rec = r[P_RECORD], baja = /^NO/i.test(String(rec || ''));
        if (ahora >= fin) {
          sh.getRange(fila, P_ESTADO + 1).setValue('TERMINADA');
        } else if (!baja && hora >= 10 && hoyTxt === ultimoTxt && String(r[P_ULTIMO] || '') === '') {
          enviarUltimoDia_(r);
          sh.getRange(fila, P_ULTIMO + 1).setValue(new Date());
          if (!rec) sh.getRange(fila, P_RECORD + 1).setValue('(no enviado, último día)');
        } else if (!rec && hora >= 10 && ahora.getTime() >= inicio.getTime() + (DIA_RECORDATORIO - 1) * 864e5) {
          enviarRecordatorio_(r);
          sh.getRange(fila, P_RECORD + 1).setValue(new Date());
        }
      }

/* ===== 2) Columnas: añadir 'Último día' al final de CAB_PRUEBAS y P_ULTIMO = 12 ===== */

/* ===== 3) SUSTITUYE enviarAccesoPrueba_ y enviarRecordatorio_ por estas tres funciones ===== */
function enviarAccesoPrueba_(email, usuario, password, curso, fin) {
  var fila = function (k, v) { return '<tr><td style="padding:8px 0;color:#6b7686">' + k + '</td><td style="padding:8px 0;text-align:right;font-weight:bold">' + v + '</td></tr>'; };
  var claves = password
    ? dkCaja_('<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:15px">' +
        fila('Usuario', dkEsc_(usuario.username)) + fila('Contraseña', '<span style="font-family:monospace">' + dkEsc_(password) + '</span>') + '</table>', true) +
      dkPeque_('La primera vez te pedirá elegir una contraseña nueva.')
    : dkCaja_('Ya tenías cuenta: entra con tu usuario <b>' + dkEsc_(usuario.username) + '</b> y tu contraseña de siempre. ' +
        '¿No la recuerdas? <a href="' + MOODLE_URL + '/login/forgot_password.php" style="color:#1B263B">Recupérala aquí</a>.', true);
  var cuerpo = dkHola_(usuario.firstname) +
    '<p>Ya puedes entrar a tu <b>Unit 1 de ' + curso.nombre + '</b>. Tienes 7 días, hasta el <b>' + fecha_(fin) + '</b>.</p>' + claves +
    dkBoton_(MOODLE_URL + '/course/view.php?id=' + curso.id, 'Entrar a mi Unit 1') +
    '<p>Dentro te espero yo: <b>te corrijo lo que escribas</b> y puedes <b>hablar conmigo en inglés</b>.</p>' +
    dkPeque_('Si luego te quedas el curso, conservas todo lo que hayas hecho.');
  dkEnviar_({to: email, replyTo: AVISOS_A, subject: (dkNombre_(usuario.firstname) ? dkNombre_(usuario.firstname) + ', tus' : 'Tus') + ' claves para la semana gratis',
    htmlBody: dkPlantilla_(cuerpo, 'Recibes este email porque hiciste el test de nivel en virtual-english.com y te regalamos una semana gratis. Si no quieres recibir más emails, responde con la palabra BAJA.')});
}
function enviarRecordatorio_(r) {
  var email = String(r[P_EMAIL]).toLowerCase();
  var curso = PRUEBA_CURSOS[String(r[P_NIVEL]).toUpperCase()];
  var barras = '<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>' +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<td style="padding:0 3px"><div style="height:10px;border-radius:5px;background:' + (i < 5 ? '#1B263B' : '#e3ebe4') + '"></div></td>'; }).join('') + '</tr></table>';
  var cuerpo = dkHola_(r[P_NOMBRE]) +
    '<p>Llevas 5 días de tu semana gratis.</p>' + barras + dkPeque_('Día 5 de 7 · termina el ' + fecha_(new Date(r[P_FIN]))) +
    '<p style="margin-top:16px">Antes de que acabe, prueba lo que más gusta: <b>hablar conmigo en inglés</b>. Pulsas el micro, me contestas y te digo qué mejorar.</p>' +
    dkBoton_(MOODLE_URL + '/course/view.php?id=' + curso.id, 'Hablar con Donky') +
    dkCaja_('<b>¿Es para tu hijo o hija?</b> Lo puede usar solo desde el móvil, 15 minutos al día, y cada fallo se le explica en español.');
  dkEnviar_({to: email, replyTo: AVISOS_A, subject: 'Te quedan 2 días (y una cosa que no has probado)',
    htmlBody: dkPlantilla_(cuerpo, 'Recibes este email porque estás en tu semana gratis de Virtual English. Si no quieres recibir más emails, responde con la palabra BAJA.')});
}
function enviarUltimoDia_(r) {
  var email = String(r[P_EMAIL]).toLowerCase();
  var curso = PRUEBA_CURSOS[String(r[P_NIVEL]).toUpperCase()];
  var n = dkNombre_(r[P_NOMBRE]);
  var precio = dkCaja_('<div style="text-align:center"><div style="font-size:14px;color:#6b7686">' + curso.nombre + ' · 12 meses</div>' +
    '<div style="margin:6px 0"><s style="color:#9aa3ae;font-size:20px">89 €</s> &nbsp;<b style="font-size:38px">69 €</b></div>' +
    '<div style="font-size:14px">12 unidades · Donky te corrige · certificado al terminar</div>' +
    '<div style="font-size:13px;color:#6b7686;margin-top:6px">Código ' + CUPON + ' ya aplicado · pago único · Tiempos verbales de regalo</div></div>', true);
  var cuerpo = dkHola_(r[P_NOMBRE]) +
    '<p>Hoy a las 23:59 se cierra tu Unit 1. Si te apuntas, sigues justo donde lo dejaste.</p>' + precio +
    dkBoton_(enlacePago_(curso, email), 'Seguir con mi curso') +
    dkPeque_('Paga con este mismo email para conservar tu progreso. Este es mi último email sobre la prueba.');
  dkEnviar_({to: email, replyTo: AVISOS_A, subject: (n ? n + ', hoy' : 'Hoy') + ' termina tu semana gratis',
    htmlBody: dkPlantilla_(cuerpo, 'Recibes este email porque estás en tu semana gratis de Virtual English. Si no quieres recibir más emails, responde con la palabra BAJA.')});
}
