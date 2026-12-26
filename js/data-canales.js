/* Guías de los otros canales: ficha de Google, WhatsApp Business, TikTok y LinkedIn.
   Mismos campos {nombre}, {comuna}… que data.js. Revisado con las ayudas oficiales en diciembre de 2026. */

(() => {
  const C = t => `<div class="copia"><pre>${t}</pre><button class="btn chico" data-act="copiar-pre">Copiar</button></div>`;

  DATA.canalesOrden = [
    ["1", "Ficha de Google", "Semana 1, junto con Instagram", "Quien busca «óptica cerca» en Google o Maps ya quiere comprar. Es el canal que más visitas al local trae.", "15 min a la semana"],
    ["2", "WhatsApp Business", "Semana 1", "En Chile casi toda consulta de Instagram o Google termina en WhatsApp. Ahí se cierra la venta.", "Todos los días"],
    ["3", "TikTok", "Mes 2 o 3, cuando ya graban Reels", "Mismo video del Reel, otro público. Sirve para darse a conocer, no reemplaza a Instagram.", "30 min a la semana"],
    ["4", "LinkedIn", "Cuando quieran convenios con empresas", "No vende al público: sirve para ofrecer convenios a empresas, colegios y sindicatos de la zona.", "1 hora al mes"]
  ];

  DATA.canales = [
    /* ------------------------------------------------------------------ */
    {
      id: "google", nombre: "Ficha de Google", icono: "map-pinned", prioridad: "Imprescindible",
      resumen: "El Perfil de Negocio de Google es la ficha que aparece en la búsqueda y en Google Maps con la dirección, el horario, las fotos y las opiniones. Es gratis y, para un local a la calle, suele traer más clientes que cualquier red social.",
      fases: [
        { fase: "1. Crear o reclamar la ficha", pasos: [
          { t: "Usa una cuenta de Google de la óptica", d: `<p>Crea un Gmail del negocio (no el personal de un vendedor) y guarda la clave donde la guarda el dueño. Más adelante podrás agregar a otra persona como administrador sin compartir la clave.</p>` },
          { t: "Busca primero si la ficha ya existe", d: `<p>Escribe <b>{nombre} {comuna}</b> en Google Maps. A veces Google ya creó la ficha con datos públicos. Si aparece, entra a ella y usa la opción para reclamarla como propietario. Si no aparece, créala desde <b>google.com/business</b>.</p><p class="nota">Nunca crees una segunda ficha para el mismo local: Google puede suspender las dos.</p>` },
          { t: "Escribe el nombre tal como está en el letrero", d: `<p>Solo el nombre real: <b>{nombre}</b>. Google no permite agregarle lema, horario, teléfono, dirección web, palabras clave («óptica barata»), la comuna ni escribirlo todo en mayúsculas. Es la causa más común de suspensión.</p>` },
          { t: "Elige la categoría más precisa", d: `<p>La categoría principal debe completar la frase «este negocio <b>es</b> una…». Para ustedes: <b>Óptica</b>. Agrega una secundaria solo si de verdad aplica (por ejemplo, tienda de anteojos de sol). Google propone los nombres exactos al escribir; mientras menos categorías, mejor.</p>` },
          { t: "Dirección, teléfono y sitio web", d: `<p>Dirección real del local, con letrero permanente: <b>{direccion}</b>. Teléfono del local o el celular de la óptica. En «sitio web» pon la página de la óptica cuando exista; no uses ahí un enlace a Instagram o a otra red: para eso la ficha tiene un apartado de <b>perfiles de redes sociales</b>.</p>` }
        ] },
        { fase: "2. Verificar el negocio", pasos: [
          { t: "Google elige el método de verificación", d: `<p>No se puede escoger: según el caso ofrece teléfono o SMS, correo, <b>grabación de video</b>, videollamada en vivo o una carta con un código de 5 dígitos. A veces pide más de un método. La revisión puede tardar hasta 5 días hábiles.</p>` },
          { t: "Si toca video: qué mostrar", d: `<p>Graba de corrido, sin cortes, con el celular:</p><ul><li><b>Ubicación:</b> el letrero de la calle o el número, los locales vecinos y la fachada con el nombre.</li><li><b>Actividad:</b> las vitrinas con marcos, el mesón, los equipos.</li><li><b>Que eres quien administra:</b> abre la reja o la puerta con llave, muestra la caja o una zona solo para el personal. No muestres documentos con datos sensibles ni clientes.</li></ul>` },
          { t: "Si toca carta", d: `<p>La mayoría llega en unos 14 días y el código vence a los 30. No pidas un código nuevo mientras esperas: anula el anterior. Tampoco cambies el nombre, la dirección o la categoría hasta terminar la verificación.</p>` }
        ] },
        { fase: "3. Completar la ficha", pasos: [
          { t: "Horario normal y horarios especiales", d: `<p>Horario habitual: <b>{horario}</b>. Antes de cada feriado (Fiestas Patrias, Navidad, Año Nuevo, feriados irrenunciables) carga el <b>horario especial</b>. Un cliente que llega y encuentra cerrado deja una opinión de una estrella.</p>` },
          { t: "Descripción del negocio", d: `<p>Cuenta qué ofrecen y qué los distingue. Google no permite enlaces en la descripción ni centrarla en ofertas y precios.</p>${C(`{nombre} es una óptica de {comuna}. Tenemos anteojos ópticos, de sol y de lectura para adultos y niños, con asesoría para elegir el marco según tu rostro y tu receta. Hacemos ajustes y mantención de tus anteojos y te avisamos cuando están listos. Te esperamos en {direccion}.`)}` },
          { t: "Fotos reales del local", d: `<p>Sube al menos: 3 de la fachada (de día, desde ambos lados de la calle), 3 del interior, 5 de marcos y 2 del equipo. Usa las pautas de la sección <a href="#fotos">Fotos</a>. Agrega 2 o 3 fotos nuevas cada mes: las fichas con fotos recientes reciben más llamadas.</p>` },
          { t: "Servicios y productos", d: `<p>Carga los servicios (anteojos ópticos, de sol, lentes de contacto si los venden, ajuste y reparación, despacho) y algunos productos con foto. No hace falta todo el catálogo: 10 a 15 modelos representativos.</p>` },
          { t: "Novedades", d: `<p>La ficha permite publicar novedades con foto. Reutiliza un post de Instagram cada una o dos semanas (llegada de una colección, horario de feriado, una promoción con fecha de término).</p>` }
        ] },
        { fase: "4. Opiniones", pasos: [
          { t: "Saca el enlace y el código QR", d: `<p>En un computador: abre tu perfil de negocio en Google, entra a <b>Leer opiniones</b> y toca el ícono de compartir <b>Obtener más opiniones</b>. Con <b>Copiar</b> te llevas el enlace; con clic derecho sobre el código y <b>Guardar imagen como…</b>, el QR. El QR solo se genera desde un computador.</p><p>Imprime el QR en un cartel pequeño para el mesón y en una tarjeta que va dentro del estuche.</p>` },
          { t: "Pídela al entregar los anteojos", d: `<p>El mejor momento es cuando el cliente se prueba sus anteojos nuevos y está contento. Pídelo en persona y mándale el enlace por WhatsApp ese mismo día.</p>${C(`¡Hola! Gracias por elegir {nombre}. Si quedaste conforme con tus anteojos, ¿nos ayudas con una opinión en Google? Toma un minuto y nos sirve mucho: [pega aquí tu enlace]`)}` },
          { t: "Nunca a cambio de algo", d: `<p>Google prohíbe ofrecer descuentos, regalos o servicios a cambio de una opinión, o para que alguien cambie o borre una negativa. Tampoco se permiten opiniones del propio equipo o de familiares que no son clientes. Las opiniones falsas se eliminan y la ficha puede quedar restringida.</p>` },
          { t: "Responde todas, también las malas", d: `<p>Dentro de dos días hábiles. Nunca menciones la receta, el diagnóstico ni lo que compró la persona: son datos de salud.</p><p><b>Positiva:</b></p>${C(`¡Muchas gracias por tu opinión! Nos alegra que hayas quedado conforme. Te esperamos cuando necesites un ajuste o una mantención. Equipo {nombre}`)}<p><b>Negativa:</b></p>${C(`Lamentamos que tu experiencia no haya sido la que esperabas. Queremos revisarlo contigo y buscar una solución: escríbenos al WhatsApp {whatsapp} o pasa por el local y pregunta por la persona encargada. Equipo {nombre}`)}` }
        ] },
        { fase: "5. Mantención mensual", pasos: [
          { t: "Revisión de 15 minutos", d: `<ul><li>¿El horario y el teléfono siguen correctos? Los usuarios pueden sugerir cambios y Google a veces los aplica.</li><li>¿Quedó alguna opinión sin responder?</li><li>Sube 2 o 3 fotos nuevas.</li><li>Mira el rendimiento: llamadas, solicitudes de «cómo llegar» y con qué búsquedas los encontraron. Anótalo en <a href="#metricas">Métricas</a>.</li></ul>` }
        ] }
      ],
      fuentes: [["Verificar el negocio", "https://support.google.com/business/answer/7107242?hl=es-419"], ["Pautas para representar tu negocio", "https://support.google.com/business/answer/3038177?hl=es-419"], ["Obtener opiniones", "https://support.google.com/business/answer/3474122?hl=es-419"], ["Enlace y código QR de opiniones", "https://support.google.com/business/answer/16816815?hl=es-419"]]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "whatsapp", nombre: "WhatsApp Business", icono: "message-circle", prioridad: "Imprescindible",
      resumen: "La aplicación gratuita de WhatsApp para negocios: perfil con dirección y horario, catálogo, mensajes automáticos y respuestas rápidas. Es donde terminan las consultas que nacen en Instagram y en Google.",
      fases: [
        { fase: "1. Instalar con el número correcto", pasos: [
          { t: "Decide qué número usar", d: `<p>Un mismo número no puede estar a la vez en WhatsApp normal y en WhatsApp Business. Lo ideal es un número <b>de la óptica</b> (un chip prepago basta), no el personal del dueño ni el de un vendedor: si esa persona se va, se lleva a los clientes.</p><p>Si hoy atienden con un WhatsApp normal y quieren conservar ese número, haz un respaldo de los chats antes de pasarlo a Business.</p>` },
          { t: "Descarga WhatsApp Business y verifica el número", d: `<p>Es gratis en Android y iPhone (ícono con una «B»). Al abrirla pide el número y envía un código de verificación.</p>` },
          { t: "Nombre de la empresa", d: `<p>Escribe <b>{nombre}</b>, igual que en Instagram y en la ficha de Google. Elige la categoría del negocio que más se acerque a una óptica o tienda.</p>` }
        ] },
        { fase: "2. Completar el perfil", pasos: [
          { t: "Foto, descripción y datos", d: `<p>En <b>Herramientas &gt; Perfil de empresa</b>: el logo como foto, la dirección ({direccion}), el horario ({horario}), el correo y el enlace a Instagram (instagram.com/{usuario}) o al sitio web.</p>${C(`Óptica en {comuna}. Anteojos ópticos, de sol y de lectura. Cotiza con tu receta por este chat. Atención: {horario}.`)}<p class="nota">Carga bien el horario: el mensaje de ausencia «fuera del horario comercial» se guía por él.</p>` }
        ] },
        { fase: "3. Automatizar lo repetitivo", pasos: [
          { t: "Mensaje de bienvenida", d: `<p><b>Herramientas &gt; Mensaje de bienvenida</b>. Se envía solo cuando alguien escribe por primera vez o después de 14 días sin conversar.</p>${C(`¡Hola! Gracias por escribir a {nombre}. Cuéntanos qué necesitas: si tienes receta, envíanos una foto y te cotizamos. Atendemos {horario} en {direccion}.`)}` },
          { t: "Mensaje de ausencia", d: `<p><b>Herramientas &gt; Mensaje de ausencia</b>, con la opción <b>Fuera del horario comercial</b>.</p>${C(`¡Hola! En este momento el local está cerrado. Nuestro horario es {horario}. Déjanos tu consulta y te respondemos apenas abramos.`)}` },
          { t: "Respuestas rápidas", d: `<p><b>Herramientas &gt; Respuestas rápidas</b>. Se guardan hasta 50; en el chat se llaman escribiendo «/». Crea estas con los textos de la sección <a href="#gestion">Gestión</a>:</p><table class="tabla"><tr><th>Atajo</th><th>Para responder</th></tr><tr><td>/precio</td><td>Desde cuánto parten los anteojos y qué incluye</td></tr><tr><td>/receta</td><td>Cómo cotizar con la foto de la receta</td></tr><tr><td>/cuotas</td><td>Medios de pago y cuotas</td></tr><tr><td>/ubicacion</td><td>Dirección, cómo llegar y horario</td></tr><tr><td>/plazo</td><td>Cuántos días demora el trabajo</td></tr><tr><td>/listo</td><td>Aviso de que los anteojos están para retiro</td></tr></table>` },
          { t: "Etiquetas o listas para ordenar los chats", d: `<p>Marca cada conversación según en qué etapa está, para que nada se pierda: <b>Cotización enviada</b>, <b>Esperando receta</b>, <b>En taller</b>, <b>Listo para retiro</b>, <b>Entregado</b>. Una vez al día, revisa «Cotización enviada» y escribe a quien no respondió.</p>` },
          { t: "Catálogo", d: `<p><b>Herramientas &gt; Catálogo</b>. Cada artículo lleva nombre, fotos, descripción, precio y un código o enlace; el cliente lo ve desde el perfil. Empieza con 10 a 20 marcos y actualízalo una vez al mes.</p><p class="nota">Meta revisa cada artículo según sus políticas de comercio y puede rechazar productos de salud, como los lentes de contacto. Si pasa, déjalos fuera del catálogo y ofrécelos por chat.</p>` }
        ] },
        { fase: "4. Conectar con los otros canales", pasos: [
          { t: "Enlace directo al chat", d: `<p>El enlace tiene la forma <b>wa.me/569XXXXXXXX</b> (el número con 56 adelante, sin espacios ni signos). La app también entrega un enlace corto y un código QR en <b>Herramientas</b>. Ponlo en:</p><ul><li>el botón de WhatsApp y el enlace de la bio de Instagram;</li><li>el sitio web (botón flotante de la <a href="maqueta/">maqueta</a>);</li><li>un cartel con el QR en la vitrina, para quien pasa con el local cerrado.</li></ul>` },
          { t: "Atender desde el computador", d: `<p>Con <b>Dispositivos vinculados</b> se abre el mismo WhatsApp en el computador del mesón (web.whatsapp.com). Escribir cotizaciones con teclado es mucho más rápido.</p>` }
        ] },
        { fase: "5. Buenas prácticas", pasos: [
          { t: "Mensajes útiles para copiar", d: `<p><b>Anteojos listos:</b></p>${C(`¡Hola! Te escribimos de {nombre}: tus anteojos ya están listos para retiro. Te esperamos en {direccion}, {horario}. Trae tu comprobante.`)}<p><b>Seguimiento de una cotización (una sola vez, a los 2 o 3 días):</b></p>${C(`¡Hola! Te escribimos de {nombre} por la cotización que te enviamos. ¿Te quedó alguna duda? Si quieres, te reservamos el marco por unos días.`)}` },
          { t: "Lo que no hay que hacer", d: `<ul><li><b>No escribas a quien no te escribió primero</b> ni mandes promociones masivas: si varias personas te reportan, WhatsApp puede bloquear el número.</li><li>Las difusiones, solo a clientes que aceptaron recibirlas, y con poca frecuencia (una al mes como máximo).</li><li>La receta es un dato de salud: no la reenvíes ni la publiques, y bórrala del celular personal de quien atiende.</li><li>Nada de diagnósticos por chat: para eso, el oftalmólogo o el tecnólogo médico.</li></ul>` },
          { t: "Ojo con las funciones automáticas de Meta", d: `<p>Si activas el asistente con inteligencia artificial de Meta o los «eventos automáticos», los mensajes de bienvenida y de ausencia pueden dejar de enviarse. Si un día dejan de funcionar, revisa ahí primero.</p>` }
        ] }
      ],
      fuentes: [["Funciones para empresas", "https://faq.whatsapp.com/825930685527017?locale=es_LA"], ["Mensaje de bienvenida", "https://faq.whatsapp.com/501866148528310/?locale=es_LA"], ["Mensaje de ausencia", "https://faq.whatsapp.com/2565868990219715/?locale=es_LA"], ["Respuestas rápidas", "https://faq.whatsapp.com/es/android/26000101/"], ["Catálogo", "https://faq.whatsapp.com/405903568419894/?locale=es_LA"]]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "tiktok", nombre: "TikTok", icono: "video", prioridad: "Opcional",
      resumen: "Sirve para que más gente conozca la óptica con los mismos videos que ya graban para Reels. Vale la pena solo cuando Instagram ya camina: una cuenta abandonada da peor imagen que no tener cuenta.",
      fases: [
        { fase: "1. Crear la cuenta de empresa", pasos: [
          { t: "Regístrate con el correo de la óptica", d: `<p>Usa el mismo correo del negocio y el mismo nombre de usuario que en Instagram (<b>@{usuario}</b>) si está libre. Así los clientes te encuentran igual en todas partes.</p>` },
          { t: "Cambia a cuenta de empresa", d: `<p>En la app: <b>Perfil &gt; menú ☰ &gt; Ajustes y privacidad &gt; Cuenta &gt; Cambiar a cuenta de empresa</b>, y elige la categoría más cercana (salud, belleza o comercio). No requiere aprobación.</p><p class="nota">TikTok está sumando una <b>verificación de empresa</b> con documentos del negocio (revisión de hasta 5 días hábiles). Aún no aparece en todos los países: si la app te la pide, ten a mano el RUT de la empresa y un documento que acredite el inicio de actividades.</p>` },
          { t: "Completa el perfil", d: `<p>Logo como foto, nombre <b>{nombre}</b> y una biografía de hasta 80 caracteres:</p>${C(`Óptica en {comuna} 👓 Ópticos y de sol. Cotiza por WhatsApp`)}<p>El <b>enlace web</b> en el perfil no siempre está disponible al comienzo: según TikTok puede requerir 1.000 seguidores o tener la empresa registrada. Mientras tanto, pon la comuna en la biografía y di el WhatsApp en los videos.</p>` }
        ] },
        { fase: "2. Qué publicar", pasos: [
          { t: "Solo música de la biblioteca comercial", d: `<p>Una cuenta de empresa no puede usar las canciones de moda: solo las de la <b>biblioteca de música comercial</b>, que TikTok ofrece con licencia para negocios. Usar otra música puede hacer que silencien o bajen el video. La alternativa más segura es tu propia voz.</p>` },
          { t: "Diez ideas que funcionan para una óptica", d: `<ol><li>«Qué marco le queda a tu tipo de rostro», probando tres en una persona del equipo.</li><li>Antes y después: anteojos antiguos frente a los nuevos (con permiso del cliente).</li><li>Cómo se arma un anteojo: del cristal sin cortar al marco terminado.</li><li>Tres errores al limpiar los anteojos.</li><li>«Llegaron»: abrir una caja con la colección nueva.</li><li>Polarizado frente a no polarizado, mostrado con una pantalla o el reflejo del agua.</li><li>Qué significa cada número de tu receta, sin dar diagnósticos.</li><li>Un día en la óptica, en 20 segundos.</li><li>Respuesta en video a una pregunta de los comentarios.</li><li>El ajuste gratis: cómo se endereza un marco torcido.</li></ol>` },
          { t: "Formato", d: `<p>Vertical (9:16), entre 15 y 40 segundos, con lo más llamativo en los dos primeros segundos y subtítulos, porque mucha gente lo ve sin sonido. Las pautas de grabación están en <a href="#fotos">Fotos</a> y las de guion en <a href="#crear">Crear posts</a>.</p>` },
          { t: "Un video, dos redes", d: `<p>Graba con la cámara del celular, edita fuera de las apps y sube el <b>archivo original</b> a Instagram y a TikTok. No descargues el Reel para subirlo a TikTok (ni al revés): queda con el logo de la otra red y se muestra menos.</p>` }
        ] },
        { fase: "3. Rutina y medición", pasos: [
          { t: "Dos videos a la semana", d: `<p>Los mismos del calendario de Reels. Responde los comentarios el mismo día: una pregunta repetida es la idea del próximo video.</p>` },
          { t: "Mide mensajes, no reproducciones", d: `<p>TikTok muestra los videos a gente de todo Chile y de otros países. Un video con muchas reproducciones lejos de {comuna} no trae clientes. En las estadísticas mira de dónde es el público y, sobre todo, cuántas personas llegan al WhatsApp diciendo «los vi en TikTok». Pregúntalo siempre.</p>` },
          { t: "Mismas reglas que en Instagram", d: `<p>Sin promesas de salud ni diagnósticos, con autorización de las personas que aparecen (el texto está en <a href="#fotos">Fotos</a>) y con las condiciones de cada promoción claras. La publicidad pagada en TikTok déjala para más adelante: primero Meta, donde ya tienen el público local.</p>` }
        ] }
      ],
      fuentes: [["Cambiar a cuenta de empresa", "https://support.tiktok.com/es/using-tiktok/growing-your-audience/switching-to-a-creator-or-business-account"], ["Cuenta de empresa y verificación", "https://ads.tiktok.com/help/article/switch-to-tiktok-business-account?lang=es"]]
    },

    /* ------------------------------------------------------------------ */
    {
      id: "linkedin", nombre: "LinkedIn", icono: "briefcase", prioridad: "Para convenios",
      resumen: "En LinkedIn no se venden anteojos al público. Sirve para una sola cosa, que puede ser muy rentable: conseguir convenios con empresas, colegios, sindicatos y municipios de la zona, que traen muchos clientes de una vez.",
      fases: [
        { fase: "1. Crear la página de empresa", pasos: [
          { t: "Parte de un perfil personal", d: `<p>LinkedIn exige una cuenta personal para crear una página, y hay que confirmar que tienes derecho a representar a la empresa. Lo natural es el perfil del dueño o de quien lleva los convenios, con foto y cargo actualizados.</p>` },
          { t: "Crea la página desde un computador", d: `<p>En el menú <b>Para empresas</b> (arriba a la derecha) elige <b>Crear una página de empresa</b>, tipo <b>Empresa</b>, completa los datos, marca la casilla de confirmación y toca <b>Crear página</b>. También se puede desde la app de iPhone; desde Android no.</p>` },
          { t: "Datos de la página", d: `<p>Nombre <b>{nombre}</b>, dirección pública de LinkedIn (igual al usuario de Instagram si está libre), sitio web, sector (comercio minorista), tamaño y tipo de empresa. El lema es opcional:</p>${C(`Óptica en {comuna}. Convenios de salud visual para empresas y sus equipos.`)}` },
          { t: "Logo, portada y descripción", d: `<p>Logo cuadrado y una portada horizontal muy ancha (como referencia, 300 × 300 y 1128 × 191 píxeles; LinkedIn indica la medida al subirla). En la descripción:</p>${C(`{nombre} es una óptica de {comuna}. Atendemos a personas y familias en nuestro local de {direccion} y ofrecemos convenios para empresas, colegios y organizaciones de la zona: precios preferentes para sus equipos, atención coordinada y jornadas de salud visual en sus instalaciones. Escríbenos para conocer el convenio.`)}` },
          { t: "Suma un segundo administrador", d: `<p>Si solo una persona administra la página y pierde su cuenta, la página queda sin dueño. Agrega a otra persona de confianza.</p>` }
        ] },
        { fase: "2. Preparar la oferta de convenio", pasos: [
          { t: "Define el convenio antes de salir a ofrecerlo", d: `<p>Una hoja simple con: a quién aplica (trabajadores y cargas), el beneficio (porcentaje o precio preferente), las condiciones, la vigencia, cómo se acredita (credencial o listado) y un contacto. Consulta con tu contador cómo documentarlo.</p><p>Lo que más valoran las áreas de personas: que no les dé trabajo, y una <b>jornada de salud visual en la empresa</b> (ajuste y limpieza de anteojos, orientación, exhibición de marcos).</p>` },
          { t: "A quién buscar", d: `<p>En el buscador de LinkedIn, filtra por ubicación ({comuna}, {ciudad}) y por cargo: <b>recursos humanos</b>, <b>bienestar</b>, <b>personas</b>, <b>prevención de riesgos</b>, y en colegios, dirección o administración. Empieza por las empresas que están a pocas cuadras del local.</p>` },
          { t: "Mensaje de primer contacto", d: `<p>Corto, sin adjuntos y con una sola pregunta. Envía pocos por semana y personalizados: los envíos en serie se reportan como spam.</p>${C(`Hola, [nombre]. Soy [tu nombre], de {nombre}, la óptica de {direccion}. Estamos armando convenios con empresas de {comuna}: precios preferentes en anteojos para sus equipos y una jornada de salud visual en sus oficinas, sin costo para la empresa. ¿Te puedo enviar la propuesta en una página?`)}` }
        ] },
        { fase: "3. Publicar poco y bien", pasos: [
          { t: "Dos a cuatro publicaciones al mes", d: `<ul><li>Fotos de una jornada de salud visual en una empresa (con su permiso).</li><li>Un convenio nuevo, agradeciendo a la organización.</li><li>Consejos de salud visual en el trabajo: pantallas, iluminación, pausas, anteojos de seguridad con graduación.</li><li>El equipo y los hitos de la óptica: aniversario, capacitaciones, local nuevo.</li></ul><p>El tono es más sobrio que en Instagram: sin ofertas ni emojis en exceso.</p>` },
          { t: "Pide al equipo que la siga y comparta", d: `<p>La página puede invitar a los contactos del administrador a seguirla. Que el dueño comparta cada publicación desde su perfil personal: en LinkedIn las personas llegan a más gente que las páginas.</p>` }
        ] }
      ],
      fuentes: [["Crear una página de LinkedIn", "https://www.linkedin.com/help/linkedin/answer/a543852?lang=es"]]
    }
  ];
})();
