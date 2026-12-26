/* Publicidad (Meta Ads) y análisis de competencia.
   Precios y condiciones de terceros: relevados en sus sitios públicos el 26-12-2026. Cambian seguido. */
const F = (url, texto) => `<a href="${url}" target="_blank" rel="noopener">${texto}</a>`;

/* ---------- PUBLICIDAD ---------- */
DATA.ads = {
  planes: [{ nombre: "Mínimo · $3.000 al día", dia: 3000 }, { nombre: "Recomendado · $6.000 al día", dia: 6000 }, { nombre: "Temporada alta · $12.000 al día", dia: 12000 }],
  costoConversacion: 1200,
  notaCalculadora: `Son estimaciones. Agencias chilenas publican un costo por conversación de <b>$600 a $2.000</b> para comercio, y de $1.500 a $4.000 para salud (${F("https://impulsados.cl/costo-publicidad-instagram-facebook-chile/", "fuente")}); no hay cifras propias de ópticas. Después del primer mes, reemplaza los valores por los tuyos: están en el Administrador de anuncios.`,
  antes: [
    { t: "Lo que debes tener antes de invertir", html: `<ol>
      <li><b>Cuenta de Instagram profesional</b> y <b>página de Facebook</b> vinculadas (ver <a href="#guia">Crear la cuenta</a>).</li>
      <li>Un <b>portafolio comercial</b> en <code>business.facebook.com</code> a nombre de la óptica, con el dueño como administrador.</li>
      <li>Al menos <b>12 publicaciones</b> y un mes de actividad: un perfil vacío hace que la publicidad rinda mal.</li>
      <li><b>WhatsApp Business</b> conectado a la página, con respuestas rápidas listas (ver <a href="#gestion">Gestión</a>).</li>
      <li>Alguien que <b>responda en menos de una hora</b> en horario de atención. Pagar por mensajes que nadie contesta es botar la plata.</li></ol>` },
    { t: "Documentos y datos necesarios", html: `<div class="desliza"><table class="tabla">
      <tr><th>Qué</th><th>Para qué</th><th>Obligatorio</th></tr>
      <tr><td><b>RUT</b> de la empresa (o del dueño, si es persona natural con giro)</td><td>Datos de facturación de la cuenta publicitaria e IVA</td><td>Sí</td></tr>
      <tr><td><b>Razón social y dirección</b> tal como aparecen en el SII</td><td>Información del negocio en el portafolio comercial</td><td>Sí</td></tr>
      <tr><td><b>Tarjeta de crédito o débito</b> (Visa, Mastercard, American Express) o <b>PayPal</b>, del negocio o del dueño</td><td>Pago de los anuncios</td><td>Sí</td></tr>
      <tr><td><b>Correo y teléfono</b> del negocio</td><td>Avisos de cobro y seguridad</td><td>Sí</td></tr>
      <tr><td><b>Cédula de identidad</b> del administrador</td><td>Confirmación de identidad, si Meta la pide</td><td>Solo si la pide</td></tr>
      <tr><td><b>Documento oficial del negocio</b>: Meta menciona "una licencia comercial o los estatutos de la sociedad". En Chile, lo equivalente es el e-RUT, el certificado de inicio de actividades del SII o el estatuto con vigencia</td><td>Verificación del negocio, cuando Meta no encuentra tu empresa en sus registros</td><td>Solo si la pide</td></tr>
      <tr><td>Acceso al <b>correo, teléfono o WhatsApp del negocio</b>, o al dominio del sitio web</td><td>Confirmar que el negocio es tuyo al final de la verificación</td><td>Solo si la pide</td></tr></table></div>
      <p class="nota"><b>Verificación del negocio:</b> no hace falta para partir; Meta la exige solo para ciertas funciones. La inicia quien tiene control total del portafolio, en el Centro de seguridad de Meta Business Suite. El nombre legal, la dirección y el teléfono deben coincidir <b>exactamente</b> con los del SII, y si declaras un sitio web, tiene que cargar con https. La respuesta puede tardar hasta 14 días hábiles. ${F("https://www.facebook.com/business/help/2058515294227817", "Ayuda de Meta")}. Meta no publica una lista de documentos chilenos aceptados: los equivalentes indicados arriba son los que sugiere ${F("https://superpyme.cl/verificar-negocio-meta-chile/", "SuperPyme")}.</p>` },
    { t: "Configuración paso a paso", html: `<ol>
      <li>En <code>business.facebook.com</code> → <b>Configuración</b> → <b>Cuentas</b> → <b>Cuentas publicitarias</b> → <b>Agregar</b> → <b>Crear una cuenta publicitaria nueva</b>.</li>
      <li>Elige <b>país Chile</b>, <b>moneda peso chileno (CLP)</b> y <b>zona horaria de Santiago</b>. Revisa bien: la moneda y el tipo de pago no se pueden cambiar después.</li>
      <li>En <b>Facturación y pagos</b> agrega el medio de pago. Con tarjeta, Meta cobra al llegar a un monto límite y a fin de mes. También existe el <b>pago manual</b> (cargas saldo antes de anunciar) con Mercado Pago o Redcompra: solo está disponible con país Chile y moneda CLP, y solo si lo eliges la primera vez que configuras la cuenta. ${F("https://www.facebook.com/business/help/1525694030785625", "Medios de pago en Chile")}.</li>
      <li>Ingresa el <b>RUT</b> en los datos fiscales (ver "IVA y facturación" más abajo).</li>
      <li>Asigna a la cuenta la página de Facebook, la cuenta de Instagram y el WhatsApp.</li>
      <li>Da acceso a las personas con <b>su propio usuario</b> y el permiso justo (por ejemplo, "anunciante" para quien crea campañas). Nunca se comparte la clave.</li>
      <li>Activa la <b>autenticación en dos pasos</b> para todos los que tengan acceso.</li>
      <li>Si la óptica tiene sitio web, instala el <b>píxel de Meta</b>. Si vende por WhatsApp y en el local, no es necesario para partir.</li></ol>` },
    { t: "Tu primera campaña", html: `<p>Créala en el <b>Administrador de anuncios</b>, no con el botón "Promocionar" de la app: da más control por la misma plata.</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Ajuste</th><th>Qué elegir</th></tr>
      <tr><td>Objetivo</td><td><b>Interacción</b>, con conversión en <b>apps de mensajes → WhatsApp</b></td></tr>
      <tr><td>Lugar</td><td>Radio de <b>3 a 5 km</b> alrededor del local, "personas que viven en este lugar"</td></tr>
      <tr><td>Edad</td><td>25 a 65+. Sin intereses al comienzo: deja que el sistema aprenda</td></tr>
      <tr><td>Ubicaciones</td><td>Automáticas (Advantage+)</td></tr>
      <tr><td>Anuncios</td><td>2 o 3: el Reel que mejor funcionó, un carrusel de marcos y una foto con la promoción vigente</td></tr>
      <tr><td>Mensaje inicial</td><td>Preguntas ya escritas: "Quiero cotizar", "Quiero agendar una hora", "¿Dónde están?"</td></tr>
      <tr><td>Presupuesto</td><td>$6.000 diarios, mínimo 7 días seguidos sin tocar nada</td></tr></table></div>
      <p class="nota"><b>Regla de Meta para el rubro salud:</b> un anuncio no puede dar a entender que conoces la condición de quien lo ve. "¿Sufres de miopía?" puede ser rechazado; "Lentes para miopía desde $X" pasa sin problema. Tampoco se prometen resultados de salud.</p>` }
  ],
  despues: [
    { t: "Cuánto reservar cada mes", html: `<div class="desliza"><table class="tabla">
      <tr><th>Plan</th><th>Anuncios</th><th>IVA 19 %</th><th>Total mensual</th><th>Para qué alcanza</th></tr>
      <tr><td><b>Mínimo</b></td><td>$90.000</td><td>$17.100</td><td><b>$107.100</b></td><td>Mantener una campaña de mensajes siempre activa en el barrio</td></tr>
      <tr><td><b>Recomendado</b></td><td>$180.000</td><td>$34.200</td><td><b>$214.200</b></td><td>Mensajes todo el mes y probar 2 o 3 anuncios distintos</td></tr>
      <tr><td><b>Temporada alta</b></td><td>$360.000</td><td>$68.400</td><td><b>$428.400</b></td><td>Marzo, mayo, eventos Cyber y diciembre</td></tr></table></div>
      <p>Agencias chilenas recomiendan partir con <b>$150.000 a $300.000 mensuales</b> y advierten que entre octubre y diciembre mostrar anuncios cuesta entre 30 % y 50 % más (${F("https://www.mulleryperez.cl/estadisticas-marketing-digital-chile-2026", "Muller y Pérez")}, ${F("https://www.seonetdigital.cl/costo-publicidad-en-meta-ads-chile", "Seonet")}).</p>
      <p><b>Otros costos a considerar:</b> herramienta de diseño (Canva tiene versión gratuita), un aro de luz o trípode para el celular (compra única) y el tiempo de quien responde los mensajes. Si contratas a alguien para gestionar la publicidad, sus honorarios van aparte de la inversión en anuncios.</p>` },
    { t: "IVA y facturación", html: `<ul>
      <li>Desde julio de 2020, Meta <b>agrega el IVA</b> al cobro de los anuncios en Chile: si pones $200.000 de presupuesto, el cargo llega por unos $238.000.</li>
      <li>Si registras el <b>RUT</b> y marcas que eres <b>contribuyente de IVA</b>, Meta no lo cobra y el negocio debe declararlo por su cuenta. ${F("https://www.facebook.com/business/help/294135091769608", "Ayuda de Meta")} · ${F("https://forrate.cl/blog/factura-de-compra-iva-meta-ads", "explicación contable")}.</li>
      <li><b>Decide esto con tu contador antes de crear la cuenta</b>: define cómo se registra el gasto y si recuperas el IVA.</li>
      <li>Los comprobantes de cada cobro se descargan en <b>Facturación y pagos</b>. Guárdalos mes a mes.</li>
      <li>Con pago manual, el IVA se aplica al cargar el saldo. Con tarjeta, como el IVA se suma al gasto, el cobro puede superar tu límite de facturación.</li>
      <li>Meta no da asesoría tributaria: lo dice su propia página de ayuda.</li></ul>` },
    { t: "Qué mirar cada semana", html: `<div class="desliza"><table class="tabla">
      <tr><th>Dato</th><th>Referencia en Chile</th><th>Qué hacer</th></tr>
      <tr><td>Costo por conversación</td><td>$600 a $2.000 en comercio</td><td>Si pasa de $2.500 durante una semana, cambia el anuncio (no el público)</td></tr>
      <tr><td>Costo por mil impresiones (CPM)</td><td>$2.500 a $6.000</td><td>Sube en fechas comerciales: es normal</td></tr>
      <tr><td>Costo por clic</td><td>$80 a $500</td><td>Solo como referencia; lo que importa son las conversaciones</td></tr>
      <tr><td>Conversaciones que terminan en venta</td><td>Anótalo en el mesón</td><td>Es el dato que decide si subir o bajar el presupuesto</td></tr></table></div>
      <p class="gris">Rangos publicados por agencias chilenas, sin auditoría y muy variables entre fuentes. Úsalos como orden de magnitud.</p>` },
    { t: "Errores que cuestan plata", html: `<ul>
      <li>Cambiar el anuncio o el presupuesto todos los días. El sistema necesita cerca de una semana para estabilizarse.</li>
      <li>Segmentar demasiado. En un radio de 5 km el público ya es pequeño.</li>
      <li>Anunciar sin que nadie responda los mensajes el mismo día.</li>
      <li>Publicitar solo descuentos. Las cadenas siempre tendrán un precio más bajo; anuncia atención, rapidez y cercanía.</li>
      <li>No preguntar "¿cómo nos conociste?". Sin eso no sabes si la publicidad vende.</li>
      <li>Usar la cuenta personal de un empleado como dueña de la cuenta publicitaria.</li></ul>` },
    { t: "Calendario de inversión del año", html: `<div class="desliza"><table class="tabla">
      <tr><th>Mes</th><th>Tema</th><th>Plan</th></tr>
      <tr><td>Enero y febrero</td><td>Lentes de sol, protección UV</td><td>Mínimo</td></tr>
      <tr><td>Marzo</td><td>Vuelta a clases: control visual y marcos para niños</td><td>Temporada alta</td></tr>
      <tr><td>Abril</td><td>Multifocales, pantallas</td><td>Recomendado</td></tr>
      <tr><td>Mayo y junio</td><td>Día de la Madre, CyberDay, Día del Padre</td><td>Temporada alta</td></tr>
      <tr><td>Julio y agosto</td><td>Vacaciones de invierno, Día del Niño</td><td>Recomendado</td></tr>
      <tr><td>Septiembre</td><td>Fiestas Patrias, lentes de sol de primavera</td><td>Mínimo</td></tr>
      <tr><td>Octubre</td><td>Día Mundial de la Visión, Cyber Monday</td><td>Recomendado</td></tr>
      <tr><td>Noviembre y diciembre</td><td>Black Friday, Navidad, uso de excedentes de Isapre antes de fin de año</td><td>Temporada alta</td></tr></table></div>` }
  ]
};

