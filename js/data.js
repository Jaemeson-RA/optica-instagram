/* Contenido del sitio. Las llaves {nombre}, {comuna}, {ciudad}, {direccion}, {horario},
   {whatsapp}, {usuario} y {tag} se reemplazan con los datos de Ajustes. */
const DATA = {};

DATA.pilares = {
  educa:     { nombre: "Salud visual",        color: "#0f766e", meta: "30 %" },
  producto:  { nombre: "Marcos y lentes",     color: "#b45309", meta: "30 %" },
  confianza: { nombre: "Equipo y clientes",   color: "#7c3aed", meta: "20 %" },
  local:     { nombre: "Barrio y comunidad",  color: "#2563eb", meta: "10 %" },
  promo:     { nombre: "Ofertas y convenios", color: "#be123c", meta: "10 %" }
};

DATA.estados = ["Idea", "En diseño", "Programado", "Publicado"];
DATA.formatos = ["Reel", "Carrusel", "Foto", "Historia"];

/* ---------- GUÍA: crear la cuenta ---------- */
DATA.guia = [
  { fase: "1. Antes de empezar", pasos: [
    { t: "Reúne lo básico", d: `<ul>
      <li>Un <b>correo de la óptica</b> (no el personal de un empleado) y un celular que quede en la tienda.</li>
      <li>El número de <b>WhatsApp Business</b> del local.</li>
      <li>Logo en cuadrado (mínimo 320 × 320 px, fondo liso, que se lea en chico).</li>
      <li>Dirección exacta, horario y medios de pago.</li></ul>` },
    { t: "Elige el nombre de usuario", d: `<p>Corto, fácil de dictar y sin números raros. Ideas: <code>@{usuario}</code>, <code>@optica.{tag}</code>.</p>
      <p>Usa el mismo nombre en Instagram, Facebook, TikTok y Google para que te encuentren igual en todas partes.</p>` },
    { t: "Define a quién le hablas", d: `<p>Anota 2 o 3 clientes tipo. Por ejemplo: adultos de 40+ que empiezan con presbicia, papás con niños en edad escolar, jóvenes que buscan marcos con estilo. Todo el contenido se piensa para ellos.</p>` }
  ]},
  { fase: "2. Crear la cuenta profesional", pasos: [
    { t: "Crea la cuenta en la app", d: `<p>Descarga Instagram → <b>Crear cuenta nueva</b> → regístrate con el correo de la óptica → confirma el código → escribe el nombre de usuario.</p>` },
    { t: "Cámbiala a cuenta de empresa", d: `<p>Perfil → menú ☰ → <b>Configuración y actividad</b> → <b>Tipo de cuenta y herramientas</b> → <b>Cambiar a cuenta profesional</b> → elige <b>Empresa</b>.</p>
      <p>Categoría: busca <b>Óptica</b> (u "Optometrista") y deja activada la opción de mostrarla en el perfil.</p>
      <p>Es gratis y te da estadísticas, botones de contacto y la posibilidad de hacer publicidad.</p>` },
    { t: "Conecta una página de Facebook y Meta Business Suite", d: `<p>Crea (o usa) la página de Facebook de la óptica y vincúlala desde <b>Centro de cuentas</b>. Luego entra a <code>business.facebook.com</code> y agrega ambas cuentas a un mismo portafolio comercial.</p>
      <p>Con esto puedes <b>programar publicaciones</b>, responder mensajes de Instagram y Facebook en una sola bandeja y dar acceso a otras personas sin compartir la clave.</p>` },
    { t: "Asegura la cuenta", d: `<ul>
      <li>Activa la <b>autenticación en dos pasos</b> (Centro de cuentas → Contraseña y seguridad) con una app de autenticación.</li>
      <li>Guarda los códigos de respaldo en un lugar seguro del local.</li>
      <li>Que el dueño sea administrador del portafolio comercial. Los empleados o la agencia entran con <b>su propio acceso</b>, nunca con la clave.</li>
      <li>Ojo con los mensajes de "tu cuenta será eliminada" o "verificación azul gratis": son estafas. Instagram nunca pide la clave por mensaje directo.</li></ul>` }
  ]},
  { fase: "3. Dejar el perfil listo", pasos: [
    { t: "Foto y nombre del perfil", d: `<p><b>Foto:</b> el logo, centrado, que se entienda en un círculo chico.</p>
      <p><b>Nombre</b> (el campo en negrita, distinto del usuario): incluye lo que la gente busca. Ejemplo: <code>{nombre} | Lentes en {comuna}</code>. Ese campo cuenta para el buscador de Instagram.</p>` },
    { t: "Escribe la biografía", d: `<p>Máximo 150 caracteres: qué ofreces, dónde estás, qué hacer ahora.</p>
      <pre>👓 Lentes ópticos, de sol y de contacto
📍 {direccion}, {comuna}
🕐 {horario}
💬 Agenda tu hora por WhatsApp 👇</pre>` },
    { t: "Enlace y botones de contacto", d: `<ul>
      <li><b>Enlace:</b> el link directo a WhatsApp (<code>wa.me/569XXXXXXXX</code>). Puedes agregar hasta 5 enlaces: WhatsApp, cómo llegar (Google Maps), sitio web.</li>
      <li><b>Editar perfil → Opciones de contacto:</b> correo, teléfono y dirección del local.</li>
      <li><b>Botón de acción:</b> "WhatsApp" o "Reservar".</li></ul>` },
    { t: "Conecta WhatsApp Business", d: `<p>En WhatsApp Business completa el perfil (dirección, horario, catálogo corto) y crea un <b>mensaje de bienvenida</b>, un <b>mensaje de ausencia</b> y <b>respuestas rápidas</b> (precios, horario, convenios). Los textos están en la pestaña <i>Gestión</i>.</p>` },
    { t: "Prepara las historias destacadas", d: `<p>Son la vitrina fija del perfil. Crea 5 a 7 con portadas del mismo estilo:</p>
      <ul><li><b>Marcos</b> · <b>Sol</b> · <b>Niños</b></li><li><b>Precios</b> y medios de pago</li><li><b>Convenios</b> (Isapres, cajas de compensación, empresas)</li><li><b>Cómo llegar</b> (video desde la calle o el metro)</li><li><b>Opiniones</b> de clientes</li></ul>` }
  ]},
  { fase: "4. Lanzamiento", pasos: [
    { t: "Publica 9 posts antes de invitar gente", d: `<p>Nadie sigue un perfil vacío. Sube primero una grilla de 9 publicaciones: quiénes somos, el local por fuera, el equipo, 3 de marcos, 2 de consejos de salud visual y cómo llegar. Están marcadas en el <i>Calendario</i> (semanas 1 a 3).</p>` },
    { t: "Consigue los primeros 200 seguidores", d: `<ul>
      <li>Invita a tus contactos y a los seguidores de la página de Facebook.</li>
      <li>Pon un <b>código QR</b> del perfil en el mesón, la vitrina y las bolsas.</li>
      <li>Ofrece al entregar los lentes: "¿Te tomo una foto con tus lentes nuevos para nuestro Instagram?" (siempre con permiso).</li>
      <li>Sigue y comenta a negocios vecinos de {comuna}: cafés, peluquerías, centros médicos.</li>
      <li>No compres seguidores: bajan el alcance y no compran lentes.</li></ul>` },
    { t: "Alinea tu ficha de Google", d: `<p>La mayoría busca "óptica cerca de mí" en Google Maps. Reclama tu <b>Perfil de Negocio de Google</b>, con el mismo nombre, dirección, teléfono y horario que en Instagram, y agrega el link a tu Instagram.</p>` },
    { t: "Revisa las reglas del rubro", d: `<p>Lee la sección <i>Reglas en Chile</i> de la pestaña <i>Gestión</i> antes de la primera promoción: precios, recetas, fotos de clientes y datos personales.</p>` }
  ]}
];

