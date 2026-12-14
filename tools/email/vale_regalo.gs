/* Email vale regalo (diseño caja dorada, aprobado 14/12/2026). alDestinatario: true = a quien lo recibe; false = al comprador para que lo entregue */
function enviarRegalo_(to, alDestinatario, comprador, nombreDest, usuario, password, cursos, fin) {
  var N = '#1b263b', M = '#b4d4b9', S = '#f4f8f5', G = '#5b6577', O = '#c9a24a', OD = '#a07a2c', CR = '#fffdf8';
  var A = 'font-family:Arial,Helvetica,sans-serif;', F = "font-family:'League Spartan',Arial,Helvetica,sans-serif;";
  var dePart = comprador.nombre || comprador.email;
  var lista = cursos.map(function (c) { return c.nombre; }).join(', ');
  var side = '<td width="24" bgcolor="' + N + '" style="width:24px;background-color:' + N + ';font-size:0;line-height:0;">&nbsp;</td>';
  var tarjeta =
    '<div style="' + A + 'font-size:11px;letter-spacing:4px;font-weight:bold;color:' + OD + ';">PARA</div>' +
    '<div style="' + F + 'font-size:30px;font-weight:bold;line-height:34px;color:' + N + ';margin:4px 0 6px;">' + nombreDest + '</div>' +
    '<div style="' + A + 'font-size:14px;color:' + G + ';">de parte de <b style="color:' + N + ';">' + dePart + '</b></div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 18px;"><tr><td style="border-top:1px dashed ' + O + ';font-size:0;line-height:0;">&nbsp;</td><td width="30" align="center" style="' + A + 'color:' + O + ';font-size:14px;line-height:14px;">&#9733;</td><td style="border-top:1px dashed ' + O + ';font-size:0;line-height:0;">&nbsp;</td></tr></table>' +
    '<div style="' + A + 'font-size:11px;letter-spacing:4px;font-weight:bold;color:' + OD + ';">TU REGALO</div>' +
    '<div style="' + F + 'font-size:22px;font-weight:bold;line-height:26px;color:' + N + ';margin-top:6px;">' + lista + '</div>' +
    '<div style="' + A + 'font-size:14px;color:' + N + ';margin-top:4px;">+ <b>Tiempos verbales en inglés</b>, también de regalo</div>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin-top:16px;"><tr><td bgcolor="' + N + '" style="background-color:' + N + ';border-radius:20px;padding:8px 18px;' + A + 'font-size:13px;font-weight:bold;color:#ffffff;">12 meses de acceso &nbsp;<span style="color:' + O + ';">&#9733;</span>&nbsp; <span style="color:#e3c06a;">hasta el ' + fecha_(fin) + '</span></td></tr></table>';
  var vale =
    '<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" bgcolor="' + N + '" style="width:560px;background-color:' + N + ';">' +
    '<tr><td colspan="3" style="padding:0;font-size:0;line-height:0;"><img src="cid:vale" width="560" height="330" alt="Vale regalo Virtual English" style="display:block;width:560px;height:330px;border:0;"></td></tr>' +
    '<tr>' + side + '<td align="center" bgcolor="' + CR + '" style="background-color:' + CR + ';border-left:2px solid ' + O + ';border-right:2px solid ' + O + ';border-bottom:2px solid ' + O + ';border-radius:0 0 16px 16px;padding:0 30px 28px;">' + tarjeta + '</td>' + side + '</tr>' +
    '<tr><td colspan="3" height="28" style="font-size:0;line-height:0;">&nbsp;</td></tr></table>';
  var claves = password
    ? '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + S + '" style="background-color:' + S + ';border:1px solid ' + M + ';"><tr><td style="padding:16px 18px;' + A + 'color:' + N + ';font-size:14px;line-height:24px;">' +
      '<div style="font-size:12px;letter-spacing:1.5px;font-weight:bold;color:#4a6b55;">' + (alDestinatario ? 'TUS DATOS DE ACCESO' : 'SUS DATOS DE ACCESO') + '</div>' +
      '<div><span style="color:' + G + ';">Campus:</span> <b>virtual-english-aulavirtual.com</b></div>' +
      '<div><span style="color:' + G + ';">Usuario:</span> <b>' + usuario.username + '</b></div>' +
      '<div><span style="color:' + G + ';">Contraseña:</span> <b>' + password + '</b></div></td></tr></table>'
    : '<p style="margin:0;' + A + 'font-size:14px;color:' + N + ';line-height:21px;">' + (alDestinatario ? 'Ya tenías cuenta en el campus: entra con tu usuario <b>' + usuario.username + '</b> y tu contraseña de siempre' : nombreDest + ' ya tenía cuenta en el campus: entra con su usuario <b>' + usuario.username + '</b> y su contraseña de siempre') + ' (o crea una nueva en <a href="' + MOODLE_URL + '/login/forgot_password.php" style="color:' + N + ';">recuperar contraseña</a>).</p>';
  var intro = alDestinatario
    ? '<p style="margin:0 0 10px;">Hola ' + (nombreDest.split(' ')[0] || '') + ':</p><p style="margin:0;"><b>' + dePart + '</b> te ha regalado un curso de inglés online en Virtual English, y ya puedes empezar. Estas son tus claves:</p>'
    : '<p style="margin:0 0 10px;">Hola ' + (comprador.nombre.split(' ')[0] || '') + ':</p><p style="margin:0;">¡Gracias por regalar inglés! Aquí tienes el vale regalo para <b>' + nombreDest + '</b>, con sus claves de acceso. Puedes imprimirlo o reenviárselo cuando quieras darle la sorpresa.</p>';
  var aviso = password ? (alDestinatario ? 'La primera vez que entres, el campus te pedirá elegir una contraseña nueva.' : 'La primera vez que entre, el campus le pedirá elegir una contraseña nueva.') : '';
  var html =
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef3ef" style="background-color:#eef3ef;"><tr><td align="center" style="padding:24px 8px;">' +
    '<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:560px;max-width:560px;background-color:#ffffff;border:1px solid #dfe8e1;">' +
    '<tr><td style="padding:0;">' + vale + '</td></tr>' +
    '<tr><td style="padding:26px 28px 6px;' + A + 'color:' + N + ';font-size:15px;line-height:22px;">' + intro + '</td></tr>' +
    '<tr><td style="padding:12px 28px 4px;">' + claves + '</td></tr>' +
    '<tr><td align="center" style="padding:22px 28px 6px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td align="center" bgcolor="' + N + '" style="background-color:' + N + ';border-radius:24px;border-bottom:3px solid #0f1726;"><a href="' + MOODLE_URL + '/login/index.php" target="_blank" style="display:inline-block;padding:14px 36px;' + A + 'font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">&#127873; Abrir mi regalo &rarr;</a></td></tr></table></td></tr>' +
    '<tr><td align="center" style="padding:14px 28px 24px;' + A + 'color:' + G + ';font-size:13px;line-height:20px;">' + (aviso ? aviso + '<br>' : '') + '¿Dudas? Escríbenos por WhatsApp al <a href="https://wa.me/' + WHATSAPP + '" style="color:' + N + ';font-weight:bold;text-decoration:none;">650 356 286</a>.</td></tr>' +
    '<tr><td align="center" bgcolor="' + N + '" style="background-color:' + N + ';padding:16px 24px;' + A + 'color:' + M + ';font-size:12px;line-height:18px;border-top:3px solid ' + O + ';"><b style="color:#ffffff;">Óscar · Virtual English</b><br><a href="https://virtual-english.com" style="color:' + M + ';text-decoration:none;">virtual-english.com</a></td></tr>' +
    '</table></td></tr></table>';
  var opts = {to: to, name: 'Virtual English', replyTo: AVISOS_A, htmlBody: html,
    subject: alDestinatario ? dePart + ' te ha regalado un curso de inglés 🎁' : 'Tu vale regalo para ' + nombreDest + ' 🎁'};
  var hero = valeHero_();
  if (hero) opts.inlineImages = {vale: hero};
  MailApp.sendEmail(opts);
}