/* ---------- COMPETENCIA ---------- */
const RYK = m => `https://www.ryk.cl/anteojos-de-sol?prefn1=brand&prefv1=${m}`;
DATA.mercado = {
  entrada: `Cómo están las cadenas y las ópticas en línea en Chile: precios, cuotas, convenios y puntos débiles. Datos tomados de sus sitios públicos el <b>26 de diciembre de 2026</b>; precios y promociones cambian seguido, así que revísalos antes de usarlos en una decisión.`,
  secciones: [
    { t: "El mercado en una mirada", html: `<div class="rejilla">
      <div><p class="cifra">1.687</p><p class="gris">ópticas en Chile en 2026</p></div>
      <div><p class="cifra">53 %</p><p class="gris">están en la Región Metropolitana (897)</p></div>
      <div><p class="cifra">66 %</p><p class="gris">o más son ópticas independientes</p></div></div>
      <p>El mercado está muy repartido: las cadenas son visibles, pero la mayoría de los locales son independientes. GMO y Place Vendôme pertenecen al mismo grupo (EssilorLuxottica), y Rotter &amp; Krauss fue comprada en 2026 por Empresas SB (Salcobrand).</p>
      <p class="gris">Fuentes: estudio Xbrein citado por ${F("https://www.optimoda.es/internacional/chile-alcanza-las-1-687-opticas-y-confirma-la-fortaleza-de-un-mercado-altamente-atomizado/", "Optimoda")} · ${F("https://www.latercera.com/pulso/noticia/fne-da-luz-verde-para-la-compra-de-las-opticas-rotter-krauss-por-parte-de-salcobrand/", "La Tercera")}.</p>` },
    { t: "Las cadenas", html: `<div class="desliza"><table class="tabla">
      <tr><th>Cadena</th><th>Tiendas</th><th>Precio de entrada</th><th>Cuotas sin interés</th><th>Promociones habituales</th></tr>
      <tr><td><b>${F("https://www.ryk.cl/promociones-rotter-krauss.html", "Rotter &amp; Krauss")}</b><br><span class="gris">Media y alta</span></td><td>100 a 122 según la fuente</td><td>Marco propio (Kalani) $54.900 + cristales desde $25.000: <b>unos $80.000</b></td><td>6 o 12 según el producto</td><td>Hasta 25 % en marco + cristales, 30 % en multifocales, descuentos con bancos</td></tr>
      <tr><td><b>${F("https://gmo.cl/pages/promociones", "GMO")}</b><br><span class="gris">Media</span></td><td>108</td><td>Marco + cristales <b>desde $39.900</b> (promoción que terminó el 30-11-2026; precio actual por confirmar)</td><td>Hasta 12</td><td>Segundo par a mitad de precio, 15 % en la primera compra</td></tr>
      <tr><td><b>${F("https://www.opv.cl/", "Place Vendôme")}</b><br><span class="gris">Media y alta</span></td><td>Más de 60</td><td>Marco propio (Seen) desde $14.950 en oferta; packs de marca desde $124.900</td><td>Hasta 12</td><td>Segundo par a mitad de precio, 15 % en la primera compra, despacho gratis</td></tr>
      <tr><td><b>${F("https://www.schilling.cl/condiciones-promocionales", "Schilling")}</b><br><span class="gris">Media y económica</span></td><td>18 en la RM</td><td>Marco + cristales monofocales <b>desde $29.900</b>; multifocales desde $89.900</td><td>Hasta 12</td><td>2x1 en lentes de sol, segundo par hasta 50 %, examen visual desde $6.000</td></tr>
      <tr><td><b>${F("https://www.econopticas.cl/", "Econópticas")}</b><br><span class="gris">Económica</span></td><td>25 en 9 regiones</td><td>Marcos de marca desde $60.000; sol desde $30.000</td><td>Sin dato</td><td>Sin dato</td></tr></table></div>
      <p class="gris">El número de cuotas aparece en sus sitios sin detallar con qué bancos o tarjetas aplica.</p>` },
    { t: "Ópticas en línea y marcas nuevas", html: `<div class="desliza"><table class="tabla">
      <tr><th>Marca</th><th>Propuesta</th><th>Precio</th><th>Cuotas</th></tr>
      <tr><td><b>${F("https://www.benandfrank.cl/shop/category/opticos-41", "Ben &amp; Frank")}</b></td><td>Diseño propio a precio fijo, examen gratis en tienda, despacho gratis. Cerca de 10 tiendas, casi todas en Santiago</td><td>Lente completo desde $89.000 a $99.000; multifocal + $149.000</td><td>Sin dato</td></tr>
      <tr><td><b>${F("https://www.anteojoskarun.cl/collections/lentes-opticos", "Karün")}</b></td><td>Marca chilena con materiales reciclados</td><td>Marcos $69.000 a $129.000; cristales desde + $20.000</td><td>6</td></tr>
      <tr><td><b>Lentesplus</b></td><td>Sobre todo lentes de contacto por internet</td><td>Sin dato de marcos</td><td>6 o 12 según la fuente</td></tr>
      <tr><td><b>${F("https://opticasarlin.com/pages/lentes-opticos-a-domicilio-con-despacho-a-todo-chile", "Ópticas Arlin")}</b></td><td>Lentes a domicilio</td><td>2x1 en ópticos por $59.990</td><td>Mercado Pago</td></tr></table></div>` },
    { t: "Precios por marca", html: `<p>Precio normal del marco solo, sin cristales. Casi siempre hay 25 % a 30 % de descuento sobre estos valores.</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Marca</th><th>Rango</th><th>Precio típico</th><th>Fuente</th></tr>
      <tr><td>Marcas propias de cadena (Seen, Kalani, Lucca)</td><td>$9.900 (sol) a $54.900</td><td>$29.900</td><td>Sitios de cada cadena</td></tr>
      <tr><td>Polaroid · sol</td><td>$59.900 a $99.900</td><td>$69.900</td><td>${F("https://www.ryk.cl/anteojos-de-sol/anteojos-sol-polaroid", "R&amp;K")}</td></tr>
      <tr><td>Vogue · ópticos</td><td>$72.900 a $101.900</td><td>$77.900</td><td>${F("https://www.ryk.cl/anteojos-opticos?prefn1=brand&prefv1=Vogue", "R&amp;K")}</td></tr>
      <tr><td>Vogue · sol</td><td>$71.900 a $107.900</td><td>$76.900</td><td>${F(RYK("Vogue"), "R&amp;K")}</td></tr>
      <tr><td>Armani Exchange · sol</td><td>$96.900 a $131.900</td><td>$108.900</td><td>${F("https://www.opv.cl/", "Place Vendôme")}</td></tr>
      <tr><td>Ray-Ban · ópticos</td><td>$84.900 (niños) a $205.900</td><td>$164.900</td><td>${F("https://www.ryk.cl/anteojos-opticos?prefn1=brand&prefv1=Ray-Ban", "R&amp;K")}</td></tr>
      <tr><td>Ray-Ban · sol</td><td>$138.900 a $285.900 (adulto)</td><td>$164.900</td><td>${F("https://www.ryk.cl/anteojos-de-sol/anteojos-sol-ray-ban", "R&amp;K")}</td></tr>
      <tr><td>Oakley · sol</td><td>$131.900 en adelante</td><td>$162.900</td><td>${F(RYK("Oakley"), "R&amp;K")}</td></tr>
      <tr><td>Tommy Hilfiger · ópticos</td><td>$139.900 a $221.900</td><td>$154.900</td><td>${F("https://www.ryk.cl/anteojos-opticos?prefn1=brand&prefv1=Tommy%20Hilfiger", "R&amp;K")}</td></tr>
      <tr><td>Carrera · sol</td><td>$129.900 a $234.900</td><td>$169.900</td><td>${F(RYK("Carrera"), "R&amp;K")}</td></tr>
      <tr><td>Carolina Herrera · sol</td><td>$189.900 a $294.900</td><td>$254.900</td><td>${F(RYK("Carolina%20Herrera"), "R&amp;K")}</td></tr>
      <tr><td>Gucci · sol</td><td>$188.900 a $389.900</td><td>$249.900</td><td>${F(RYK("Gucci"), "R&amp;K")}</td></tr>
      <tr><td>Prada · sol</td><td>$328.900 a $424.900</td><td>$353.000</td><td>${F("https://www.opv.cl/", "Place Vendôme")}</td></tr></table></div>
      <p><b>Cristales:</b> en Rotter &amp; Krauss los packs van de $25.000 (básico) a $160.000 (el más completo), con escalones en $50.000, $75.000, $100.000 y $130.000. Sirve como referencia para armar tu propia lista de precios en 3 niveles.</p>
      <p class="gris">Sin dato para Armani Exchange, Prada, Gucci y Carrera en ópticos, ni para tiendas por departamento.</p>` },
    { t: "Convenios que ofrecen las cadenas", html: `<div class="desliza"><table class="tabla">
      <tr><th>Convenio</th><th>${F("https://www.ryk.cl/convenios-rotter-krauss.html", "Rotter &amp; Krauss")}</th><th>${F("https://www.schilling.cl/alianzas", "Schilling")}</th></tr>
      <tr><td>Fonasa</td><td>10 %</td><td>15 %</td></tr>
      <tr><td>Isapre Consalud</td><td>15 %</td><td>15 %</td></tr>
      <tr><td>Isapre Banmédica</td><td>10 %</td><td>15 %</td></tr>
      <tr><td>Isapre Colmena</td><td>15 % en ópticos</td><td>Sin dato</td></tr>
      <tr><td>Caja Los Andes</td><td>10 %</td><td>20 %</td></tr>
      <tr><td>Caja La Araucana</td><td>15 % a 25 %</td><td>Sin dato</td></tr></table></div>
      <p>Además aceptan tarjetas de casas comerciales (Cencosud, CMR Falabella, Ripley, ABC, Lider BCI) y pago con excedentes de Isapre mediante I-Med. <b>Para una óptica independiente</b>, lo alcanzable es: cuotas sin interés a través de tu proveedor de pagos, entregar siempre boleta y detalle para reembolso, y un convenio propio con 2 o 3 empresas, colegios o juntas de vecinos del sector.</p>` },
    { t: "Lo bueno y lo malo de las cadenas", html: `<div class="rejilla">
      <div><h3>A su favor</h3><ul><li>Precios de entrada muy bajos ($29.900 a $39.900 con cristales).</li><li>Hasta 12 cuotas sin interés y descuentos con bancos.</li><li>Muchos convenios de salud.</li><li>Todas las marcas conocidas y venta por internet.</li><li>Presencia en malls y presupuesto de publicidad permanente.</li></ul></div>
      <div><h3>En su contra</h3><ul><li>Reclamos públicos por <b>atrasos de 10 a 15 días o más</b> en la entrega.</li><li>Reclamos por cristales mal montados y garantías lentas.</li><li>Atención apurada y rotación de vendedores.</li><li>El precio de entrada casi nunca es el precio final: los cristales se cobran por niveles.</li><li>Promociones difíciles de entender (condiciones, marcas excluidas).</li></ul></div></div>
      <p class="gris">Los puntos en contra provienen de reclamos individuales publicados en reclamos.cl (${F("https://www.reclamos.cl/empresa/rotter_krauss", "ejemplo 1")}, ${F("https://www.reclamos.cl/empresa/opticas_gmo", "ejemplo 2")}). No son una estadística: muestran qué le molesta a la gente.</p>` },
    { t: "Dónde puede ganar una óptica de barrio", html: `<div class="desliza"><table class="tabla">
      <tr><th>Ellos</th><th>Tú</th><th>Cómo mostrarlo en Instagram</th></tr>
      <tr><td>Entregas que se atrasan</td><td><b>Plazo cumplido y aviso por WhatsApp</b></td><td>Historia "listos en 5 días": pedido entregado, con fecha</td></tr>
      <tr><td>Precio "desde" que después sube</td><td><b>Precio final cerrado antes de pagar</b></td><td>Carrusel "cuánto cuestan de verdad unos lentes": 3 ejemplos completos</td></tr>
      <tr><td>Atención apurada</td><td><b>La misma persona te atiende siempre</b></td><td>Reels con el equipo, nombre y cara</td></tr>
      <tr><td>Postventa lenta</td><td><b>Ajustes y reparaciones al tiro</b></td><td>Video de un arreglo hecho en el momento</td></tr>
      <tr><td>Clientes de todo Chile</td><td><b>Vecinos de {comuna}</b></td><td>Negocios vecinos, convenios con colegios y empresas cercanas</td></tr></table></div>
      <p><b>No compitas por precio.</b> Con marcos propios desde $9.900 y packs desde $29.900, las cadenas siempre pueden bajar más. Sí conviene tener <b>una oferta de entrada clara</b> (por ejemplo, marco + cristales con antirreflejo a precio cerrado) para que nadie descarte la óptica por creerla cara, y ofrecer cuotas sin interés, porque todas las cadenas lo hacen.</p>` },
    { t: "Tu competencia directa: tarea de una tarde", html: `<p>Lo anterior es el panorama nacional. Lo que más pesa son las ópticas a menos de 1 km de tu local. Busca "óptica" en Google Maps desde tu dirección y anota, para las 5 más cercanas:</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Óptica</th><th>Distancia</th><th>Nota y n.º de opiniones en Google</th><th>Seguidores en Instagram</th><th>Última publicación</th><th>Precio de entrada</th><th>Cuotas</th><th>Qué hacen bien</th><th>Qué hacen mal</th></tr>
      <tr><td>1.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>2.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>3.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>4.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>5.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table></div>
      <p>Lee sus opiniones de 1 y 2 estrellas: ahí está la lista de lo que tu óptica debe hacer mejor y contar en redes. Como referencia de tamaño en Instagram: Rotter &amp; Krauss ronda los 64.000 seguidores, Schilling los 41.000 y Place Vendôme los 25.000 (cifras aproximadas). Una óptica de barrio con 1.000 seguidores reales del sector ya tiene una audiencia útil.</p>` }
  ]
};