/* ---------- CREAR POSTS: pautas ---------- */
DATA.crear = [
  { t: "Formatos y medidas", html: `<table class="tabla">
    <tr><th>Formato</th><th>Medida</th><th>Para qué sirve</th></tr>
    <tr><td>Reel</td><td>1080 × 1920 px (9:16), 15 a 40 s</td><td>Llegar a gente nueva del sector</td></tr>
    <tr><td>Carrusel</td><td>1080 × 1350 px (4:5), 5 a 8 láminas</td><td>Enseñar y que guarden el post</td></tr>
    <tr><td>Foto</td><td>1080 × 1350 px (4:5)</td><td>Producto, equipo, clientes</td></tr>
    <tr><td>Historia</td><td>1080 × 1920 px (9:16)</td><td>El día a día y vender a quienes ya te siguen</td></tr></table>
    <p>La grilla del perfil recorta las miniaturas en vertical (3:4): deja el título y las caras <b>al centro</b>. En Reels e historias no pongas texto en los 250 px de arriba ni en los 350 px de abajo, porque los tapan los botones.</p>` },
  { t: "Cómo fotografiar lentes", html: `<ul>
    <li><b>Luz natural</b> junto a una ventana, sin flash. El flash crea reflejos en los cristales.</li>
    <li>Gira el lente unos 30° respecto de la luz hasta que desaparezca el reflejo. Limpia siempre los cristales con paño antes.</li>
    <li>Fondo simple y siempre parecido: una madera clara, una cartulina de color de la marca, el mesón.</li>
    <li>Tres tomas por marco: de frente, tres cuartos y <b>puesto en una persona</b>. La foto con persona vende más que el producto solo.</li>
    <li>Limpia el lente de la cámara del celular. Parece obvio, cambia todo.</li>
    <li>Evita fotos de catálogo del proveedor: todas las ópticas usan las mismas.</li></ul>` },
  { t: "La receta de un buen Reel", html: `<ol>
    <li><b>Gancho (0 a 2 s):</b> una frase en pantalla que diga el beneficio o la duda. "3 señales de que tu hijo necesita lentes".</li>
    <li><b>Desarrollo (3 a 25 s):</b> una sola idea, planos cortos de 2 a 3 s, una persona del equipo hablando a cámara.</li>
    <li><b>Cierre:</b> qué hacer ahora. "Agenda tu hora por WhatsApp, link en el perfil".</li></ol>
    <ul><li>Graba en vertical, con el celular a la altura de los ojos y de frente a la ventana.</li>
    <li>Agrega <b>subtítulos</b>: la mayoría mira sin sonido.</li>
    <li>Usa audios de la biblioteca de Instagram disponibles para cuentas de empresa.</li>
    <li>Elige una portada con título legible, porque es lo que se ve en la grilla.</li></ul>` },
  { t: "La receta de un carrusel", html: `<ol>
    <li><b>Lámina 1:</b> título grande que prometa algo concreto ("Qué marco le queda a tu cara").</li>
    <li><b>Láminas 2 a 6:</b> una idea por lámina, máximo 25 palabras, letra grande.</li>
    <li><b>Última lámina:</b> resumen + llamado a la acción ("Guárdalo y ven a probártelos").</li></ol>
    <p>Usa una misma plantilla (en Canva, por ejemplo) con los colores y las 2 tipografías de la óptica. Así se reconoce el post sin ver el nombre.</p>` },
  { t: "Cómo escribir el texto", html: `<ul>
    <li><b>Primera línea:</b> es lo único que se ve antes del "... más". Pon ahí el beneficio o la pregunta.</li>
    <li><b>Cuerpo:</b> 2 a 4 frases cortas, de tú, como le hablarías a un cliente en el mesón.</li>
    <li><b>Un solo llamado a la acción:</b> escribir por WhatsApp, guardar, etiquetar o pasar al local. No los cuatro.</li>
    <li><b>Palabras de búsqueda</b> dentro del texto: "óptica en {comuna}", "lentes ópticos", "lentes de sol". Instagram funciona como buscador.</li>
    <li><b>3 a 5 hashtags</b> precisos al final. Más no ayuda.</li>
    <li>Agrega la <b>ubicación</b> del local en cada publicación.</li>
    <li>Completa el <b>texto alternativo</b> (Configuración avanzada) describiendo la imagen: ayuda a personas con baja visión, que también son tus clientes.</li></ul>` },
  { t: "Identidad visual", html: `<ul>
    <li>2 o 3 colores fijos y 2 tipografías. Nada más.</li>
    <li>Alto contraste y letra grande: muchos de tus clientes ven mal de cerca, justamente.</li>
    <li>Caras reales del equipo y de clientes antes que imágenes de banco.</li>
    <li>El logo chico en una esquina, no en el centro.</li></ul>` },
  { t: "Ritmo y horarios", html: `<ul>
    <li><b>3 publicaciones por semana</b> (martes, jueves y sábado) y <b>historias casi todos los días</b>. Vale más la constancia que la cantidad.</li>
    <li>Para partir, prueba entre <b>12:30 y 14:00</b> y entre <b>19:30 y 21:30</b>. Al mes, revisa en Estadísticas → Seguidores cuándo está conectada tu audiencia y ajusta.</li>
    <li>Programa la semana completa de una vez desde Meta Business Suite. Una hora los lunes basta.</li>
    <li>Responde los comentarios durante la primera hora después de publicar.</li></ul>` },
  { t: "Lo que no hay que hacer", html: `<ul>
    <li>Publicar solo ofertas. Regla simple: de cada 10 posts, máximo 1 o 2 son promoción.</li>
    <li>Prometer resultados de salud ("elimina el cansancio visual", "cura la miopía").</li>
    <li>Diagnosticar por mensaje directo. Siempre se invita a un examen.</li>
    <li>Subir fotos de clientes o de sus recetas sin permiso.</li>
    <li>Copiar fotos o videos de otras cuentas o de marcas sin autorización.</li>
    <li>Dejar mensajes sin responder más de un día hábil.</li></ul>` }
];

