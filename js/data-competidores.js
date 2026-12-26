/* Fichas de competidores: lo que hacen bien, lo que hacen mal, qué copiar y cómo ganarles.
   Datos públicos revisados en diciembre de 2026. Mismos campos {nombre}, {comuna}… que data.js */

DATA.competidores = {
  entrada: "Una ficha por competidor con lo que hace bien, lo que hace mal, qué conviene copiar y por dónde {nombre} puede ganarle. Sirve para decidir precios, servicios y contenido sin competir a ciegas.",
  aviso: "Precios y datos de sitios públicos, diciembre de 2026. «Lo que hacen mal» se basa en reclamos individuales publicados y en lo que se ve en sus sitios y perfiles: no es una estadística ni un juicio sobre toda la empresa.",
  grupos: [
    { id: "cadenas", nombre: "Las cadenas", sub: "Están en los malls y en la publicidad. Fijan el precio que el cliente tiene en la cabeza." },
    { id: "linea", nombre: "Ópticas en línea y marcas nuevas", sub: "Venden diseño o comodidad. Le hablan al mismo público joven que usa Instagram." },
    { id: "otros", nombre: "Otros canales", sub: "No son ópticas, pero se llevan parte de la venta de marcos, lentes de sol y de lectura." },
    { id: "indep", nombre: "Independientes que destacan en Instagram", sub: "El espejo más útil: negocios del tamaño de {nombre} que encontraron una forma de crecer." }
  ],
  lista: [
    /* ---------------- Cadenas ---------------- */
    { id: "ryk", grupo: "cadenas", nombre: "Rotter & Krauss", tipo: "Cadena · gama media y alta",
      entrada: "Unos $80.000 (marco propio + cristales)", fuerza: "Marcas, convenios y presencia en malls", debil: "10 días hábiles de espera en tienda",
      datos: [["Tiendas", "100 a 122 según la fuente"], ["Cuotas sin interés", "6 o 12 según el producto"], ["Examen visual", "$5.000; gratis en campañas"], ["Instagram", "@rotterykrauss, 71.300 seguidores, 12 publicaciones en 18 días"], ["Dueño", "En proceso de compra por el grupo de Salcobrand; informe favorable de la FNE en septiembre de 2026"]],
      bien: ["Tiene todas las marcas conocidas (Ray-Ban, Oakley, Gucci, Prada) y es de las primeras en recibir novedades como Ray-Ban Meta.", "Convenios con Fonasa, Isapres y cajas de compensación (10 % a 25 %), tarjetas de casas comerciales y pago con excedentes.", "Cristales ordenados en packs con precio a la vista ($25.000 a $160.000): el cliente entiende qué está pagando.", "Suscripción de lentes de contacto con examen anual gratis: asegura que el cliente vuelva.", "Agenda del examen visual en línea, devolución sin costo y despacho a todo Chile por $2.000.", "Instagram muy activo, casi todo Reels, con colaboraciones de medios y marcas."],
      mal: ["Plazo de <b>10 días hábiles</b> para retirar en tienda, según su propio sitio.", "Reclamos públicos de 2026 por atrasos de semanas en lentes de contacto, multifocales con defecto y devoluciones de dinero pendientes.", "El precio de entrada es el más alto de las cadenas: deja fuera a quien busca algo económico.", "Promociones con muchas condiciones (marcas excluidas, descuentos solo con ciertos bancos)."],
      copiar: "la lista de cristales en 3 niveles con precio cerrado, y la idea de un plan que haga volver al cliente (control anual, mantención gratis).",
      ganar: "con plazo: si entregas monofocales en 2 a 5 días y lo cumples, dilo en cada publicación. Y con la misma persona atendiendo de principio a fin.",
      fuentes: [["Promociones", "https://www.ryk.cl/promociones-rotter-krauss.html"], ["Tiempos de entrega", "https://www.ryk.cl/tiempos-de-entrega.html"], ["Convenios", "https://www.ryk.cl/convenios-rotter-krauss.html"], ["Reclamos públicos", "https://www.reclamos.cl/empresa/rotter_krauss"], ["Emol: compra y cuotas de mercado", "https://www.emol.com/noticias/Economia/2026/09/29/1212735/negocio-anteojos-chile.html"]] },

    { id: "gmo", grupo: "cadenas", nombre: "GMO", tipo: "Cadena · gama media",
      entrada: "Desde $39.900 con cristales (promoción)", fuerza: "Precio de entrada y segundo par", debil: "Atrasos: el reclamo más repetido en 2026",
      datos: [["Tiendas", "108"], ["Cuotas sin interés", "Hasta 12"], ["Examen visual", "$4.990 en campaña"], ["Instagram", "@opticasgmo, 118.000 seguidores (cuenta probablemente regional), 12 publicaciones en 28 días"], ["Grupo", "El mismo de Place Vendôme y Econópticas: juntos, 50 % a 60 % del mercado según la FNE"]],
      bien: ["Precio de entrada bajo y fácil de recordar: marco + cristales desde $39.900.", "Segundo par a mitad de precio y 15 % en la primera compra: sube el monto de cada venta.", "Convenio con la Caja Los Andes (20 %).", "Sitio completo: probador virtual, cristales con receta en línea, despacho gratis, retiro en 24 horas en la Región Metropolitana y «30 días de garantía de satisfacción».", "Instagram constante: la mitad son Reels y el resto carruseles de texto fáciles de leer."],
      mal: ["Su portada promete entrega en 2 a 7 días hábiles, pero sus términos y condiciones dicen 10 a 15: <b>la promesa y la letra chica no coinciden</b>.", "El atraso en la entrega fue el reclamo público más frecuente durante 2026.", "Reclamos de 2026 por dinero no devuelto y por pedidos que la tienda no logra ubicar.", "La promoción de entrada tiene fecha de término: el precio «desde» cambia seguido."],
      copiar: "la oferta de segundo par (sol con receta, repuesto, lentes para computador) y los carruseles de texto simples.",
      ganar: "prometiendo solo lo que puedes cumplir: fecha de entrega por escrito y aviso por WhatsApp si algo cambia.",
      fuentes: [["Promociones", "https://gmo.cl/pages/promociones"], ["Términos y condiciones", "https://gmo.cl/pages/terminos-y-condiciones"], ["Convenios", "https://gmo.cl/pages/convenios"], ["Reclamos públicos", "https://www.reclamos.cl/empresa/opticas_gmo"], ["Emol: cuotas de mercado", "https://www.emol.com/noticias/Economia/2026/09/29/1212735/negocio-anteojos-chile.html"]] },

    { id: "opv", grupo: "cadenas", nombre: "Place Vendôme", tipo: "Cadena · gama media y alta",
      entrada: "Marco propio desde $14.950 en oferta", fuerza: "Imagen de moda y marcas de lujo", debil: "Poco contenido útil, casi todo es moda",
      datos: [["Tiendas", "Más de 60"], ["Cuotas sin interés", "Hasta 12"], ["Examen visual", "Sin dato"], ["Instagram", "@opticasplacevendome, 27.000 seguidores, 12 publicaciones en 21 días"]],
      bien: ["Posicionamiento claro: moda. Trabaja con influencers y marcas de lujo (Prada, Armani Exchange).", "Marca propia (Seen) muy barata para atraer, y packs de marca desde $124.900 para subir la venta.", "Segundo par a mitad de precio, 15 % en la primera compra y despacho gratis.", "Agenda del examen en línea, probador virtual, retiro en 24 horas en la Región Metropolitana y garantía extendida."],
      mal: ["Reclamos públicos de 2026 por cristales con defecto y plazos no cumplidos.", "Su Instagram es casi solo moda: poco contenido que responda dudas de salud visual o de precios.", "Tiene menos seguidores que varias ópticas independientes: el tamaño de la cadena no se traduce en comunidad.", "Entre el marco de $14.950 y el pack de $124.900 hay un salto difícil de entender para el cliente."],
      copiar: "el cuidado de la imagen: fotos de marcos puestos en personas, no solo sobre una mesa.",
      ganar: "con contenido útil y cercano: explicar, responder y mostrar al equipo. Es lo que una marca de moda no hace.",
      fuentes: [["Sitio", "https://www.opv.cl/"], ["Instagram", "https://www.instagram.com/opticasplacevendome/"], ["Reclamos públicos", "https://www.reclamos.cl/empresa/opticas_place_vendome"]] },

    { id: "schilling", grupo: "cadenas", nombre: "Schilling", tipo: "Cadena · gama media y económica",
      entrada: "Desde $29.900 con cristales monofocales", fuerza: "El precio más bajo con cristales", debil: "Instagram lento: 12 publicaciones en 2 meses",
      datos: [["Tiendas", "18 en la Región Metropolitana"], ["Cuotas sin interés", "Hasta 12"], ["Examen visual", "$8.000; $6.000 hasta el 31-12-2026"], ["Instagram", "@opticasschilling, 42.200 seguidores"]],
      bien: ["El precio de entrada más bajo con cristales incluidos ($29.900) y multifocales desde $89.900.", "2x1 en lentes de sol y segundo par con hasta 50 %.", "Los mejores porcentajes de convenio vistos: 15 % con Fonasa e Isapres, 20 % con cajas de compensación.", "Su Instagram gira en torno al examen visual: un motivo concreto para visitar la tienda.", "Agenda en línea, despacho gratis sobre $19.900 y una guía «Cómo leer mi receta» en su sitio."],
      mal: ["Publica poco: 12 publicaciones en dos meses.", "Solo tiene tiendas en la Región Metropolitana.", "El examen visual se cobra, cuando otras ópticas lo dan gratis.", "Reclamos públicos por antirreflejo dañado con garantía rechazada, y por postventa y devoluciones."],
      copiar: "usar el examen o la evaluación visual como motivo de visita, con un llamado claro a agendar, y explicar la receta en palabras simples.",
      ganar: "con constancia en Instagram (3 publicaciones por semana ya los supera) y con un precio final claro en lugar de un «desde».",
      fuentes: [["Condiciones promocionales", "https://www.schilling.cl/condiciones-promocionales"], ["Alianzas", "https://www.schilling.cl/alianzas"], ["Preguntas frecuentes", "https://www.schilling.cl/preguntas-frecuentes"], ["Reclamos públicos", "https://www.reclamos.cl/empresa/opticas_schilling"]] },

    { id: "econopticas", grupo: "cadenas", nombre: "Econópticas", tipo: "Cadena · económica",
      entrada: "Marcos de marca desde $60.000", fuerza: "Presencia en regiones", debil: "Poca información pública de precios y cuotas",
      datos: [["Tiendas", "25 en 9 regiones"], ["Cuotas sin interés", "Sin dato"], ["Examen visual", "Sin dato"]],
      bien: ["Está en 9 regiones, donde las cadenas grandes tienen menos tiendas.", "Convenio con la Caja Los Andes (20 %).", "Agenda de hora en línea y garantía extendida."],
      mal: ["Su sitio no deja claro el precio final con cristales ni las cuotas.", "En su portada no se ve venta en línea, despacho ni WhatsApp: solo un teléfono.", "Reclamos públicos de 2026 por un error en la receta y por plazos no cumplidos."],
      copiar: "poco. Es el ejemplo de lo que pasa cuando el cliente no encuentra la información: se va a otra parte.",
      ganar: "publicando lo que ellos no: precios completos, medios de pago y plazos, en una historia destacada.",
      fuentes: [["Sitio", "https://www.econopticas.cl/"], ["Reclamos públicos", "https://www.reclamos.cl/empresa/econopticas"]] },

    /* ---------------- En línea ---------------- */
    { id: "benfrank", grupo: "linea", nombre: "Ben & Frank", tipo: "Marca de diseño propio · tiendas e internet",
      entrada: "Lente completo desde $89.000 a $99.000", fuerza: "Precio fijo y marca con humor", debil: "Unas 10 tiendas, casi todas en Santiago",
      datos: [["Tiendas", "Cerca de 10"], ["Examen visual", "Gratis en tienda"], ["Instagram", "@benandfrank.cl, 89.100 seguidores, 12 publicaciones en 17 días"]],
      bien: ["<b>Precio fijo y completo</b>: el cliente sabe cuánto paga antes de entrar. Multifocal por un adicional claro.", "Examen gratis en tienda; despachos y devoluciones gratis; prueba de marcos en casa.", "<b>Garantías escritas y fáciles de entender</b>: 30 días para cambio o devolución, 90 días por rayas o si no te adaptas, 1 año por defectos de fabricación.", "El Instagram más activo de todos: Reels con humor tipo meme, carruseles y fotos. Tiene voz propia.", "Diseño propio: no se le puede comparar el precio con otra tienda."],
      mal: ["Pocas tiendas y casi todas en Santiago: en regiones solo vende por internet.", "No trabaja marcas conocidas: quien quiere un Ray-Ban no lo encuentra.", "Sin información pública de cuotas."],
      copiar: "el precio cerrado «todo incluido», la garantía explicada en tres líneas y el tono cercano y con humor en los Reels.",
      ganar: "estando cerca: medición en persona, ajuste gratis de por vida y marcas que ellos no tienen.",
      fuentes: [["Catálogo", "https://www.benandfrank.cl/shop/category/opticos-41"], ["Tiendas", "https://www.benandfrank.cl/stores"], ["Devoluciones y garantías", "https://www.benandfrank.cl/devoluciones-y-garantias"], ["Instagram", "https://www.instagram.com/benandfrank.cl/"]] },

    { id: "karun", grupo: "linea", nombre: "Karün", tipo: "Marca chilena sustentable",
      entrada: "Marcos $69.000 a $129.000; cristales desde + $20.000", fuerza: "Una historia que contar", debil: "Publica muy poco",
      datos: [["Tiendas", "Propias en Alto Las Condes, Concepción y Puerto Varas"], ["Cuotas sin interés", "6"], ["Instagram", "@karun_world, 35.100 seguidores (cuenta mundial), 12 publicaciones en 5 meses"]],
      bien: ["Historia única: marcos de materiales reciclados, incluso acetato hecho de colillas de cigarro. Sale en la prensa sin pagar publicidad.", "Precios de cristales claros (básico desde $20.000, antirreflejo con filtro azul $50.000).", "Probador virtual, despacho gratis, 10 días para devolver sin costo y retiro en tienda en 2 a 4 horas."],
      mal: ["Instagram casi detenido: 12 publicaciones en 5 meses, y en una cuenta mundial que no le habla a Chile.", "Catálogo corto y precio por sobre las marcas propias de las cadenas.", "Empresa en reestructuración: según el Diario Financiero (septiembre de 2026) redujo su equipo y se concentró en tiendas propias en Chile."],
      copiar: "tener una historia propia. La de {nombre} puede ser el barrio, la familia o los años de oficio.",
      ganar: "si vendes Karün u otra línea sustentable, cuéntalo tú: ellos casi no publican.",
      fuentes: [["Catálogo", "https://www.anteojoskarun.cl/collections/lentes-opticos"], ["Cristales", "https://www.anteojoskarun.cl/collections/cristales-opticos"], ["Diario Financiero", "https://www.df.cl/df-lab/innovacion-y-startups/el-rearme-de-karun-a-un-ano-y-medio-del-salvataje-de-los-leria-luksic-y"], ["Prensa", "https://www.cooperativaciencia.cl/radiociencia/2026/07/14/karun-marca-chilena-sustentable-transforma-colillas-de-cigarro-en-anteojos/"]] },

    { id: "online", grupo: "linea", nombre: "Lens.cl, Visión Directa y Lentesplus", tipo: "Ópticas solo por internet",
      entrada: "Caja de lentes de contacto desde $32.500 a $39.900", fuerza: "Precio en lentes de contacto y probador virtual", debil: "Nadie mide ni ajusta",
      datos: [["Fuerte en", "Lentes de contacto y cristales de marca"], ["Probador virtual", "Lens.cl y Visión Directa (unos 8.000 marcos)"]],
      bien: ["Lentes de contacto más baratos que en las cadenas (Acuvue Oasys: $32.500 a $39.900 frente a $44.500 en GMO).", "Probador virtual para ver el marco puesto desde el celular.", "Venden cristales de alta gama con precio publicado (Varilux, Transitions, control de miopía).", "Lens.cl suma servicios de óptica tradicional: agenda de examen, cambio de cristales en el marco del cliente, WhatsApp y despacho gratis desde $50.000."],
      mal: ["Casi toda la venta es a distancia: centrar un multifocal sin medir a la persona es un riesgo.", "Si el marco queda suelto o chueco, nadie lo ajusta; cualquier cambio o garantía es por despacho.", "Opiniones de 2026 sobre Lentesplus mencionan despachos reprogramados y una boleta que no sirvió para el reembolso de la Isapre."],
      copiar: "publicar precios de cristales de marca, y un «probador» simple: enviar fotos de 3 marcos por WhatsApp.",
      ganar: "ofreciendo lo que internet no puede: medición, montaje revisado con el cliente, ajuste al momento y boleta con el detalle que pide la Isapre.",
      fuentes: [["Lens.cl", "https://www.lens.cl/"], ["Opiniones de Lentesplus", "https://www.cl.opiniones-verificadas.com/opiniones-clientes/lentesplus.com"], ["Probador de Visión Directa", "https://www.visiondirecta.cl/virtual-try-on"]] },

    /* ---------------- Otros canales ---------------- */
    { id: "tiendas", grupo: "otros", nombre: "Falabella, Ripley y Mercado Libre", tipo: "Tiendas por departamento y marketplaces",
      entrada: "Marcos desde $13.000; Ray-Ban desde $104.990", fuerza: "Precio del marco y cuotas con su tarjeta", debil: "Venden el marco y nada más",
      datos: [["Falabella", "562 marcos en su marketplace"], ["Mercado Libre", "El más vendido: marco con 5 clips de sol a $19.990"]],
      bien: ["Precios bajos en marcos y lentes de sol de marca, con descuentos permanentes.", "Cuotas con la tarjeta de la casa y despacho a todo Chile.", "El cliente ya confía en la tienda y compra ahí otras cosas."],
      mal: ["Venden el marco solo: sin cristales, sin medición, sin ajuste.", "En los marketplaces hay vendedores sin garantía clara y riesgo de imitaciones.", "Nadie asesora qué marco sirve para cada receta."],
      copiar: "nada del servicio. Sí conviene revisar sus precios de Ray-Ban y Carrera antes de fijar los tuyos.",
      ganar: "ofreciendo montar cristales en un marco que el cliente trae: lo que parecía una venta perdida se vuelve una venta de cristales.",
      fuentes: [["Falabella", "https://www.falabella.com/falabella-cl/category/CATG36412/Marcos-de-lentes"], ["Ripley", "https://simple.ripley.cl/accesorios-y-complementos/optica"], ["Mercado Libre", "https://listado.mercadolibre.cl/marcos-para-lentes"]] },

    { id: "farmacias", grupo: "otros", nombre: "Farmacias", tipo: "Lentes de lectura premontados",
      entrada: "$5.990 a $6.999", fuerza: "Baratos y a la mano", debil: "La misma potencia en ambos ojos",
      datos: [["Cruz Verde", "$5.990"], ["Salcobrand", "$6.999"]],
      bien: ["Precio muy bajo y compra inmediata, sin receta.", "Están en cada esquina."],
      mal: ["Tienen la misma potencia en ambos ojos y no corrigen astigmatismo.", "Nadie evalúa la vista: la ley obliga a advertir que hay que consultar a un especialista.", "Materiales y terminaciones básicos."],
      copiar: "tener en el mesón lentes de lectura de buena calidad a precio accesible, como producto de entrada.",
      ganar: "explicando en un Reel la diferencia entre un lente de farmacia y uno hecho a medida. Es contenido educativo que vende.",
      fuentes: [["Cruz Verde", "https://www.cruzverde.cl/lente-de-lectura-purpura-15/292152.html"], ["Salcobrand", "https://salcobrand.cl/products/bright-lente-lec-red-1-5"], ["Ley 20.029", "https://www.bcn.cl/leychile/Navegar?idNorma=240002"]] },

    /* ---------------- Independientes ---------------- */
    { id: "enfoque", grupo: "indep", nombre: "Enfoque Óptica", tipo: "Independiente · La Serena y Concepción",
      entrada: "Gancho «armazón gratis»", fuerza: "121.000 seguidores con un solo mensaje", debil: "Publica 1 o 2 veces al mes",
      datos: [["Instagram", "@enfoqueoptica, 121.000 seguidores"], ["Contenido", "Solo Reels"]],
      bien: ["Un gancho simple y repetido: «armazón gratis». Se entiende en dos segundos.", "Tiene más seguidores que Rotter & Krauss siendo una óptica regional.", "Apuesta todo a los Reels, el formato que llega a gente nueva."],
      mal: ["Publica muy poco: 1 o 2 veces al mes.", "Un «gratis» obliga a explicar bien las condiciones; si no, termina en reclamos.", "Muchos seguidores no significa clientes de la zona."],
      copiar: "tener <b>una sola oferta</b> fácil de recordar y repetirla en todos los videos.",
      ganar: "no aplica: no compiten en tu comuna. Sirve como modelo.",
      fuentes: [["Instagram", "https://www.instagram.com/enfoqueoptica/"]] },

    { id: "bahia", grupo: "indep", nombre: "Óptica Bahía", tipo: "Independiente · Providencia · estilo vintage",
      entrada: "Sin dato", fuerza: "Nicho claro y constancia diaria", debil: "Pocos videos",
      datos: [["Instagram", "@opticabahiacl, 33.300 seguidores, 12 publicaciones en 11 días"]],
      bien: ["Nicho definido: marcos vintage. Nadie la confunde con una cadena.", "Publica casi a diario fotos de producto bien cuidadas.", "Supera en seguidores a Place Vendôme con un solo local."],
      mal: ["Pocos Reels: depende de quienes ya la siguen.", "Casi todo es producto: poco contenido del equipo o de clientes."],
      copiar: "elegir un estilo y sostenerlo, y la disciplina de fotografiar cada marco que llega.",
      ganar: "no aplica salvo que estés en la misma zona. Sirve como modelo de constancia.",
      fuentes: [["Instagram", "https://www.instagram.com/opticabahiacl/"]] },

    { id: "lentesopticoscl", grupo: "indep", nombre: "Lentes Ópticos CL", tipo: "Independiente · Santiago · venta por WhatsApp",
      entrada: "Precio visible en cada publicación", fuerza: "Precio a la vista y cierre por WhatsApp", debil: "Compite solo por precio",
      datos: [["Instagram", "@lentesopticoscl, 16.100 seguidores, 12 publicaciones en un mes"]],
      bien: ["Carruseles de producto <b>con el precio</b>: el cliente no tiene que preguntar.", "Todo termina en WhatsApp, donde se cierra la venta.", "Ritmo constante: unas 3 publicaciones por semana."],
      mal: ["Si el único argumento es el precio, siempre habrá alguien más barato.", "Poco contenido que genere confianza: equipo, local, opiniones."],
      copiar: "poner el precio en la publicación y un llamado directo a WhatsApp.",
      ganar: "sumando al precio lo que ellos no muestran: quién atiende, dónde, y qué dicen los clientes.",
      fuentes: [["Instagram", "https://www.instagram.com/lentesopticoscl/"]] },

    { id: "infantil", grupo: "indep", nombre: "Óptica Infantil Chile", tipo: "Independiente · Concepción · solo niños",
      entrada: "Precio en una historia destacada", fuerza: "Especialista: solo niños", debil: "Una publicación al mes",
      datos: [["Instagram", "@opticainfantilchile, 8.155 seguidores"]],
      bien: ["Especialización total: los padres saben que ahí entienden de niños.", "Precio visible en una historia destacada.", "Con pocos seguidores, igual tiene un público muy definido."],
      mal: ["Publica una vez al mes.", "Deja sin aprovechar el tema con más demanda de contenido: miopía infantil, pantallas, vuelta a clases."],
      copiar: "la historia destacada de precios y la idea de ser «la óptica de…» algo concreto.",
      ganar: "si atiendes niños, publica lo que ellos no: consejos para padres cada semana y marcos resistentes en uso.",
      fuentes: [["Instagram", "https://www.instagram.com/opticainfantilchile/"]] }
  ],

  patrones: {
    bien: ["<b>Una oferta de entrada clara</b>, fácil de recordar («desde $29.900», «armazón gratis», precio fijo).", "<b>Segundo par</b> con descuento: es la forma más usada de subir la venta.", "<b>Cuotas sin interés</b>: todas las cadenas ofrecen hasta 12. Ya no es un extra, es el mínimo.", "<b>Reels</b>: las cuentas que crecen publican la mitad o más en video.", "<b>Un nicho o una voz propia</b>: vintage, niños, humor, sustentable. Las independientes que crecieron no imitan a una cadena.", "<b>Precio a la vista</b> entre las independientes, y todo termina en WhatsApp.", "<b>Agendar en línea</b>: casi todas las cadenas dejan reservar el examen desde el sitio. Un enlace de WhatsApp con el mensaje «quiero agendar» cumple la misma función."],
    mal: ["<b>Prometer un plazo y no cumplirlo</b>: es el reclamo más repetido.", "<b>Precio «desde» que después sube</b> con los cristales y los tratamientos.", "<b>Promociones con letra chica</b>: marcas excluidas, solo con ciertos bancos, fechas que cambian.", "<b>Postventa lenta</b>: garantías y ajustes que demoran.", "<b>Cuentas abandonadas</b> o que publican una vez al mes: muchos seguidores, poca presencia.", "<b>Publicar solo producto</b>: sin caras, sin equipo y sin clientes no hay confianza.", "<b>Examen gratis usado como gancho, precios poco claros y garantía mal informada</b>: es lo que el Sernac salió a fiscalizar en ópticas de todo el país en mayo de 2026 (<a href=\"https://www.meganoticias.cl/nacional/522610-sernac-fiscalizacion-opticas-examenes-visuales-titulo-profesional-ley-consumidor-20-05-2026.html\" target=\"_blank\" rel=\"noopener\">fuente</a>). Indica quién hace el examen, el precio final y la garantía legal de 6 meses."]
  },

  revision: [
    "Búscala en <b>Google Maps</b> desde tu dirección: anota la distancia, la nota y cuántas opiniones tiene.",
    "Lee sus opiniones de <b>1 y 2 estrellas</b>: es la lista de lo que tú debes hacer mejor. Lee también las de 5: es lo que sus clientes valoran.",
    "Mira su <b>Instagram</b>: seguidores, fecha de la última publicación, si muestran precios y si responden los comentarios.",
    "Pasa por la <b>vitrina</b>: precios visibles, promociones, marcas, horario, cómo se ve el local.",
    "Escríbeles por <b>WhatsApp</b> como cliente y pide una cotización simple: anota cuánto demoran en responder y qué tan clara es la respuesta.",
    "Anota el <b>precio de entrada</b> con cristales, las cuotas y el plazo de entrega que prometen.",
    "Escribe <b>una cosa</b> que hacen mejor que tú y <b>una</b> que tú harás mejor. Repite la revisión cada 6 meses."
  ],

  campos: [
    ["nombre", "Nombre de la óptica", "", ""], ["distancia", "Distancia a tu local", "", "3 cuadras"],
    ["nota", "Nota en Google", "", "4,3"], ["opiniones", "N.º de opiniones", "", "87"],
    ["seguidores", "Seguidores en Instagram", "", "1.200"], ["ultima", "Última publicación", "", "hace 2 semanas"],
    ["precio", "Precio de entrada con cristales", "", "$45.000"], ["cuotas", "Cuotas", "", "6 sin interés"],
    ["plazo", "Plazo de entrega", "", "7 días"], ["respuesta", "Demora en responder WhatsApp", "", "2 horas"],
    ["bien", "Qué hace bien", "area", "Buena vitrina, atienden rápido…"], ["mal", "Qué hace mal", "area", "Reclamos por atrasos, no publican precios…"],
    ["idea", "Qué haremos distinto nosotros", "area", "Entregar en 3 días y avisar por WhatsApp"]
  ]
};
