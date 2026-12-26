/* Cuentas de administración: portafolio comercial de Meta (ex Business Manager),
   Business Manager de LinkedIn y Centro de negocios de TikTok.
   Mismos campos {nombre}, {usuario}… que data.js. Revisado con las ayudas oficiales en diciembre de 2026. */

(() => {
  DATA.gestoresOrden = [
    ["Meta (Instagram y Facebook)", "Portafolio comercial, antes «Business Manager»", "Sí, antes del primer anuncio", "business.facebook.com", "30 a 45 min"],
    ["TikTok", "Centro de negocios («Business Center»)", "Solo si van a pagar anuncios en TikTok o a trabajar con una agencia", "business.tiktok.com", "20 a 30 min"],
    ["LinkedIn", "Business Manager", "Solo si anuncian en LinkedIn o si varias personas o una agencia manejan la página", "linkedin.com/businessmanager/create", "15 a 20 min"]
  ];

  DATA.gestores = [
    /* ------------------------------------------------------------------ */
    {
      id: "meta", nombre: "Meta", icono: "infinity", prioridad: "Imprescindible para anunciar",
      resumen: "El portafolio comercial (lo que antes se llamaba Business Manager o administrador comercial) es la «carpeta» de la óptica en Meta. Adentro quedan la página de Facebook, la cuenta de Instagram, la cuenta publicitaria y el WhatsApp, y desde ahí se decide quién entra a cada cosa. Es gratis.",
      fases: [
        { fase: "1. Antes de empezar", pasos: [
          { t: "Entiende para qué sirve: que todo quede a nombre de la óptica", d: `<p>Sin portafolio, la página y la cuenta publicitaria cuelgan del Facebook personal de quien las creó. Si esa persona se va, se enoja o pierde su cuenta, la óptica pierde el acceso.</p><p>Con el portafolio, <b>{nombre}</b> es la dueña de todo y las personas (el dueño, un vendedor, una agencia) solo reciben un permiso que se puede quitar en un minuto.</p>` },
          { t: "Usa el Facebook personal y real del dueño", d: `<p>Meta exige una <b>cuenta personal de Facebook</b> para entrar. Tiene que ser la del dueño o representante, con su nombre real.</p><ul><li>No crees un perfil falso «de la óptica»: Meta los detecta y bloquea, y con él se cae todo.</li><li>Nadie más verá lo personal: el portafolio y el perfil están separados.</li><li>Activa antes la <b>autenticación en dos pasos</b> en ese Facebook.</li></ul>` },
          { t: "Revisa si ya existe un portafolio", d: `<p>Entra a <b>business.facebook.com</b> y abre el menú de arriba a la izquierda. Si aparece un portafolio con el nombre de la óptica (a veces Meta lo crea solo al conectar Instagram con la página), úsalo y salta a la fase 3.</p><p class="nota">Cada persona puede <b>crear hasta 2 portafolios</b>, y cada página o cuenta publicitaria puede pertenecer a <b>uno solo</b>. Por eso no conviene crear uno «de prueba».</p>` },
          { t: "Ten a mano los datos del negocio", d: `<ul><li>Nombre público: <b>{nombre}</b>.</li><li>Un <b>correo del negocio</b> que el dueño revise (ahí llegan los avisos de cobro y seguridad).</li><li>Razón social, RUT, dirección y teléfono, <b>tal como figuran en el SII</b>.</li><li>Sitio web, si existe.</li></ul>` }
        ] },
        { fase: "2. Crear el portafolio", pasos: [
          { t: "Entra a business.facebook.com desde un computador", d: `<p>Desde el celular faltan opciones. Haz clic en <b>Crear cuenta</b> o, si ya ves Meta Business Suite, abre el menú de arriba a la izquierda y elige <b>Crear un portafolio comercial</b>. Inicia sesión con el Facebook del dueño.</p>` },
          { t: "Completa los tres datos", d: `<ul><li><b>Nombre del portafolio:</b> {nombre}. Debe ser el nombre público del negocio, sin símbolos ni caracteres especiales.</li><li><b>Tu nombre:</b> nombre y apellido reales.</li><li><b>Correo del negocio:</b> Meta lo usa para contactarte; los clientes no lo ven.</li></ul><p>Termina con <b>Crear</b> (o <b>Enviar</b>).</p>` },
          { t: "Confirma el correo", d: `<p>Llega un mensaje de Meta al correo indicado: abre el enlace para confirmarlo. Mientras no lo hagas, algunas funciones quedan bloqueadas. Revisa también la carpeta de spam.</p>` },
          { t: "Completa la información del negocio", d: `<p>En <b>Configuración</b> → <b>Información del negocio</b> escribe la razón social, la dirección, el teléfono y el sitio web. Cópialos <b>exactamente</b> como están en el SII: si algún día Meta pide verificar el negocio, compara letra por letra.</p>` }
        ] },
        { fase: "3. Personas y seguridad", pasos: [
          { t: "Deja dos personas con acceso total", d: `<p>Si el único administrador pierde su Facebook, nadie puede recuperar el portafolio. Agrega a una segunda persona de máxima confianza (un socio, un familiar) con <b>acceso total</b>.</p><p>En <b>Configuración</b> → <b>Usuarios</b> → <b>Personas</b> → <b>Invitar personas</b>, escribe su correo y elige el acceso total. La persona acepta desde el correo que le llega, con su propio Facebook.</p>` },
          { t: "Invita al resto con acceso parcial", d: `<p>Vendedores o quien publique: mismo camino, pero con <b>acceso parcial (básico)</b>. Después eliges a qué entra cada uno:</p><ul><li>Quien publica y responde mensajes: la página y la cuenta de Instagram, con permiso de contenido y mensajes.</li><li>Quien crea campañas: la cuenta publicitaria, con permiso para administrar campañas.</li><li>Quien solo mira resultados: permiso de ver rendimiento.</li></ul><p class="nota">Nunca se comparte la clave de Facebook ni la de Instagram. Cada persona entra con su propio usuario.</p>` },
          { t: "Exige la autenticación en dos pasos a todos", d: `<p>En <b>Configuración</b> → <b>Centro de seguridad</b> puedes obligar a que todos los que entren al portafolio tengan activada la autenticación en dos pasos. Déjalo en «todos». Es la mejor defensa contra el robo de cuentas publicitarias.</p>` },
          { t: "Si trabajas con una agencia o un freelance, agrégalo como socio", d: `<p>Pídele el <b>identificador de su portafolio comercial</b> (un número) y agrégalo en <b>Configuración</b> → <b>Usuarios</b> → <b>Socios</b>, eligiendo qué activos comparte la óptica y con qué permiso.</p><p>Lo correcto es que la página, la cuenta publicitaria y el píxel los <b>cree la óptica</b> en su portafolio y los comparta. Si los crea la agencia en el suyo, quedan a nombre de la agencia.</p>` }
        ] },
        { fase: "4. Agregar las cuentas de la óptica", pasos: [
          { t: "Agrega la página de Facebook", d: `<p><b>Configuración</b> → <b>Cuentas</b> → <b>Páginas</b> → <b>Agregar</b> → agregar una página existente. Busca <b>{nombre}</b>. Si el dueño ya es administrador de la página, queda agregada al instante.</p><p>Si todavía no hay página, créala ahí mismo (ver <a href="#guia">Crear la cuenta</a>).</p>` },
          { t: "Agrega la cuenta de Instagram", d: `<p><b>Configuración</b> → <b>Cuentas</b> → <b>Cuentas de Instagram</b> → <b>Agregar</b>. Inicia sesión con <b>{usuario}</b> y su clave, y acepta. La cuenta tiene que ser profesional.</p>` },
          { t: "Crea la cuenta publicitaria dentro del portafolio", d: `<p><b>Configuración</b> → <b>Cuentas</b> → <b>Cuentas publicitarias</b> → <b>Agregar</b> → <b>Crear una cuenta publicitaria nueva</b>. País Chile, moneda peso chileno y zona horaria de Santiago: el detalle está más abajo, en «Configuración paso a paso».</p><p class="nota">Si ya existe una cuenta publicitaria personal con historial, se puede <b>agregar</b> al portafolio, pero ese traspaso no se deshace. Ante la duda, crea una nueva.</p>` },
          { t: "Conecta el WhatsApp del negocio", d: `<p>Con la aplicación WhatsApp Business basta conectar el número a la página de Facebook (en Meta Business Suite → <b>Configuración</b> → <b>WhatsApp</b>) para poder crear anuncios que abren un chat. Ver <a href="#canales">Otros canales</a>.</p><p>La sección <b>Cuentas de WhatsApp</b> del portafolio solo se usa con la plataforma para empresas grandes (API): una óptica no la necesita para partir.</p>` },
          { t: "Si hay sitio web, crea el conjunto de datos (píxel)", d: `<p><b>Configuración</b> → <b>Orígenes de datos</b> → <b>Conjuntos de datos</b> → <b>Agregar</b>. Ponle el nombre de la óptica y entrégale el identificador a quien mantiene el sitio. Sin sitio web, salta este paso.</p>` },
          { t: "Asigna cada cuenta a las personas", d: `<p>Agregar una cuenta al portafolio no le da acceso a nadie. Entra a cada una (página, Instagram, cuenta publicitaria) y usa <b>Asignar personas</b> para elegir quién entra y con qué permiso. El dueño debe tener control total en todas.</p>` }
        ] },
        { fase: "5. Dejarlo en orden", pasos: [
          { t: "Verifica el negocio solo si Meta lo pide", d: `<p>No hace falta para publicar ni para los primeros anuncios. Si aparece el aviso, se hace en el <b>Centro de seguridad</b>; los documentos están más abajo, en «Documentos y datos necesarios».</p>` },
          { t: "Anota el identificador del portafolio", d: `<p>Está en <b>Configuración</b> → <b>Información del negocio</b>. Es el número que pedirá una agencia o el soporte de Meta. Guárdalo junto con el correo del negocio y el nombre de los dos administradores.</p>` },
          { t: "Revisa los accesos cada seis meses", d: `<p>En <b>Usuarios</b> → <b>Personas</b>, quita a quien ya no trabaja en la óptica y a las agencias con las que ya no trabajas. Hazlo también el mismo día en que alguien se va.</p>` }
        ] }
      ],
      fuentes: [
        ["Crear un portafolio comercial", "https://www.facebook.com/business/help/1710077379203657"],
        ["Verificación del negocio", "https://www.facebook.com/business/help/2058515294227817"]
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: "tiktok", nombre: "TikTok", icono: "video", prioridad: "Solo si anuncian en TikTok",
      resumen: "El Centro de negocios de TikTok (Business Center) cumple el mismo papel que el portafolio de Meta: reúne la cuenta publicitaria, la cuenta de TikTok de la óptica y a las personas con acceso. Para publicar videos gratis no hace falta; sí para pagar anuncios con orden o trabajar con una agencia.",
      fases: [
        { fase: "1. Antes de empezar", pasos: [
          { t: "Decide si lo necesitas ahora", d: `<p>Mientras la óptica solo suba videos, basta la cuenta de TikTok de la aplicación (ver <a href="#canales">Otros canales</a>). Crea el Centro de negocios cuando vayan a <b>pagar anuncios</b> o cuando una agencia pida acceso.</p>` },
          { t: "Usa un correo del negocio", d: `<p>Se entra con una cuenta de <b>TikTok for Business</b>, que es distinta de la cuenta de la aplicación y se crea en el mismo trámite. Regístrala con el correo de la óptica, no con el de un vendedor.</p>` },
          { t: "Ten a mano los datos de la empresa", d: `<p>Razón social, RUT, dirección, sitio web (si hay) y el rubro. TikTok advierte que los datos de la empresa <b>pueden no poder cambiarse</b> después de crear el Centro de negocios: escríbelos con calma.</p>` }
        ] },
        { fase: "2. Crear el Centro de negocios", pasos: [
          { t: "Entra a business.tiktok.com", d: `<p>Haz clic en <b>Iniciar sesión</b>, arriba a la derecha, y entra con la cuenta de TikTok for Business (o regístrate ahí mismo con el correo del negocio).</p>` },
          { t: "Elige «Soy un anunciante»", d: `<p>La otra opción, «Soy una agencia», es para quienes manejan la publicidad de terceros.</p>` },
          { t: "Completa los datos de la empresa y del Centro de negocios", d: `<p>Nombre del Centro de negocios: <b>{nombre}</b>. Como anunciante, en este mismo paso puedes crear la <b>primera cuenta publicitaria</b>: te pide nombre, zona horaria y datos de contacto.</p><p class="nota">La zona horaria y la moneda no se cambian después. Elige la zona horaria de Santiago. Si el peso chileno no aparece entre las monedas, usa dólares y considera el tipo de cambio en tu presupuesto.</p>` },
          { t: "Acepta los términos y confirma", d: `<p>Marca los Términos y condiciones y haz clic en <b>Confirmar</b>.</p>` },
          { t: "Activa la verificación en dos pasos", d: `<p>Al terminar, TikTok ofrece el botón <b>Activar</b> para la verificación en dos pasos. Es opcional, pero actívala: protege la cuenta donde quedará la tarjeta.</p>` }
        ] },
        { fase: "3. Personas", pasos: [
          { t: "Agrega un segundo administrador", d: `<p>Menú <b>Usuarios</b> → <b>Asignar un miembro nuevo</b>. Escribe el correo y el nombre de la persona y elige la función básica:</p><ul><li><b>Administrador:</b> acceso completo. Solo el dueño y una persona de confianza.</li><li><b>Estándar:</b> entra solo a lo que se le asigne.</li></ul><p>La función financiera es aparte: <b>Gestor financiero</b> (maneja pagos), <b>Analista financiero</b> (solo mira) o <b>Ninguna</b>.</p>` },
          { t: "Da a los demás la función Estándar", d: `<p>Después de <b>Siguiente</b>, en <b>Conceder acceso</b> eliges las cuentas y el nivel de acceso de esa persona, y terminas con <b>Guardar</b>. La invitación llega por correo; si no llega, en <b>Usuarios</b> está la opción <b>Volver a enviar solicitud</b>.</p>` },
          { t: "Si hay agencia, agrégala como socio", d: `<p>Pídele el <b>identificador de su Centro de negocios</b> y compártele la cuenta publicitaria desde la sección de socios. La cuenta la crea la óptica; la agencia solo recibe permiso.</p>` }
        ] },
        { fase: "4. Cuentas", pasos: [
          { t: "Revisa la cuenta publicitaria", d: `<p>En <b>Cuentas</b> → <b>Cuentas de anunciante</b> debe aparecer la que creaste al principio. Si no la creaste, usa <b>Añadir una cuenta de anunciante</b> → <b>Crear una nueva</b> (solo lo puede hacer un administrador).</p>` },
          { t: "Vincula la cuenta de TikTok de la óptica", d: `<p><b>Cuentas</b> → <b>Cuentas de TikTok</b> → <b>Añadir una cuenta de TikTok</b> → <b>Vincular una cuenta de TikTok existente</b> → <b>Enviar un código QR</b>.</p><ul><li>Elige el permiso <b>Publicar anuncios</b> y marca tanto las publicaciones existentes como publicar y gestionar videos nuevos: así podrás promocionar los videos que ya están en el perfil.</li><li>Abre TikTok en el celular con la cuenta de la óptica: <b>Perfil</b> → menú de las tres líneas → <b>Mi código QR</b> → ícono de escanear. Escanea el código y autoriza.</li></ul>` },
          { t: "Une la cuenta de TikTok con la cuenta publicitaria", d: `<p>En <b>Cuentas de TikTok</b>, haz clic en <b>Ver</b> → pestaña <b>Cuentas vinculadas</b> → <b>Vincular cuentas</b> → <b>Cuentas de anunciante</b>, y elige la de la óptica. Sin este paso, los anuncios no pueden salir con el nombre y la foto del perfil.</p>` },
          { t: "Agrega el medio de pago y anota los accesos", d: `<p>El pago se configura en la cuenta publicitaria, con la tarjeta del negocio. Anota el identificador del Centro de negocios, el correo con que se creó y quiénes son los dos administradores.</p>` }
        ] }
      ],
      fuentes: [
        ["Configurar un Centro de negocios", "https://ads.tiktok.com/help/article/create-tiktok-business-center?lang=es"],
        ["Añadir miembros", "https://ads.tiktok.com/help/article/add-users-tiktok-business-center?lang=es"],
        ["Crear cuentas publicitarias", "https://ads.tiktok.com/help/article/create-ad-accounts-in-business-center?lang=es"],
        ["Vincular una cuenta de TikTok", "https://ads.tiktok.com/help/article/how-to-request-tiktok-account-ad-delivery-permissions-in-business-center?lang=es"]
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: "linkedin", nombre: "LinkedIn", icono: "briefcase", prioridad: "Opcional",
      resumen: "El Business Manager de LinkedIn reúne la página de la óptica, las cuentas publicitarias y a las personas con acceso. Para una óptica con una sola página manejada por el dueño no es necesario; sirve cuando entra una agencia, cuando varias personas administran la página o cuando se paga publicidad para conseguir convenios con empresas.",
      fases: [
        { fase: "1. Antes de empezar", pasos: [
          { t: "Decide si lo necesitas", d: `<p>La publicidad en LinkedIn es bastante más cara que en Instagram y no llega al público general. Para una óptica solo se justifica para ofrecer <b>convenios a empresas</b>. Si no es el caso, basta la página (ver <a href="#canales">Otros canales</a>) y este paso puede esperar.</p>` },
          { t: "Revisa lo que hace falta", d: `<ul><li>Un <b>perfil personal de LinkedIn</b> del dueño y de cada persona que vaya a entrar.</li><li>La <b>página de LinkedIn</b> de {nombre} ya creada, con el dueño como superadministrador.</li><li>Un <b>correo de trabajo</b> de cada persona. No tiene que ser el mismo de su perfil.</li></ul>` }
        ] },
        { fase: "2. Crear el Business Manager", pasos: [
          { t: "Entra a linkedin.com/businessmanager/create", d: `<p>Con la sesión del dueño iniciada en LinkedIn.</p>` },
          { t: "Escribe el nombre y sube el logo", d: `<p>Nombre: <b>{nombre}</b>, tal como lo reconocería un tercero (una agencia lo buscará por ese nombre). El botón <b>Cargar</b> permite subir el logo; es opcional.</p>` },
          { t: "Indica el correo de trabajo", d: `<p>Todas las comunicaciones del Business Manager llegan a ese correo: usa el del negocio, uno que se revise.</p>` },
          { t: "Elige «Gestionar mi negocio» y crea", d: `<p>La otra opción, «Gestionar clientes u otros negocios», es para agencias. Termina con <b>Crear</b>.</p>` }
        ] },
        { fase: "3. Personas", pasos: [
          { t: "Invita primero a un segundo administrador", d: `<p>LinkedIn recomienda tener <b>al menos dos administradores</b> e invitarlos antes de agregar páginas o cuentas. Se invita con el correo de trabajo; la persona debe aceptar antes de poder asignarle algo.</p>` },
          { t: "Elige la función de cada persona", d: `<ul><li><b>Administrador:</b> todo. Agrega y quita personas, páginas, cuentas y socios.</li><li><b>Empleado:</b> trabaja en lo que se le asigne, sin acciones de administración.</li><li><b>Contratista:</b> igual que empleado, pensado para alguien externo (un freelance).</li></ul>` },
          { t: "Si hay agencia, crea una colaboración", d: `<p>Pídele el <b>ID de su Business Manager</b> (aparece arriba a la izquierda en el suyo) y compártele la página y la cuenta publicitaria desde la sección de colaboraciones. La óptica sigue siendo la dueña.</p>` }
        ] },
        { fase: "4. Página y cuenta publicitaria", pasos: [
          { t: "Agrega la página de la óptica", d: `<p>Menú <b>Páginas</b> → desplegable <b>Añadir página</b> → <b>Añadir página</b>. Búscala por nombre o por su dirección web, confirma los avisos y haz clic en <b>Enviar para solicitud</b>. Si quien lo hace es superadministrador de la página, queda agregada al instante.</p><p class="nota">Cada página puede pertenecer a un solo Business Manager.</p>` },
          { t: "Crea la cuenta publicitaria en el Administrador de campañas", d: `<p>La cuenta se crea en <b>linkedin.com/campaignmanager</b>: nombre, moneda y la página de {nombre} asociada. Elige bien la moneda, porque después no se cambia. Anota el <b>ID de la cuenta</b>, que aparece bajo su nombre, arriba a la izquierda.</p>` },
          { t: "Agrégala al Business Manager", d: `<p>Una cuenta nueva no se agrega sola. En el Business Manager: <b>Cuentas publicitarias</b> → desplegable de arriba a la derecha → <b>Reclamar propiedad (ID)</b> → escribe el ID → <b>Añadir</b> → <b>Entendido</b>. Si quien lo hace ya es gestor de esa cuenta, se aprueba de inmediato.</p>` },
          { t: "Asigna a las personas", d: `<p>Entra a la página o a la cuenta y usa <b>Añadir personas</b>. Para anunciar hacen falta <b>los dos accesos</b>: a la cuenta publicitaria y a la página.</p><ul><li>En la cuenta publicitaria: <b>Gestor de cuenta</b> (casi todo, menos el pago), <b>Administrador de campañas</b> o <b>Visualización</b>. Solo una persona puede ser <b>Administrador de facturación</b>: que sea el dueño.</li><li>En la página: <b>Administrador de contenido</b> para quien publica y <b>Anunciante de contenido patrocinado</b> para quien hace las campañas.</li></ul>` }
        ] }
      ],
      fuentes: [
        ["Primeros pasos con Business Manager", "https://www.linkedin.com/help/lms/answer/a723823?lang=es-ES"],
        ["Crear una cuenta de Business Manager", "https://www.linkedin.com/help/lms/answer/a726001?lang=es-ES"],
        ["Funciones y permisos", "https://www.linkedin.com/help/lms/answer/a420002?lang=es-ES"],
        ["Añadir páginas", "https://www.linkedin.com/help/lms/answer/a527728?lang=es-ES"],
        ["Añadir cuentas publicitarias", "https://www.linkedin.com/help/lms/answer/a416878?lang=es-ES"]
      ]
    }
  ];
})();