DATA.checklistPost = [
  "La primera línea se entiende sola",
  "Hay un solo llamado a la acción",
  "Precio en pesos con IVA incluido y vigencia, si es promoción",
  "Sin promesas de salud ni diagnósticos",
  "Permiso de las personas que aparecen",
  "Subtítulos puestos (Reel) y portada elegida",
  "Ubicación del local agregada",
  "3 a 5 hashtags y texto alternativo",
  "Ortografía revisada por otra persona"
];

/* ---------- CALENDARIO: plan de 12 semanas ----------
   s = semana (1 a 12) · d = día (0 lunes … 6 domingo) · f = formato · p = pilar */
DATA.posts = [
  // Semana 1 · Lanzamiento
  { s:1, d:1, f:"Reel", p:"confianza", t:"Hola, somos {nombre}", i:"Recorrido de 20 s: fachada, mesón, vitrina de marcos y el equipo saludando.", c:"Hola, {comuna} 👋 Somos {nombre}.\n\nLentes ópticos, de sol y de contacto, con atención de verdad: sin apuro y explicándote todo.\n\n📍 {direccion}\n💬 Escríbenos por WhatsApp, link en el perfil.", h:"local" },
  { s:1, d:3, f:"Carrusel", p:"confianza", t:"El equipo que te atiende", i:"Una lámina por persona: foto, nombre, qué hace y un dato simpático.", c:"Ellos son quienes te van a recibir 👓\n\nDesliza para conocer al equipo. Cuando pases por el local, ya sabes a quién preguntarle.\n\n¿Ya nos conocías? Cuéntanos en los comentarios.", h:"local" },
  { s:1, d:5, f:"Reel", p:"local", t:"Cómo llegar a la óptica", i:"Video caminando desde el metro o la esquina más conocida hasta la puerta.", c:"¿Cómo llegar a {nombre}? Así de fácil 🚶\n\n📍 {direccion}, {comuna}\n🕐 {horario}\n\nGuarda este video para cuando vengas.", h:"local" },
  // Semana 2 · Verano y protección UV
  { s:2, d:1, f:"Reel", p:"educa", t:"No todos los lentes oscuros protegen", i:"Persona del equipo a cámara: un lente oscuro sin filtro UV es peor que no usar nada, porque la pupila se abre.", c:"Un lente oscuro sin filtro UV puede ser peor que no usar lentes 😎\n\nCon el cristal oscuro la pupila se abre más, y si no hay filtro entra más radiación.\n\nBusca siempre la etiqueta UV400 o 100 % UV. ¿Dudas con los tuyos? Tráelos y los revisamos.", h:"sol" },
  { s:2, d:3, f:"Carrusel", p:"educa", t:"Cómo elegir lentes de sol en 5 pasos", i:"1 filtro UV400 · 2 categoría del filtro (0 a 4) · 3 polarizado sí o no · 4 tamaño que cubra · 5 que queden firmes.", c:"5 cosas que mirar antes de comprar lentes de sol ☀️\n\nSpoiler: el color del cristal no es lo importante.\n\nGuarda este post para tu próxima compra y pasa a probarte los nuestros en {comuna}.", h:"sol" },
  { s:2, d:5, f:"Foto", p:"producto", t:"Tres modelos de sol para este verano", i:"Tres lentes sobre fondo de color, luz de ventana, sin reflejos.", c:"Tres favoritos del verano 🌞\n\n¿Con cuál te quedas: 1, 2 o 3?\n\nTodos con filtro UV400. Pregunta precios y colores por WhatsApp.", h:"sol" },
  // Semana 3 · Marcos
  { s:3, d:1, f:"Carrusel", p:"producto", t:"Qué marco le queda a tu cara", i:"Rostro redondo, cuadrado, ovalado, corazón: una lámina por forma, con foto real.", c:"¿Qué marco te queda mejor? Depende de la forma de tu cara 👓\n\nDesliza y encuentra la tuya. Igual, la mejor prueba es el espejo: ven y pruébate los que quieras, sin compromiso.", h:"marcos" },
  { s:3, d:3, f:"Reel", p:"producto", t:"Antes y después con marco nuevo", i:"Cliente o persona del equipo: marco antiguo, transición, marco nuevo. 10 s.", c:"El cambio que hace un buen marco ✨\n\n¿Hace cuánto que no cambias el tuyo? Ven a probarte la colección nueva en {nombre}.", h:"marcos" },
  { s:3, d:5, f:"Foto", p:"confianza", t:"Primera opinión de un cliente", i:"Foto del cliente con sus lentes (con permiso) y su comentario como texto.", c:"\"Me explicaron todo con paciencia y mis lentes estuvieron listos antes de lo prometido.\"\n\nGracias por la confianza 🙌 Opiniones como esta nos alegran la semana.", h:"local" },
  // Semana 4 · Salud visual
  { s:4, d:1, f:"Reel", p:"educa", t:"5 señales de que necesitas un examen", i:"Lista rápida en pantalla: dolor de cabeza, entrecerrar los ojos, alejar el celular, ver borroso de noche, ojos cansados.", c:"¿Alejas el celular para leer? 📱\n\nEsa y otras 4 señales de que ya toca revisar tu vista. Si te pasan dos o más, agenda una evaluación.\n\n💬 WhatsApp en el perfil.", h:"salud" },
  { s:4, d:3, f:"Carrusel", p:"educa", t:"Mito o verdad sobre los lentes", i:"4 mitos: \"usar lentes empeora la vista\", \"la zanahoria mejora la visión\", \"leer con poca luz daña\", \"los niños no necesitan control\".", c:"\"Si uso lentes, mi vista se va a acostumbrar y voy a ver peor.\" ¿Mito o verdad? 🤔\n\nDesliza y sal de la duda. ¿Qué otro mito has escuchado?", h:"salud" },
  { s:4, d:5, f:"Reel", p:"confianza", t:"Así se hacen tus lentes", i:"Detrás de escena: marcado, corte y montaje del cristal en el marco.", c:"Lo que pasa entre que eliges tu marco y te lo entregamos 🔧\n\nCada cristal se corta y se monta a tu medida. Por eso tomamos tantas medidas cuando vienes.", h:"local" },
  // Semana 5 · Cristales
  { s:5, d:1, f:"Carrusel", p:"educa", t:"Antirreflejo, fotocromático, filtro azul: qué es cada uno", i:"Una lámina por tratamiento: qué hace y a quién le sirve. Sin prometer de más.", c:"¿Antirreflejo, fotocromático o filtro de luz azul? Te explicamos cada uno en simple 👇\n\nNo todos necesitan todo. Cuéntanos cómo usas tus lentes y te recomendamos lo justo.", h:"salud" },
  { s:5, d:3, f:"Reel", p:"educa", t:"Multifocales: cómo acostumbrarse", i:"Tres consejos a cámara: mover la cabeza y no solo los ojos, usarlos todo el día, volver si a las 2 semanas no hay caso.", c:"¿Primeros multifocales? Es normal que cueste los primeros días 👓\n\n3 consejos para adaptarte más rápido. Y si no te acostumbras, vuelve: lo revisamos contigo.", h:"salud" },
  { s:5, d:5, f:"Foto", p:"producto", t:"Marco de la semana", i:"Un marco, tres ángulos. Indicar material, colores disponibles y precio desde.", c:"Marco de la semana 🤍\n\nLiviano, resistente y en 3 colores. Pregunta el precio con tus cristales por WhatsApp.", h:"marcos" },
  // Semana 6 · Vacaciones y San Valentín
  { s:6, d:1, f:"Reel", p:"educa", t:"Lentes de contacto, piscina y playa", i:"A cámara: no bañarse con lentes de contacto, llevar estuche y líquido, usar lentes de sol encima.", c:"Lentes de contacto + piscina = mala idea 🏊\n\nEl agua puede traer microorganismos que quedan atrapados bajo el lente. Sácatelos antes de bañarte.\n\nMás consejos para tus vacaciones en el video.", h:"salud" },
  { s:6, d:3, f:"Carrusel", p:"educa", t:"Cómo cuidar tus lentes en vacaciones", i:"No dejarlos en el auto al sol, enjuagar la arena con agua antes de limpiar, siempre en estuche, paño limpio.", c:"El enemigo número 1 de tus lentes en verano: el tablero del auto 🚗🔥\n\n5 cuidados simples para que te duren. Guárdalo antes de salir de vacaciones.", h:"sol" },
  { s:6, d:5, f:"Foto", p:"promo", t:"San Valentín: lentes de sol para dos", i:"Dos lentes de sol juntos. Indicar descuento, vigencia y condiciones.", c:"Regalo de San Valentín que sí se usa 💘\n\nLlevando 2 lentes de sol, [X] % de descuento en el segundo. Válido hasta el 14 de febrero o hasta agotar stock.\n\nReserva los tuyos por WhatsApp.", h:"promo" },
  // Semana 7 · Vuelta a clases
  { s:7, d:1, f:"Reel", p:"educa", t:"Señales de que tu hijo no ve bien", i:"Se acerca mucho al cuaderno o a la tele, entrecierra los ojos, se queja de dolor de cabeza, baja el rendimiento.", c:"Los niños casi nunca dicen \"veo mal\": creen que todos ven así 👧👦\n\n4 señales para estar atento antes de la vuelta a clases.\n\nUn control visual antes de marzo evita un año cuesta arriba.", h:"ninos" },
  { s:7, d:3, f:"Carrusel", p:"producto", t:"Cómo elegir el primer marco de un niño", i:"Material flexible, puente que no se resbale, patillas con ajuste, cristales resistentes a golpes, que le guste a él o ella.", c:"El mejor marco para un niño es el que quiere usar 😄\n\nY además: flexible, liviano y bien ajustado. Desliza para ver en qué fijarte.", h:"ninos" },
  { s:7, d:5, f:"Foto", p:"promo", t:"Promoción vuelta a clases", i:"Marcos infantiles. Indicar precio final, qué incluye, vigencia.", c:"Vuelta a clases con buena vista 🎒\n\nMarco + cristales para niños desde $[precio], IVA incluido. Válido hasta el [fecha] o hasta agotar stock.\n\nAgenda por WhatsApp y evita la fila de marzo.", h:"ninos" },
  // Semana 8
  { s:8, d:1, f:"Reel", p:"confianza", t:"Preguntas que nos hacen todos los días", i:"Tres preguntas rápidas con respuesta de 5 s cada una: ¿cuánto demoran?, ¿puedo usar mi marco?, ¿aceptan mi receta?", c:"Las 3 preguntas que más nos hacen en el mesón 💬\n\n¿Tienes otra? Déjala en los comentarios y la respondemos en el próximo video.", h:"local" },
  { s:8, d:3, f:"Carrusel", p:"promo", t:"Convenios y medios de pago", i:"Una lámina por convenio (Isapre, caja de compensación, empresas) y una de medios de pago y cuotas.", c:"¿Sabías que puedes tener descuento o reembolso por tus lentes? 💳\n\nRevisa nuestros convenios y medios de pago. Si tienes Isapre o seguro complementario, te entregamos la boleta y el detalle para tu reembolso.", h:"promo" },
  { s:8, d:5, f:"Foto", p:"local", t:"Un vecino de {comuna}", i:"Foto con el negocio de al lado (café, panadería). Etiquetarlos.", c:"Hoy saludamos a nuestros vecinos 👋\n\nSi vienes a buscar tus lentes, pasa también por [negocio]. El barrio se hace entre todos.", h:"local" },
  // Semana 9 · Marzo
  { s:9, d:1, f:"Reel", p:"educa", t:"¿Cada cuánto hay que revisarse la vista?", i:"A cámara: niños una vez al año, adultos cada 1 o 2 años, mayores de 60 y diabéticos una vez al año o según indicación.", c:"¿Cuándo fue tu último examen de la vista? 🗓️\n\nSi no te acuerdas, probablemente ya toca. En el video, cada cuánto según tu edad.", h:"salud" },
  { s:9, d:3, f:"Carrusel", p:"educa", t:"Cómo leer tu receta de lentes", i:"Explicar OD y OI, esfera, cilindro, eje, adición y distancia pupilar con un ejemplo inventado.", c:"OD, OI, ESF, CIL... ¿qué dice tu receta? 📄\n\nTe la traducimos lámina por lámina. Guarda el post para la próxima vez que te la entreguen.", h:"salud" },
  { s:9, d:5, f:"Foto", p:"producto", t:"Llegó la colección de otoño", i:"Varios marcos nuevos en el mesón, tonos cálidos.", c:"Recién llegados 🍂\n\nNuevos marcos para esta temporada. ¿Cuál es tu favorito? Ven a probártelos a {nombre}.", h:"marcos" },
  // Semana 10 · Glaucoma y 8M
  { s:10, d:1, f:"Foto", p:"confianza", t:"Las mujeres de nuestro equipo", i:"Retrato del equipo. Tono de reconocimiento, sin oferta.", c:"Hoy queremos reconocer a las mujeres que hacen posible {nombre} todos los días 💜\n\nGracias por su trabajo, su paciencia y su buen ojo.", h:"local" },
  { s:10, d:3, f:"Carrusel", p:"educa", t:"Glaucoma: el ladrón silencioso de la vista", i:"Qué es, por qué no avisa, quiénes tienen más riesgo (mayores de 40, antecedentes familiares, diabetes) y que el control lo hace el oftalmólogo.", c:"El glaucoma no duele ni avisa hasta que ya se perdió visión 👁️\n\nEn la Semana Mundial del Glaucoma, lo básico que hay que saber. Si tienes más de 40 o antecedentes en la familia, pide un control con tu oftalmólogo.", h:"salud" },
  { s:10, d:5, f:"Reel", p:"producto", t:"3 looks con un mismo marco", i:"Misma persona, tres tenidas, un solo marco. Transiciones simples.", c:"Un marco, tres looks 👓\n\nPrueba de que un buen marco combina con todo. ¿Cuál te gustó más?", h:"marcos" },
  // Semana 11 · Pantallas
  { s:11, d:1, f:"Reel", p:"educa", t:"La regla 20-20-20", i:"A cámara, en un escritorio: cada 20 minutos, mirar 20 segundos a 6 metros (20 pies). Y pestañear.", c:"¿Ojos cansados al final del día? Prueba esto 💻\n\nCada 20 minutos, mira 20 segundos algo que esté a 6 metros. Y pestañea: frente a la pantalla lo hacemos la mitad de las veces.", h:"salud" },
  { s:11, d:3, f:"Carrusel", p:"educa", t:"Tu escritorio y tu vista", i:"Pantalla a un brazo de distancia, borde superior a la altura de los ojos, luz lateral, brillo parecido al del ambiente.", c:"Tu vista también trabaja 8 horas ⏰\n\n5 ajustes de escritorio que se notan desde el primer día. Mándaselo a ese colega que vive pegado a la pantalla.", h:"salud" },
  { s:11, d:5, f:"Foto", p:"confianza", t:"Cliente del mes", i:"Foto de un cliente con sus lentes nuevos (con permiso) y una frase suya.", c:"Clientes felices, óptica feliz 😊\n\nGracias por elegirnos. ¿Quieres aparecer aquí? Etiquétanos en tu foto con tus lentes nuevos.", h:"local" },
  // Semana 12
  { s:12, d:1, f:"Reel", p:"confianza", t:"Día Mundial de la Optometría", i:"El profesional que hace las evaluaciones cuenta en 20 s por qué eligió esta profesión.", c:"23 de marzo, Día Mundial de la Optometría 👁️\n\nHoy le damos el micrófono a quien cuida tu vista en {nombre}.", h:"salud" },
  { s:12, d:3, f:"Carrusel", p:"educa", t:"Cómo limpiar bien tus lentes", i:"Agua tibia y una gota de jabón neutro, secar con paño de microfibra limpio. No: polera, servilleta, alcohol.", c:"No, la polera no es un paño para lentes 😅\n\nAsí se limpian sin rayar el antirreflejo. Si tu paño ya cumplió su ciclo, pasa por uno nuevo.", h:"salud" },
  { s:12, d:5, f:"Foto", p:"local", t:"Pregúntanos lo que quieras", i:"Foto del equipo en el mesón. Abrir preguntas en comentarios e historias para planear los próximos 3 meses.", c:"Tres meses compartiendo contigo 🙌\n\n¿De qué te gustaría que habláramos en los próximos posts? Te leemos en los comentarios.", h:"local" }
];

