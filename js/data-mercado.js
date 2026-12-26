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
  entrada: `Cómo están las cadenas y las ópticas en línea en Chile: demanda, tamaño del mercado, precios, cuotas, cobertura de salud, normas, Instagram de la competencia y tendencias. Datos tomados de sus sitios públicos el <b>26 de diciembre de 2026</b>; precios y promociones cambian seguido, así que revísalos antes de usarlos en una decisión.`,
  secciones: [
    { t: "El mercado en una mirada", html: `<div class="rejilla">
      <div><p class="cifra">1.687</p><p class="gris">ópticas en Chile en 2026</p></div>
      <div><p class="cifra">53 %</p><p class="gris">están en la Región Metropolitana (897)</p></div>
      <div><p class="cifra">66 %</p><p class="gris">o más son ópticas independientes</p></div></div>
      <p>El mercado está muy repartido: las cadenas son visibles, pero la mayoría de los locales son independientes. GMO y Place Vendôme pertenecen al mismo grupo (EssilorLuxottica), y Rotter &amp; Krauss fue comprada en 2026 por Empresas SB (Salcobrand).</p>
      <p class="gris">Fuentes: estudio Xbrein citado por ${F("https://www.optimoda.es/internacional/chile-alcanza-las-1-687-opticas-y-confirma-la-fortaleza-de-un-mercado-altamente-atomizado/", "Optimoda")} · ${F("https://www.latercera.com/pulso/noticia/fne-da-luz-verde-para-la-compra-de-las-opticas-rotter-krauss-por-parte-de-salcobrand/", "La Tercera")}.</p>` },
    { t: "La demanda: quién necesita lentes", html: `<div class="rejilla">
      <div><p class="cifra">47,7 %</p><p class="gris">de las personas encuestadas usa lentes (Encuesta Nacional de Salud 2016-2017; era cerca de 43 % en 2009-2010)</p></div>
      <div><p class="cifra">80 %</p><p class="gris">de los mayores de 65 años usa lentes; de los que no usan, 8 de cada 10 los necesitarían</p></div>
      <div><p class="cifra">19,8 %</p><p class="gris">de la población tiene 60 años o más: 3.665.028 personas (Censo 2024)</p></div></div>
      <ul><li><b>Adultos:</b> un estudio en trabajadores de 5 regiones (2019) encontró algún vicio de refracción en 61,8 %. No representa a todo el país, pero muestra el orden de magnitud.</li>
      <li><b>Presbicia:</b> afecta a cerca de 60 % de los mayores de 40 años según estudios internacionales citados por el Minsal. Es el cliente de multifocales, el de mayor valor por venta.</li>
      <li><b>Niños y jóvenes:</b> en unos 5.500 escolares de 6 a 19 años, 15 % tenía vicios de refracción y cerca de 5 % miopía. Entre los escolares atendidos por Junaeb, las miopías altas aumentaron entre 2012 y 2018.</li>
      <li><b>Pantallas:</b> un metaanálisis internacional de 2025 asocia cada hora diaria adicional de pantalla con 21 % más de riesgo de miopía (certeza baja; no es un dato chileno).</li>
      <li><b>Envejecimiento:</b> los mayores de 65 pasaron de 11,4 % (2017) a 14 % (2024). Cada año hay más clientes de lentes para cerca y multifocales.</li>
      <li><b>Recambio:</b> una encuesta pequeña de una tesis de la U. de Chile indica que lo más común es cambiar lentes cada 2 años (24,5 %) o cada 3 (21,3 %). No hay un dato representativo.</li></ul>
      <p><b>Qué significa para {nombre}:</b> hay tres públicos claros: mayores de 40 (presbicia y multifocales), familias con escolares (control visual antes de marzo) y personas que trabajan con pantallas. El calendario de contenidos ya le habla a los tres.</p>
      <p class="gris">Fuentes: ${F("https://diprece.minsal.cl/le-informamos/auge/acceso-guias-clinicas/guias-clinicas-desarrolladas-utilizando-manual-metodologico/vicios-de-refraccion-en-personas-de-65-anos-y-mas/descripcion-y-epidemiologia/", "Minsal")} · ${F("https://rcientificas.uninorte.edu.co/index.php/salud/article/view/10714", "estudio en trabajadores")} · ${F("https://sochipe.cl/v3/esteto_articulo_solo.php?id=1019", "Sochipe")} · ${F("https://www.researchgate.net/publication/357173503_Miopia_y_Astigmatismo_miopico_en_escolares", "escolares Junaeb")} · ${F("https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2025/03/27/primeros-resultados-del-censo-2024-18.480.432-personas-fueron-censadas-en-chile-manteni%C3%A9ndose-la-tendencia-de-envejecimiento-de-la-poblaci%C3%B3n", "INE, Censo 2024")} · ${F("https://www.diarioestrategia.cl/texto-diario/mostrar/6034175/ine-pais-residen-3665028-personas-60-anos-equivalentes-198-poblacion-residente", "INE-Senama")} · ${F("https://repositorio.uchile.cl/bitstream/handle/2250/182223/Tesis%20-%20Cristian%20Dominguez%20-%20Paret%20I.pdf?sequence=1", "tesis U. de Chile")}. El 47,7 % está citado de segunda mano. Sin dato: porcentaje de población de 40 años o más.</p>` },
    { t: "Tamaño del mercado y quién vende más", html: `<p>No hay una cifra única. Dos estimaciones con alcances distintos: <b>US$ 502 millones en 2024</b>, con proyección de US$ 1.038 millones a 2030 (Grand View Research), y US$ 204,7 millones en 2018 (Euromonitor, citado en una tesis de la U. de Chile). Tómalas como un rango, no como un dato exacto.</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Grupo</th><th>Participación en ventas 2025</th><th>En lentes ópticos</th><th>En lentes de sol</th></tr>
      <tr><td><b>Luxottica</b> (GMO, Econópticas, Place Vendôme, Sunglass Hut)</td><td>50 % a 60 %</td><td>40 % a 50 %</td><td>70 % a 80 %</td></tr>
      <tr><td><b>Rotter &amp; Krauss</b></td><td>30 % a 40 %</td><td>30 % a 40 %</td><td>Sin dato</td></tr>
      <tr><td><b>Schilling</b></td><td>10 % a 20 %</td><td>Sin dato</td><td>Sin dato</td></tr>
      <tr><td><b>Karün</b></td><td>0 % a 5 %</td><td>Sin dato</td><td>Sin dato</td></tr></table></div>
      <p><b>Ojo con esta tabla:</b> la Fiscalía Nacional Económica (FNE) calculó estos rangos solo entre los actores que consultó; las ópticas independientes no aparecen. En número de locales la foto es la contraria: dos de cada tres ópticas están fuera de las grandes cadenas, y la cantidad de locales creció 49 % en 5 años.</p>
      <p>Rotter &amp; Krauss vendió $58.500 millones en 2025 (+9,5 %). Su compra por Empresas SB (Salcobrand) fue aprobada el 22 de septiembre de 2026: es esperable ver más cruce entre farmacia y óptica.</p>
      <p class="gris">Fuentes: ${F("https://www.fne.gob.cl/wp-content/uploads/2026/09/inap1_F480_2026.pdf", "informe FNE, tabla 1")} · ${F("https://www.emol.com/noticias/Economia/2026/09/29/1212735/negocio-anteojos-chile.html", "Emol")} · ${F("https://www.latercera.com/pulso/noticia/hay-casi-1700-opticas-en-chile-rotter-krauss-y-gmo-lideran-un-mercado-atomizado/", "La Tercera")} · ${F("https://www.grandviewresearch.com/horizon/outlook/eyewear-market/chile", "Grand View Research")}. Sin dato: peso de la venta por internet y gasto promedio por par.</p>` },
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
    { t: "Otros competidores: tiendas, internet y farmacias", html: `<div class="desliza"><table class="tabla">
      <tr><th>Canal</th><th>Qué venden</th><th>Precios vistos en diciembre de 2026</th></tr>
      <tr><td><b>${F("https://simple.ripley.cl/accesorios-y-complementos/optica", "Ripley")}</b></td><td>Marcos y lentes de sol de marca por internet</td><td>Marco Guess $93.990 (normal $104.900); Ray-Ban Wayfarer $139.990 (normal $164.900)</td></tr>
      <tr><td><b>${F("https://www.falabella.com/falabella-cl/category/CATG36412/Marcos-de-lentes", "Falabella")}</b></td><td>Marketplace con 562 marcos</td><td>Ray-Ban $104.990 a $169.900; Carrera $50.990 a $70.990; lentes de lectura $10.990 a $13.990</td></tr>
      <tr><td><b>${F("https://listado.mercadolibre.cl/marcos-para-lentes", "Mercado Libre")}</b></td><td>Marcos genéricos sin cristales ni atención</td><td>El más vendido: marco con 5 clips de sol a $19.990; marcos de $13.000 a $27.000; lentes de sol de $8.690 a $27.742</td></tr>
      <tr><td><b>Farmacias</b></td><td>Lentes de lectura premontados (se venden sin receta)</td><td>${F("https://www.cruzverde.cl/lente-de-lectura-purpura-15/292152.html", "Cruz Verde")} $5.990; ${F("https://salcobrand.cl/products/bright-lente-lec-red-1-5", "Salcobrand")} $6.999</td></tr>
      <tr><td><b>Lentes de contacto por internet</b></td><td>Acuvue Oasys, caja de 6</td><td>${F("https://optisalud.cl/products/acuvue-oasys-miopia-o-hipermetropia", "Optisalud")} $32.500 (oferta); Visión Directa $38.635; Lens.cl $39.900; ${F("https://gmo.cl/products/acuvue-oasys", "GMO")} $44.500</td></tr>
      <tr><td><b>Cadenas regionales</b></td><td>Ópticas con varias sucursales fuera de Santiago</td><td>${F("https://opticaantofagasta.cl/sucursales/", "Óptica Antofagasta")} (norte y Santiago), ${F("https://losadaoptica.cl/locales/", "Losada")} (Valparaíso, Concón, Parral), Enfoque Óptica (La Serena, Concepción)</td></tr></table></div>
      <p><b>Lectura:</b> el marco solo se consigue barato en cualquier parte. Lo que estos canales no dan es medición, cristales bien montados, ajuste y garantía. Ese es el producto de una óptica, y hay que decirlo en cada publicación de precio.</p>
      <p class="gris">Sin dato: Paris, Lider y Lentesplus.</p>` },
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
    { t: "Cristales, exámenes y plazos de entrega", html: `<h3>Examen visual</h3>
      <div class="desliza"><table class="tabla">
      <tr><th>Dónde</th><th>Precio</th></tr>
      <tr><td>${F("https://www.ryk.cl/homepage-exp1.html", "Rotter &amp; Krauss")}</td><td>$5.000; gratis en campañas</td></tr>
      <tr><td>${F("https://www.schilling.cl/preguntas-frecuentes", "Schilling")}</td><td>$8.000; $6.000 hasta el 31-12-2026</td></tr>
      <tr><td>GMO</td><td>$4.990 en campaña del Día Mundial de la Visión (dato de prensa)</td></tr>
      <tr><td>${F("https://www.benandfrank.cl/stores", "Ben &amp; Frank")} y ópticas independientes como ${F("https://losadaoptica.cl/servicios/examen-visual/", "Losada")}</td><td>Gratis</td></tr></table></div>
      <h3>Cristales</h3>
      <div class="desliza"><table class="tabla">
      <tr><th>Tipo</th><th>Precio visto</th><th>Dónde</th></tr>
      <tr><td>Monofocal básico</td><td>Desde $19.900 a $30.000</td><td>${F("https://www.mood.cl/cristales", "Mood")}, ${F("https://www.anteojoskarun.cl/collections/cristales-opticos", "Karün")}</td></tr>
      <tr><td>Antirreflejo + filtro de luz azul</td><td>$50.000</td><td>Karün</td></tr>
      <tr><td>Fotocromático</td><td>Desde $44.900; Transitions Gen S $159.990 a $175.990</td><td>Mood, ${F("https://lens.cl/collections/cristales", "Lens.cl")}</td></tr>
      <tr><td>Extra delgado con antirreflejo</td><td>$124.990</td><td>Lens.cl</td></tr>
      <tr><td>Multifocal de entrada</td><td>Marco + multifocales desde $89.900 (promoción)</td><td>Schilling</td></tr>
      <tr><td>Multifocal de marca</td><td>Rodenstock desde $299.900; Varilux de $489.990 a $874.990</td><td>Mood, ${F("https://lens.cl/collections/varilux", "Lens.cl")}</td></tr></table></div>
      <h3>Plazos</h3>
      <ul><li><b>Rotter &amp; Krauss:</b> 10 días hábiles en tienda; por internet 3 días (monofocal) o 5 (multifocal) en la RM, y 4 o 6 en regiones (${F("https://www.ryk.cl/tiempos-de-entrega.html", "fuente")}).</li>
      <li><b>Schilling:</b> 4 a 7 días hábiles por internet.</li>
      <li><b>GMO:</b> 2 a 7 días hábiles según su portada, pero 10 a 15 según sus ${F("https://gmo.cl/pages/terminos-y-condiciones", "términos y condiciones")}.</li>
      <li><b>Independientes:</b> varias prometen monofocales simples "en 1 hora" (${F("https://opticachi.com/", "ejemplo")}).</li></ul>
      <p><b>Qué hacer con esto:</b> un examen gratis o a precio simbólico ya es lo normal; no es un diferenciador, es el mínimo. El plazo sí lo es: si {nombre} puede entregar monofocales de stock en 24 a 48 horas y lo cumple, tiene un argumento que las cadenas no igualan en tienda.</p>
      <p class="gris">Precios de diciembre de 2026. Sin dato: examen en Place Vendôme y Econópticas.</p>` },
    { t: "Convenios que ofrecen las cadenas", html: `<div class="desliza"><table class="tabla">
      <tr><th>Convenio</th><th>${F("https://www.ryk.cl/convenios-rotter-krauss.html", "Rotter &amp; Krauss")}</th><th>${F("https://www.schilling.cl/alianzas", "Schilling")}</th></tr>
      <tr><td>Fonasa</td><td>10 %</td><td>15 %</td></tr>
      <tr><td>Isapre Consalud</td><td>15 %</td><td>15 %</td></tr>
      <tr><td>Isapre Banmédica</td><td>10 %</td><td>15 %</td></tr>
      <tr><td>Isapre Colmena</td><td>15 % en ópticos</td><td>Sin dato</td></tr>
      <tr><td>Caja Los Andes</td><td>10 %</td><td>20 %</td></tr>
      <tr><td>Caja La Araucana</td><td>15 % a 25 %</td><td>Sin dato</td></tr></table></div>
      <p>Además aceptan tarjetas de casas comerciales (Cencosud, CMR Falabella, Ripley, ABC, Lider BCI) y pago con excedentes de Isapre mediante I-Med. <b>Para una óptica independiente</b>, lo alcanzable es: cuotas sin interés a través de tu proveedor de pagos, entregar siempre boleta y detalle para reembolso, y un convenio propio con 2 o 3 empresas, colegios o juntas de vecinos del sector.</p>` },
    { t: "Fonasa, GES, Isapres y Junaeb: quién paga los lentes", html: `<div class="desliza"><table class="tabla">
      <tr><th>Sistema</th><th>Qué cubre</th><th>Qué implica para la óptica</th></tr>
      <tr><td><b>GES n.º 29</b><br><span class="gris">65 años y más</span></td><td>Lentes para miopía, astigmatismo o hipermetropía: arancel $40.060, copago $0 en Fonasa y $8.010 en Isapre. Presbicia pura: arancel $5.270. Plazo de entrega: 30 días.</td><td>Se entrega por la red del prestador, no en cualquier óptica. Muchos mayores igual compran un segundo par mejor o más rápido.</td></tr>
      <tr><td><b>Fonasa</b><br><span class="gris">fuera del GES</span></td><td>Bonificación de lentes ópticos (código 23 01 071) para tramos B, C y D desde los 55 años: arancel $25.730, bonifica $12.860 (dato 2026 de un blog de óptica; confirmar en Fonasa).</td><td>Monto bajo: sirve como ayuda, no decide la compra.</td></tr>
      <tr><td><b>Isapres</b></td><td>Ítem "Óptica (marcos y cristales)": reembolso de 70 % a 80 % con tope de 1 UF por compra y cerca de 2 UF al año, según el plan (1 UF = $40.627 al 01-06-2026).</td><td>Piden <b>receta y boleta o factura con detalle</b>. Entregarlas siempre y explicarlo en redes es un servicio que vende.</td></tr>
      <tr><td><b>Junaeb</b></td><td>Lentes gratis para escolares de colegios públicos y subvencionados. Solo en Biobío se licitaron 20.372 lentes en 2025.</td><td>Cubre el primer par básico. Queda espacio para el segundo par, el repuesto y marcos más resistentes.</td></tr>
      <tr><td><b>Cajas de compensación</b></td><td>Descuentos, no reembolsos: Los Andes 20 % en GMO y Econópticas, 30 % en Völker; La Araucana 25 % en Ópticas Gama y 20 % en Schilling.</td><td>Un convenio con una caja es difícil para un local solo; un descuento propio para empresas y colegios vecinos es más alcanzable.</td></tr></table></div>
      <p><b>Idea de contenido:</b> un carrusel "cómo reembolsar tus lentes en la Isapre" con los 3 pasos (receta, boleta con detalle, solicitud en la aplicación de la Isapre). Responde una duda real y muestra que la óptica entrega los papeles correctos.</p>
      <p class="gris">Fuentes: ${F("https://auge.minsal.cl/problemasdesalud/index/29", "Minsal, GES 29")} · ${F("https://www.ventanillaunicasocial.gob.cl/micro-ficha/acceso/auge-ges/vicios-de-refraccion-en-personas-de-65-anos-y-mas", "Ventanilla Única Social")} · ${F("https://bonoboss.cl/blogs/blog-optica-relojeria-sustentabilidad-bonoboss/reembolso-lentes-opticos-isapre-fonasa-chile-2026", "blog Bonoboss")} · ${F("https://publicaproductos.consalud.cl/publicaplanespdf/PDF/Full/13-LF6001-26-FULL.pdf", "plan Consalud 2026")} · ${F("https://www.diarioconcepcion.cl/ciudad/2025/09/07/biobio-cerca-de-20-mil-lentes-opticos-seran-destinados-a-estudiantes-de-educacion-publica-y-subvencionada.html", "Diario Concepción")} · ${F("https://gmo.cl/pages/convenios", "GMO")} · ${F("https://ovk.cl/pages/convenios", "Völker")} · ${F("https://beneficios.laaraucana.cl/salud", "La Araucana")}. Las fichas GES no indican el año del arancel y las páginas de las cajas no tienen fecha: reconfirmar antes de publicar cifras.</p>` },
    { t: "Normas que debe cumplir una óptica", html: `<ul>
      <li><b>Autorización sanitaria.</b> El Reglamento de Establecimientos de Óptica (${F("https://www.bcn.cl/leychile/navegar?i=7299", "Decreto 4 de 1985")}) exige autorización de la Seremi de Salud, un director técnico óptico o contactólogo, equipamiento mínimo (como frontofocómetro) y un registro de recetas. La ${F("https://www.seremidesaludnuble.cl/wp-content/uploads/2021/03/Requisitos-Optica-Incluye-Pauta-Chequeo.pdf", "pauta de chequeo de la Seremi de Ñuble")} sirve de lista de control.</li>
      <li><b>Cristales solo con receta.</b> El ${F("https://www.bcn.cl/leychile/navegar?idNorma=1138841", "artículo 126 del Código Sanitario")} reserva a las ópticas la fabricación de lentes con fuerza dióptrica, siempre con receta.</li>
      <li><b>Quién puede recetar.</b> Además del oftalmólogo, la ${F("https://www.bcn.cl/leychile/Navegar/imprimir?idNorma=1021286", "Ley 20.470")} permite al tecnólogo médico con mención en oftalmología detectar vicios de refracción y recetar lentes. La prohibición de tener consultas dentro de la óptica fue declarada inconstitucional por el Tribunal Constitucional (2019-2020).</li>
      <li><b>Lentes de lectura premontados.</b> La ${F("https://www.bcn.cl/leychile/Navegar?idNorma=240002", "Ley 20.029")} permite venderlos sin receta si tienen la misma potencia en ambos ojos y llevan la advertencia de consultar a un especialista.</li>
      <li><b>Garantía legal:</b> 6 meses, como cualquier producto. El Sernac ha fiscalizado ópticas por este punto.</li></ul>
      <p><b>En Instagram:</b> nunca escribir "examen oftalmológico" si quien atiende no es oftalmólogo; decir "evaluación visual" o "examen visual" e indicar quién lo realiza. Esto es un resumen informativo, no asesoría legal: confirmar los requisitos con la Seremi de Salud de la región.</p>
      <p class="gris">Sin dato: norma específica para la venta de lentes de contacto.</p>` },
    { t: "Lo bueno y lo malo de las cadenas", html: `<div class="rejilla">
      <div><h3>A su favor</h3><ul><li>Precios de entrada muy bajos ($29.900 a $39.900 con cristales).</li><li>Hasta 12 cuotas sin interés y descuentos con bancos.</li><li>Muchos convenios de salud.</li><li>Todas las marcas conocidas y venta por internet.</li><li>Presencia en malls y presupuesto de publicidad permanente.</li></ul></div>
      <div><h3>En su contra</h3><ul><li>Reclamos públicos por <b>atrasos de 10 a 15 días o más</b> en la entrega.</li><li>Reclamos por cristales mal montados y garantías lentas.</li><li>Atención apurada y rotación de vendedores.</li><li>El precio de entrada casi nunca es el precio final: los cristales se cobran por niveles.</li><li>Promociones difíciles de entender (condiciones, marcas excluidas).</li></ul></div></div>
      <p class="gris">Los puntos en contra provienen de reclamos individuales publicados en reclamos.cl (${F("https://www.reclamos.cl/empresa/rotter_krauss", "ejemplo 1")}, ${F("https://www.reclamos.cl/empresa/opticas_gmo", "ejemplo 2")}). No son una estadística: muestran qué le molesta a la gente.</p>` },
    { t: "Instagram de la competencia", html: `<p>Perfiles públicos revisados el 26 de diciembre de 2026. Los me gusta y comentarios no se ven sin iniciar sesión, así que no se puede saber qué publicación funciona mejor: solo cuánto y qué publican.</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Cuenta</th><th>Seguidores</th><th>Ritmo</th><th>Qué publican</th></tr>
      <tr><td>${F("https://www.instagram.com/opticasgmo/", "@opticasgmo")}</td><td>118.000 (cuenta probablemente regional)</td><td>12 en 28 días</td><td>Mitad Reels, carruseles de texto</td></tr>
      <tr><td>${F("https://www.instagram.com/benandfrank.cl/", "@benandfrank.cl")}</td><td>89.100</td><td>12 en 17 días</td><td>Reels con humor tipo meme, carruseles, fotos</td></tr>
      <tr><td>${F("https://www.instagram.com/rotterykrauss/", "@rotterykrauss")}</td><td>71.300</td><td>12 en 18 días</td><td>Sobre todo Reels, colaboraciones con medios y marcas</td></tr>
      <tr><td>${F("https://www.instagram.com/opticasschilling/", "@opticasschilling")}</td><td>42.200</td><td>12 en 2 meses</td><td>Reels centrados en el examen visual</td></tr>
      <tr><td>${F("https://www.instagram.com/karun_world/", "@karun_world")}</td><td>35.100 (cuenta mundial)</td><td>12 en 5 meses</td><td>Carruseles sobre sustentabilidad</td></tr>
      <tr><td>${F("https://www.instagram.com/opticasplacevendome/", "@opticasplacevendome")}</td><td>27.000</td><td>12 en 21 días</td><td>Moda, Reels con influencers</td></tr>
      <tr><th colspan="4">Ópticas independientes</th></tr>
      <tr><td>${F("https://www.instagram.com/enfoqueoptica/", "@enfoqueoptica")}<br><span class="gris">La Serena y Concepción</span></td><td>121.000</td><td>1 a 2 al mes</td><td>Solo Reels; gancho "armazón gratis"</td></tr>
      <tr><td>${F("https://www.instagram.com/opticabahiacl/", "@opticabahiacl")}<br><span class="gris">Providencia, estilo vintage</span></td><td>33.300</td><td>12 en 11 días</td><td>Fotos de producto casi a diario, algunos Reels</td></tr>
      <tr><td>${F("https://www.instagram.com/lentesopticoscl/", "@lentesopticoscl")}<br><span class="gris">Santiago, venta por WhatsApp</span></td><td>16.100</td><td>12 en un mes</td><td>Carruseles de producto con precio</td></tr>
      <tr><td>${F("https://www.instagram.com/opticainfantilchile/", "@opticainfantilchile")}<br><span class="gris">Concepción, solo niños</span></td><td>8.155</td><td>1 al mes</td><td>Reels; precio visible en una historia destacada</td></tr>
      <tr><td>${F("https://www.instagram.com/opticas.delmar/", "@opticas.delmar")}<br><span class="gris">Viña del Mar</span></td><td>2.035</td><td>Casi inactiva</td><td>Últimas publicaciones de 2024 y 2025</td></tr></table></div>
      <p><b>Lo que se aprende:</b></p>
      <ul><li>Las cadenas publican <b>3 a 5 veces por semana</b> y la mitad o más son Reels. Tres publicaciones semanales, como propone el calendario, es el piso para verse activo.</li>
      <li>Las independientes que crecieron eligieron <b>un nicho claro</b>: vintage, niños, precio con venta por WhatsApp o un gancho fuerte. Ninguna intenta parecerse a una cadena.</li>
      <li>Mostrar <b>el precio</b> (en la publicación o en una historia destacada) es común entre las independientes y casi inexistente en las cadenas.</li>
      <li>Hay cuentas con muchos seguidores y poca actividad: el número de seguidores no dice si venden. La medida que importa son las conversaciones por WhatsApp.</li></ul>` },
    { t: "Cómo compra la gente: Instagram, WhatsApp y fechas Cyber", html: `<div class="rejilla">
      <div><p class="cifra">13,7 M</p><p class="gris">de usuarios de Instagram en Chile: 68,6 % de la población (2026)</p></div>
      <div><p class="cifra">90,8 %</p><p class="gris">de los usuarios de internet de 16 años o más usa WhatsApp</p></div>
      <div><p class="cifra">83 %</p><p class="gris">de los consumidores usa WhatsApp en algún momento de la compra (Accenture)</p></div></div>
      <ul><li><b>WhatsApp cierra ventas:</b> entre empresas que usan la plataforma Vambe, 27 % de las ventas que empiezan en WhatsApp se cierran ahí mismo (2026). Por eso todos los anuncios y publicaciones de este plan llevan a WhatsApp.</li>
      <li><b>Comercio electrónico:</b> unos US$ 10.600 millones proyectados para 2026; fue 12,6 % del comercio minorista en 2025.</li>
      <li><b>Fechas Cyber 2026:</b> CyberDay (1 al 3 de junio) US$ 531 millones y 5,1 millones de transacciones; CyberMonday (5 al 7 de octubre) US$ 452 millones y 5,3 millones de transacciones, con ticket promedio de $83.000; Black Friday (27 al 30 de noviembre) US$ 501 millones.</li>
      <li><b>Fechas 2027:</b> la Cámara de Comercio de Santiago aún no las anuncia. Lo esperable es CyberDay a comienzos de junio, CyberMonday a comienzos de octubre y Black Friday a fines de noviembre. Las cadenas concentran ahí sus mayores descuentos.</li>
      <li><b>Cuotas:</b> según la CMF, 84 % de quienes compran en cuotas sin interés termina pagando intereses por otras razones (junio de 2025). Ofrecer cuotas ayuda a vender, pero conviene decir el precio total con claridad.</li></ul>
      <p><b>Qué hacer:</b> no intentar ganar el CyberDay a las cadenas. Sirve más una oferta propia una o dos semanas antes ("precio cerrado, sin esperar el Cyber") y responder WhatsApp rápido durante esos días, cuando la gente está comparando.</p>
      <p class="gris">Fuentes: ${F("https://datareportal.com/reports/digital-2027-chile", "DataReportal, Digital 2027 Chile")} · ${F("https://www.amddchile.com/accenture-revela-que-83-de-los-consumidores-chilenos-utiliza-whatsapp-como-parte-de-su-proceso-de-compra/", "Accenture")} · ${F("https://www.theclinic.cl/2026/11/13/whatsapp-gana-terreno-como-canal-de-ventas-en-el-comercio-electronico-segun-un-analisis-de-vambe/", "The Clinic")} · ${F("https://www.ccs.cl/2026/10/15/ccs-proyecta-ventas-online-alcanzaran-us-10-600-millones-este-ano/", "CCS, proyección")} · ${F("https://www.ccs.cl/2026/06/04/cyberday-2026-cerro-con-mas-de-5-millones-de-transacciones-y-us-531-millones-en-ventas/", "CCS, CyberDay")} · ${F("https://www.ccs.cl/2026/10/08/cybermonday-2026-cierra-con-record-historico-de-53-millones-de-transacciones/", "CCS, CyberMonday")} · ${F("https://www.cmfchile.cl/portal/prensa/625/w4-article-95105.html", "CMF")}. El dato de Black Friday viene de prensa. Sin dato: qué parte de las compras se paga en cuotas.</p>` },
    { t: "Tendencias 2026 que conviene conocer", html: `<div class="desliza"><table class="tabla">
      <tr><th>Tendencia</th><th>Qué pasa en Chile</th><th>Oportunidad para una óptica de barrio</th></tr>
      <tr><td><b>Control de miopía en niños</b></td><td>Cristales Stellest a $349.000 el par y Rodenstock MyCon de $349.000 a $530.000 (${F("https://www.lens.cl/products/2-cristales-graduados-transparentes-stellest-disenadas-para-controlar-la-progresion-de-la-miopia-en-ninos-y-adolescentes", "Lens.cl")}); MiyoSmart llegó en diciembre de 2025.</td><td>Alta: venta de valor, necesita explicación y seguimiento, justo lo que una cadena hace mal. Tema fuerte para contenido educativo a padres.</td></tr>
      <tr><td><b>Lentes inteligentes</b></td><td>Ray-Ban Meta se lanzó el 30 de junio de 2026 desde $450.000; se vende en Rotter &amp; Krauss, GMO, Place Vendôme y Lens.cl (${F("https://www.theclinic.cl/2026/06/30/ray-ban-oakley-chile-precios/", "The Clinic")}).</td><td>Baja por ahora: distribución en manos de las cadenas. Sí conviene saber responder si se les puede poner cristales con receta.</td></tr>
      <tr><td><b>Probador virtual</b></td><td>Lo ofrecen ${F("https://www.lens.cl/collections/probador-virtual", "Lens.cl")}, ${F("https://www.visiondirecta.cl/virtual-try-on", "Visión Directa")} (unos 8.000 marcos) y Ópticas Click.</td><td>No hace falta tecnología: una historia "pruébate 3 marcos y vota" o enviar fotos por WhatsApp cumple la misma función.</td></tr>
      <tr><td><b>Materiales reciclados</b></td><td>Karün fabrica acetato a partir de colillas de cigarro (${F("https://www.cooperativaciencia.cl/radiociencia/2026/07/14/karun-marca-chilena-sustentable-transforma-colillas-de-cigarro-en-anteojos/", "Cooperativa")}).</td><td>Media: tener una línea sustentable da una historia que contar.</td></tr>
      <tr><td><b>Segundo par y suscripciones</b></td><td>Schilling: segundo par con 50 % y 2x1 en sol; GMO: 40 % a 50 %; Rotter &amp; Krauss: bono de $33.000 a $66.000 y ${F("https://www.ryk.cl/suscripcion-lentes-de-contacto.html", "suscripción de lentes de contacto")} con examen anual gratis.</td><td>Alta: un segundo par a precio cerrado (sol con receta, repuesto, lentes para computador) sube la venta sin regalar margen en el primero.</td></tr></table></div>
      <p class="gris">Precios de diciembre de 2026. Sin dato: precio de MiyoSmart y suscripciones de lentes ópticos.</p>` },
    { t: "Qué reclaman los clientes", html: `<p>No existe un estudio ni un ranking del Sernac sobre ópticas; solo fiscalizaciones regionales (por ejemplo en ${F("https://www.rln.cl/regional/141112-sernac-fiscalizo-locales-de-venta-de-lentes-opticos-en-la-comuna-de-coyhaique/", "Coyhaique en 2025")}). Tampoco se encontró una encuesta que mida qué valoran más los clientes. Lo que sigue viene de reclamos públicos: es anecdótico, pero se repite.</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Reclamo más repetido</th><th>Compromiso que puede publicar {nombre}</th></tr>
      <tr><td>Atraso en la entrega (el más frecuente en GMO durante 2026)</td><td>Fecha de entrega por escrito y aviso por WhatsApp si algo cambia</td></tr>
      <tr><td>Cristales mal hechos o con defecto</td><td>Revisión con el cliente al entregar y cambio sin costo si hay error de la óptica</td></tr>
      <tr><td>Garantía o devolución rechazada</td><td>Garantía explicada antes de pagar, en una hoja simple</td></tr>
      <tr><td>Nadie responde</td><td>Respuesta el mismo día en horario de atención</td></tr></table></div>
      <p class="gris">Fuentes: reclamos.cl (${F("https://www.reclamos.cl/empresa/opticas_gmo", "GMO")}, ${F("https://www.reclamos.cl/empresa/econopticas", "Econópticas")}).</p>` },
    { t: "Dónde puede ganar una óptica de barrio", html: `<div class="desliza"><table class="tabla">
      <tr><th>Ellos</th><th>Tú</th><th>Cómo mostrarlo en Instagram</th></tr>
      <tr><td>Entregas que se atrasan</td><td><b>Plazo cumplido y aviso por WhatsApp</b></td><td>Historia "listos en 5 días": pedido entregado, con fecha</td></tr>
      <tr><td>Precio "desde" que después sube</td><td><b>Precio final cerrado antes de pagar</b></td><td>Carrusel "cuánto cuestan de verdad unos lentes": 3 ejemplos completos</td></tr>
      <tr><td>Atención apurada</td><td><b>La misma persona te atiende siempre</b></td><td>Reels con el equipo, nombre y cara</td></tr>
      <tr><td>Postventa lenta</td><td><b>Ajustes y reparaciones al tiro</b></td><td>Video de un arreglo hecho en el momento</td></tr>
      <tr><td>Clientes de todo Chile</td><td><b>Vecinos de {comuna}</b></td><td>Negocios vecinos, convenios con colegios y empresas cercanas</td></tr></table></div>
      <p><b>No compitas por precio.</b> Con marcos propios desde $9.900 y packs desde $29.900, las cadenas siempre pueden bajar más. Sí conviene tener <b>una oferta de entrada clara</b> (por ejemplo, marco + cristales con antirreflejo a precio cerrado) para que nadie descarte la óptica por creerla cara, y ofrecer cuotas sin interés, porque todas las cadenas lo hacen.</p>` },
    { t: "Resumen: 7 conclusiones", html: `<ol>
      <li><b>La demanda crece sola:</b> cerca de la mitad de los adultos usa lentes y la población envejece.</li>
      <li><b>Dos grupos concentran las ventas</b>, pero dos de cada tres locales son independientes: hay espacio para una óptica de barrio bien llevada.</li>
      <li><b>El precio de entrada está en $29.900 a $39.900</b> con cristales. No se gana ahí; se gana con precio final claro.</li>
      <li><b>Examen gratis o casi gratis es lo normal.</b> El plazo de entrega cumplido es el diferenciador más fácil de demostrar.</li>
      <li><b>Receta y boleta con detalle</b> permiten al cliente de Isapre recuperar hasta 1 UF por compra: hay que decirlo.</li>
      <li><b>En Instagram ganan las ópticas con un nicho</b> y con precios a la vista; todo debe terminar en WhatsApp.</li>
      <li><b>Dos apuestas de valor:</b> control de miopía infantil y segundo par a precio cerrado.</li></ol>` },
    { t: "Tu competencia directa: tarea de una tarde", html: `<p>Lo anterior es el panorama nacional. Lo que más pesa son las ópticas a menos de 1 km de tu local. Busca "óptica" en Google Maps desde tu dirección y anota, para las 5 más cercanas:</p>
      <div class="desliza"><table class="tabla">
      <tr><th>Óptica</th><th>Distancia</th><th>Nota y n.º de opiniones en Google</th><th>Seguidores en Instagram</th><th>Última publicación</th><th>Precio de entrada</th><th>Cuotas</th><th>Qué hacen bien</th><th>Qué hacen mal</th></tr>
      <tr><td>1.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>2.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>3.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>4.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
      <tr><td>5.</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table></div>
      <p>Lee sus opiniones de 1 y 2 estrellas: ahí está la lista de lo que tu óptica debe hacer mejor y contar en redes. Como referencia de tamaño en Instagram: Rotter &amp; Krauss tiene unos 71.000 seguidores, Schilling 42.000 y Place Vendôme 27.000 (diciembre de 2026). Una óptica de barrio con 1.000 seguidores reales del sector ya tiene una audiencia útil.</p>` }
  ]
};