/* Email al comprador cuando las claves van directamente a quien recibe el regalo (plantilla corporativa) */
function enviarRegaloEnCamino_(comprador, nombreDest, emailDest, cursos, fin) {
  var N = '#1b263b', M = '#b4d4b9', S = '#f4f8f5', G = '#5b6577', A = 'font-family:Arial,Helvetica,sans-serif;';
  var lista = cursos.map(function (c) { return c.nombre; }).join(', ');
  var nom = (comprador.nombre || '').split(' ')[0] || '';
  var fila = function (k, v) { return '<div><span style="color:' + G + ';">' + k + ':</span> ' + v + '</div>'; };
  var pasos = [
    [1, (nombreDest.split(' ')[0] || nombreDest) + ' ha recibido su <b>vale regalo</b> por email con sus claves.'],
    [2, 'Puede entrar al campus cuando quiera: el acceso ya está activo.'],
    [3, 'Si no lo encuentra, que mire en <b>spam o promociones</b>, o escríbenos y se lo reenviamos.']
  ].map(function (p) {
    return '<tr><td width="36" valign="top" style="padding:0 0 10px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="26" height="26" align="center" bgcolor="' + N + '" style="width:26px;height:26px;background-color:' + N + ';border-radius:13px;' + A + 'font-size:13px;font-weight:bold;color:' + M + ';">' + p[0] + '</td></tr></table></td><td valign="top" style="padding:3px 0 10px;' + A + 'font-size:14px;color:' + N + ';line-height:20px;">' + p[1] + '</td></tr>';
  }).join('');
  var html =
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef3ef" style="background-color:#eef3ef;"><tr><td align="center" style="padding:24px 8px;">' +
    '<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:560px;max-width:560px;background-color:#ffffff;border:1px solid #dfe8e1;">' +
    '<tr><td align="center" bgcolor="' + N + '" style="background-color:' + N + ';padding:28px 24px 24px;' + A + '">' + logoImg_(88) +
    '<div style="color:' + M + ';font-size:13px;letter-spacing:2px;font-weight:bold;margin-top:12px;">GRACIAS POR REGALAR INGLÉS</div>' +
    '<div style="color:#ffffff;font-size:24px;font-weight:bold;margin-top:6px;">¡Tu regalo ya está en camino' + (nom ? ', ' + nom : '') + '! &#127873;</div></td></tr>' +
    '<tr><td style="padding:26px 28px 8px;' + A + 'color:' + N + ';font-size:15px;line-height:22px;"><p style="margin:0;">Acabamos de enviar a <b>' + nombreDest + '</b> su vale regalo con las claves de acceso. Aquí tienes el resumen:</p></td></tr>' +
    '<tr><td style="padding:10px 28px 4px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + S + '" style="background-color:' + S + ';border:1px solid ' + M + ';"><tr><td style="padding:16px 18px;' + A + 'color:' + N + ';font-size:14px;line-height:24px;">' +
    '<div style="font-size:12px;letter-spacing:1.5px;font-weight:bold;color:#4a6b55;">RESUMEN DE TU REGALO</div>' +
    fila('Para', '<b>' + nombreDest + '</b> <span style="color:' + G + ';">(' + emailDest + ')</span>') +
    fila('Curso', '<b>' + lista + '</b> + Tiempos verbales de regalo') +
    fila('Acceso', '<b>12 meses</b>, hasta el ' + fecha_(fin)) +
    fila('Estado', '<b style="color:#2e7d4f;">&#10003; Vale enviado</b>') +
    '</td></tr></table></td></tr>' +
    '<tr><td style="padding:18px 28px 0;' + A + '"><div style="font-size:12px;letter-spacing:1.5px;font-weight:bold;color:#4a6b55;margin-bottom:10px;">¿Y AHORA QUÉ?</div><table role="presentation" cellpadding="0" cellspacing="0" border="0">' + pasos + '</table></td></tr>' +
    '<tr><td align="center" style="padding:14px 28px 24px;' + A + 'color:' + G + ';font-size:13px;line-height:20px;">Guarda este email como justificante de tu compra.<br>¿Dudas? Escríbenos por WhatsApp al <a href="https://wa.me/' + WHATSAPP + '" style="color:' + N + ';font-weight:bold;text-decoration:none;">650 356 286</a>.</td></tr>' +
    '<tr><td align="center" bgcolor="' + N + '" style="background-color:' + N + ';padding:16px 24px;' + A + 'color:' + M + ';font-size:12px;line-height:18px;"><b style="color:#ffffff;">Óscar · Virtual English</b><br><a href="https://virtual-english.com" style="color:' + M + ';text-decoration:none;">virtual-english.com</a></td></tr>' +
    '</table></td></tr></table>';
  MailApp.sendEmail(conLogo_({to: comprador.email, name: 'Virtual English', replyTo: AVISOS_A,
    subject: 'Tu regalo ya está en camino 🎁', htmlBody: html}));
}

/* Imagen de cabecera del vale (caja regalo dorada), incrustada en el script */
function valeHero_() {
  try { return Utilities.newBlob(Utilities.base64Decode(VALE_HERO_B64), 'image/jpeg', 'vale.jpg'); } catch (e) { return null; }
}