/* Historias: rutina semanal fija */
DATA.historias = [
  ["Lunes", "Marco de la semana + encuesta \"¿sí o no?\""],
  ["Martes", "Compartir el post del día con un sticker de enlace a WhatsApp"],
  ["Miércoles", "Detrás de escena: taller, llegada de marcos, ajuste de un lente"],
  ["Jueves", "Caja de preguntas: \"Pregúntale a la óptica\""],
  ["Viernes", "Cliente con lentes nuevos (con permiso) u opinión"],
  ["Sábado", "Horario del día, cómo llegar y recordatorio de promoción vigente"]
];

/* Fechas clave 2027 */
DATA.fechas = [
  ["2027-01-01", "Año Nuevo (feriado)"],
  ["2027-02-14", "San Valentín"],
  ["2027-03-01", "Inicio aproximado del año escolar: campaña vuelta a clases"],
  ["2027-03-08", "Día Internacional de la Mujer"],
  ["2027-03-12", "Día Mundial del Glaucoma"],
  ["2027-03-23", "Día Mundial de la Optometría"],
  ["2027-04-07", "Día Mundial de la Salud"],
  ["2027-05-01", "Día del Trabajador (feriado)"],
  ["2027-05-09", "Día de la Madre"],
  ["2027-05-21", "Glorias Navales (feriado)"],
  ["2027-05-31", "CyberDay: suele ser fines de mayo o inicios de junio, confirmar fecha"],
  ["2027-06-20", "Día del Padre"],
  ["2027-06-27", "Día de los lentes de sol"],
  ["2027-07-12", "Vacaciones de invierno (aprox.): controles de niños"],
  ["2027-08-08", "Día del Niño"],
  ["2027-09-18", "Fiestas Patrias (18 y 19, feriados)"],
  ["2027-10-01", "Día del Adulto Mayor"],
  ["2027-10-04", "Cyber Monday: suele ser inicios de octubre, confirmar fecha"],
  ["2027-10-14", "Día Mundial de la Visión"],
  ["2027-11-14", "Día Mundial de la Diabetes: retinopatía diabética"],
  ["2027-11-26", "Black Friday"],
  ["2027-12-25", "Navidad"]
];

/* ---------- GESTIÓN ---------- */
DATA.rutina = {
  diaria: { titulo: "Cada día · 15 minutos", items: [
    "Responder mensajes directos y WhatsApp pendientes",
    "Responder todos los comentarios nuevos",
    "Subir 2 o 3 historias del día",
    "Compartir en historias las menciones de clientes",
    "Dar me gusta y comentar 5 cuentas del barrio"
  ]},
  semanal: { titulo: "Cada lunes · 1 hora", items: [
    "Revisar el calendario de la semana",
    "Grabar y diseñar las 3 publicaciones",
    "Programarlas en Meta Business Suite",
    "Tomar fotos de los marcos que llegaron",
    "Pedir 2 opiniones a clientes que retiraron lentes",
    "Anotar las preguntas más repetidas (son ideas de contenido)"
  ]},
  mensual: { titulo: "Cada mes · 1 hora", items: [
    "Anotar las cifras en la pestaña Métricas",
    "Ver los 3 posts con más alcance y los 3 con menos",
    "Planificar el mes siguiente según fechas clave",
    "Actualizar historias destacadas (precios, promociones vencidas)",
    "Revisar que horario, dirección y enlaces sigan correctos",
    "Revisar quién tiene acceso a las cuentas"
  ]}
};

DATA.respuestas = [
  { t: "Bienvenida", x: "¡Hola! 👋 Gracias por escribir a {nombre}. Cuéntanos en qué te podemos ayudar: lentes ópticos, de sol, de contacto o agendar una hora. Te respondemos en horario de atención: {horario}." },
  { t: "Fuera de horario", x: "¡Hola! En este momento estamos cerrados. Nuestro horario es {horario}. Déjanos tu consulta y te respondemos apenas abramos 🙌" },
  { t: "Precio de un marco", x: "¡Hola! Ese marco cuesta $[precio], IVA incluido. El valor final depende de los cristales que necesites según tu receta. Si nos mandas una foto de tu receta, te cotizamos al tiro, sin compromiso." },
  { t: "Cotización con receta", x: "¡Gracias por enviarla! Con tu receta, las opciones son:\n• Cristales básicos: $[precio]\n• Con antirreflejo: $[precio]\n• Con antirreflejo y filtro de luz azul: $[precio]\nTodos con IVA incluido. Plazo de entrega: [X] días hábiles. ¿Te reservo una hora para elegir el marco?" },
  { t: "¿Hacen examen de la vista?", x: "Sí, hacemos evaluación visual con profesional habilitado, con hora agendada. Tenemos disponibilidad el [día] a las [hora]. ¿Te la reservo? Solo necesito tu nombre y un teléfono de contacto." },
  { t: "Receta de otro lugar", x: "¡Claro! Trabajamos con recetas de cualquier oftalmólogo o tecnólogo médico, mientras esté vigente. Mándanos una foto y te cotizamos." },
  { t: "Convenios y reembolso", x: "Tenemos convenio con [listado]. Si tienes Isapre o seguro complementario, te entregamos la boleta y el detalle para que pidas tu reembolso. ¿Con cuál estás tú?" },
  { t: "Medios de pago", x: "Aceptamos efectivo, débito, crédito y transferencia. Con tarjeta de crédito puedes pagar hasta en [X] cuotas sin interés." },
  { t: "Dónde están", x: "Estamos en {direccion}, {comuna}. Horario: {horario}. En nuestro perfil hay un video de cómo llegar 📍" },
  { t: "Tu pedido está listo", x: "¡Hola, [nombre]! Tus lentes ya están listos 🎉 Puedes retirarlos en {direccion}, {horario}. Trae tu comprobante. Te los ajustamos en el momento." },
  { t: "Pedir una opinión", x: "¡Hola, [nombre]! Esperamos que estés feliz con tus lentes nuevos. Si tienes un minuto, ¿nos dejas tu opinión en Google? Nos ayuda mucho: [enlace]. ¡Gracias! 🙌" },
  { t: "Consulta médica por mensaje", x: "Gracias por contarnos. Por mensaje no podemos darte un diagnóstico, y lo que describes conviene que lo vea un profesional. Si es molestia repentina, dolor o pérdida de visión, acude hoy a un servicio de urgencia. Si no, te ofrecemos una hora de evaluación: ¿te acomoda el [día]?" },
  { t: "Reclamo", x: "Lamentamos mucho lo que pasó, [nombre], y gracias por avisarnos. Queremos solucionarlo. ¿Nos escribes por interno tu nombre completo y un teléfono? Te contactamos hoy mismo." }
];

DATA.hashtags = {
  local:  "#optica{tag} #{tag} #opticachile #lentesopticos",
  sol:    "#lentesdesol #proteccionuv #optica{tag} #verano #opticachile",
  marcos: "#marcosopticos #lentesopticos #optica{tag} #anteojos #opticachile",
  salud:  "#saludvisual #cuidatuvista #optica{tag} #lentesopticos",
  ninos:  "#vueltaaclases #saludvisualinfantil #lentesparaniños #optica{tag}",
  promo:  "#optica{tag} #lentesopticos #lentesdesol #ofertas{tag}"
};
DATA.hashtagsNombres = { local: "Local y equipo", sol: "Lentes de sol", marcos: "Marcos", salud: "Salud visual", ninos: "Niños", promo: "Promociones" };

DATA.gestion = [
  { t: "Reglas en Chile", html: `<p class="nota">Resumen práctico, no asesoría legal. Confirma los detalles con tu contador, tu abogado o la SEREMI de Salud.</p><ul>
    <li><b>Precios (Ley del Consumidor, SERNAC):</b> siempre en pesos y con IVA incluido. Lo que publicas te obliga: si dice $29.990, es $29.990.</li>
    <li><b>Promociones:</b> indica vigencia, stock y condiciones ("válido hasta el 31 de marzo o hasta agotar stock", "no acumulable").</li>
    <li><b>Concursos:</b> publica bases simples (quién participa, plazo, premio, cómo se elige y cómo se avisa al ganador). No pidas etiquetar gente en fotos donde no aparece.</li>
    <li><b>Recetas:</b> los lentes ópticos se hacen con receta de un oftalmólogo o de un tecnólogo médico con mención en oftalmología. No se ofrecen diagnósticos ni se promete "mejorar" la vista en redes.</li>
    <li><b>Publicidad de salud:</b> nada de "cura", "elimina" o "garantizado". Habla de comodidad, protección y calidad.</li>
    <li><b>Fotos de clientes:</b> pide permiso por escrito (un WhatsApp sirve) antes de publicar. Con menores, autorización del papá, la mamá o el tutor.</li>
    <li><b>Datos personales:</b> una receta es un dato de salud, es decir, un dato sensible. Úsala solo para cotizar y fabricar, no la reenvíes ni la publiques, y bórrala de los chats cuando ya no se necesite. La ley de datos personales se endureció (Ley 21.719): revisa con tu asesor qué te aplica.</li>
    <li><b>Música e imágenes:</b> usa solo audios de la biblioteca para empresas y fotos propias o con licencia.</li></ul>` },
  { t: "Comentarios negativos y reclamos", html: `<ol>
    <li><b>Responde rápido y en público</b>, con calma: "Lamentamos lo ocurrido, queremos solucionarlo. Te escribimos por interno".</li>
    <li><b>Sigue por privado</b> y pide los datos de la compra. Nunca discutas en los comentarios.</li>
    <li><b>Soluciona y vuelve al comentario</b>: "Ya lo conversamos y quedó resuelto, gracias por avisarnos".</li>
    <li><b>No borres</b> críticas reales: se nota y empeora. Sí se borran y bloquean insultos, spam y estafas.</li>
    <li>Si el tema se repite, es información valiosa: corrige el proceso en la tienda.</li></ol>` },
  { t: "Publicidad pagada: lo mínimo que funciona", html: `<ul>
    <li>Parte después de un mes publicando: así ya sabes qué posts gustan.</li>
    <li>Promociona el post que mejor funcionó, con objetivo <b>Mensajes → WhatsApp</b>.</li>
    <li><b>Público:</b> personas que viven en un radio de 3 a 5 km del local, de 25 a 65 años. No más segmentación al comienzo.</li>
    <li><b>Presupuesto de prueba:</b> $3.000 a $5.000 diarios durante 7 días. Mide cuántas conversaciones llegaron y cuántas terminaron en venta.</li>
    <li>Crea los anuncios desde el <b>Administrador de anuncios</b> y con la cuenta publicitaria a nombre de la óptica.</li>
    <li>En las fechas fuertes (vuelta a clases, Día de la Madre, Cyber, Navidad) sube el presupuesto una semana antes.</li></ul>` },
  { t: "Quién hace qué", html: `<table class="tabla">
    <tr><th>Tarea</th><th>Responsable sugerido</th></tr>
    <tr><td>Responder mensajes y comentarios</td><td>Quien atiende el mesón, 3 veces al día</td></tr>
    <tr><td>Fotos y videos</td><td>La persona del equipo más cómoda con el celular</td></tr>
    <tr><td>Textos y programación</td><td>Una sola persona, los lunes</td></tr>
    <tr><td>Aprobar precios y promociones</td><td>Dueño o encargado</td></tr>
    <tr><td>Métricas del mes</td><td>Dueño o encargado</td></tr></table>` }
];

/* ---------- MÉTRICAS ---------- */
DATA.kpis = [
  ["seguidores", "Seguidores", "Total a fin de mes"],
  ["alcance", "Cuentas alcanzadas", "Estadísticas → Resumen"],
  ["visitas", "Visitas al perfil", "Estadísticas → Actividad del perfil"],
  ["mensajes", "Conversaciones", "Mensajes directos + WhatsApp desde Instagram"],
  ["horas", "Horas agendadas", "Las que llegaron por redes"],
  ["ventas", "Ventas", "Clientes que dijeron venir por Instagram"]
];
