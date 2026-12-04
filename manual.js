// ═══════════════════════════════════════════════════════════════════════
//  CRM Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  const admin = (typeof session !== 'undefined') && session?.isAdmin;

  const base = [
    { icon: '🧭', titulo: 'La barra de arriba', desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo, con tu local y tu nombre al lado. Tocando el nombre (Clientes ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista.', 'Al lado van las pestañas (Pedidos —con el botón «Nuevo pedido» adentro—, WhatsApp, Correo, Satisfacción, Clientes): son íconos; al pasar el mouse aparece el nombre, y la pestaña en la que estás queda marcada en blanco con su nombre. Cuando hay alertas, Pedidos se pone verde con el número.', 'A la derecha: el número de versión (si se pone amarillo, «Actualizar a vN», tocalo para cargar la nueva), 🔍 Buscar y 🔄 Actualizar.', 'En el celular: las pestañas, Buscar y Actualizar (si Pedidos tiene alertas, el ☰ muestra un puntito verde) están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual.', 'Para hablarle a Clodi (desde el 15-nov-2026): mantené apretado el micrófono (con el dedo, el mouse o la barra espaciadora) mientras hablás; aunque hagas pausas no se corta. Al soltarlo, la pregunta se manda sola. Si lo tocás y soltás enseguida, no manda nada; si no te escuchó, te avisa. En el iPhone y el iPad (desde el 18-nov-2026) el micrófono abre el teclado: se dicta con el 🎤 del teclado y se manda con retorno.', 'Clodi te lleva a otro módulo (desde el 19-nov-2026): si lo que preguntás se hace en otro lado (por ejemplo un traslado, que es de Stock), te muestra el botón «Ir a Stock →», que abre ese módulo en la pestaña justa. Si le decís «llevame a…», va sola. Si tenés un pedido a medio cargar en Nuevo pedido o un WhatsApp escrito sin mandar, no se va sola y el botón te pregunta antes de salir, para que no lo pierdas.', 'Listados con Clodi (desde el 24-nov-2026, solo la dirección): pedile una lista con tus palabras, por ejemplo «los 50 mejores clientes» o «los clientes que no vienen desde junio». Te muestra una tarjeta con los primeros renglones y tres botones: «Ver completo» (la tabla entera en otra ventana), «Excel» (baja el archivo) y «PDF» (para imprimir o guardar). El celular y el email de las clientas salen solo si los pedís.', 'Avisos de error (desde el 16-nov-2026): cuando algo falla (no se pudo guardar, no hay conexión, venció la sesión, falta un permiso) aparece arriba un cartel rojo que NO se cierra solo: lo leés y lo cerrás con la ✕. Está en castellano simple; si hace falta mostrarle a JP qué pasó, tocá «Ver detalle técnico (para soporte)». Si el mismo aviso se repite, se cuenta (×2, ×3). Desde el 16-nov también quedan fijos hasta tocar la ✕ los avisos de datos que faltan o están mal («Falta el celular», «Elegí una vendedora») y los de «🔒 No tenés permiso». Solo los avisos de que algo salió bien («Guardado», «Enviado») o de información se cierran solos.'] },
    {
      icon: '🔐', titulo: 'Entrar una sola vez',
      desc: 'La sesión se comparte entre todos los módulos del sistema.',
      pasos: [
        'En el Hub, con el ícono 👤 de arriba, ingresás con tu usuario y podés tildar "Confiar en esta computadora".',
        'Con eso tildado, entrás a todos los módulos de ese equipo sin volver a escribir la clave.',
        'En las computadoras de los locales, que usan varias personas, NO se tilda: cada módulo sigue pidiendo usuario y contraseña por separado.',
        'La sesión se cierra desde el Hub (👤 → Salir) y se cierra en todos los módulos. La computadora sigue marcada como de confianza hasta que lo apagues desde el Hub.',
        'Desde el 16-nov-2026, Clientes usa directamente la sesión del Hub de los administradores (no guarda una copia aparte): así abrir Clientes ya no puede cortar la sesión en los demás módulos. El botón Salir de Clientes, con esa sesión, cierra la sesión en todo el sistema (igual que Salir en el Hub).',
      ],
    },
    {
      icon: '🏢', titulo: 'La Oficina',
      desc: 'La Oficina entra con cualquiera de sus dos cuentas y puede mirar lo de todos los locales, pero solo opera como Oficina.',
      pasos: [
        'Para entrar: elegí Oficina, tocá tu cuenta (administracion@ en la PC de Marisa, claudiaadorno@ en la de Analía) y poné la contraseña. La PC se acuerda de la cuenta para la próxima vez.',
        'Desde la Oficina se VE todo: los pedidos, la satisfacción, los clientes y el WhatsApp de Unicenter y de Alcorta.',
        'Lo que NO se hace desde la Oficina es operar en nombre de un local: no se cargan ni se cambian pedidos de un local y no se les responde a sus clientes. Eso lo hacen las chicas de cada local. El sistema lo frena aunque se intente.',
        'Como Oficina sí se opera: los pedidos de la Oficina (venta online) se cargan, se avisan y se cambian como siempre.',
        'En Pedidos, arriba aparece "Pedidos de: Oficina · Unicenter · Alcorta · Todos los locales". En Oficina están los tuyos, con sus botones y sus alertas. Si elegís otro local ves sus pedidos sin botones (dice "Solo para mirar"); para volver a operar, tocá Oficina.',
        'En WhatsApp ves las charlas de todos los locales (arriba elegís cuál). Abajo de la charla de un local dice "desde acá se mira, no se responde", y abrirla no la marca como leída para las chicas del local. El número verde de la pestaña y los avisos son solo de lo que le toca a la Oficina.',
        'En Clientes ves los clientes de todos los locales, no solo los que compran en la Oficina. Satisfacción muestra las encuestas de todos los locales.',
        'La pestaña Admin sigue siendo solo de los administradores.',
        'Desde el 14-nov-2026, ver y operar otros locales sale del Hub (ver «Permisos del Hub»). Si JP deja «Ver pedidos y charlas de los otros locales» en Pide permiso, al elegir otro local en «Pedidos de:» aparece la ventana de autorización del Hub: lo autoriza alguien que lo tenga habilitado (hoy, un dueño) con la cara, desde el celu o con su clave, y vale hasta que volvés a Oficina.',
      ],
    },
    {
      icon: '🔑', titulo: 'Permisos del Hub',
      desc: 'Desde el 14-nov-2026, lo que cada cuenta puede hacer en Clientes lo maneja JP en el Hub → 👤 → Permisos. Cada función está Habilitada, Pide permiso u Oculta.',
      pasos: [
        'Habilitada: se usa como siempre.',
        'Oculta: no aparece. Si es una pestaña (Pedidos, WhatsApp, Correo, Clientes, Satisfacción), no se ve; si está Oculta la carga de pedidos, no aparece el botón «Nuevo pedido» dentro de Pedidos. Si es un botón (cambiar el estado, avisar, editar, borrar, responder por WhatsApp, etiquetas de la ficha, datos sacados de los chats), no está: la tarjeta o la charla se ve igual, para mirar.',
        'Pide permiso: se ve, pero al usarla aparece la ventana «Esto necesita autorización» del Hub (desde el 15-nov-2026, la misma en todos los módulos). Primero la cámara lee en segundo plano (no se ve la imagen, solo «Verificando…»): si quien puede autorizarlo está mirando a la compu, aparece «Autorizado por …» y listo. Si no está o no anda la cámara, tocás «📱 Pedir al celu o con clave»: aparece la lista de quienes pueden autorizar (primero los que están en el local según el reloj) y con «📱 Pedir a…» le llega un aviso al celular para Aceptar o Rechazar (se espera hasta 3 minutos). Si no tiene el celular a mano, pone ahí mismo su mail y su clave personales.',
        'Autoriza quien tiene esa función habilitada en el Hub y ese local (en Clientes, las encargadas con su legajo) o un dueño. Nunca la cuenta del local o de la oficina, ni uno mismo. Cada autorización sirve para UNA sola operación (lo decidió JP el 15-nov-2026, igual que en Tesorería): ese pedido, esa charla, esa ficha o esa sugerencia; al cargar un pedido, esos artículos; al analizar chats, esos archivos. Para otra cosa hay que pedirla de nuevo. Vence a los 10 minutos si no se usa. La operación queda hecha con la cuenta del local (no hace falta que quien autoriza abra su sesión) y en el Hub queda quién autorizó, cómo (cara, celu o clave) y para qué.',
        'Si es algo de mirar (una pestaña, o los pedidos de otro local), se autoriza al entrar y vale hasta que cambiás de pestaña o volvés a tu local.',
        'Al cargar o editar un pedido, el permiso se pide recién al tocar Guardar, cuando el formulario ya está completo.',
        'Borrar un pedido: lo autoriza la encargada del local o un administrador (con la misma ventana), y además tiene que tener «Borrar un pedido» habilitado en el Hub.',
        'Si tu usuario tiene varios locales en el Hub, al entrar te pregunta en cuál estás trabajando. Lo cambiás tocando el nombre del local, arriba.',
        'Ver y operar en otros locales también sale del Hub. Hoy la Oficina ve todo y opera solo como Oficina (ver «La Oficina»).',
        'El sistema lo controla también por detrás: aunque alguien quiera saltearse la pantalla, la base no deja grabar lo que esa cuenta no tiene habilitado. Lo mismo al mandar un WhatsApp.',
        'La pestaña Admin (estadísticas, bot, números) sigue siendo solo de los administradores. Adentro, «Analizar» y «Generar ahora» de Chats tienen su propio permiso porque gastan IA.',
        'Apartados (desde el 15-nov-2026): en Hub → Permisos → Perfiles, JP puede apagar un apartado entero de Clientes para un perfil: Clientas, Pedidos, WhatsApp, Otros locales o Administración. Lo de ese apartado queda Oculto para ese perfil.',
        'Dueños con «vista» (hoy Clau): siguen siendo administradores y pueden hacer y autorizar todo, pero en Clientes ven solo los apartados que JP les deja prendidos. Se esconden las pestañas y, dentro de Admin, las vistas de esos apartados: Resumen y Métricas son de Administración; Clientes 360° y Cumpleaños, de Clientas; Bot WhatsApp, de WhatsApp; Chats y Números, de Administración. Si no le queda ninguna vista, la pestaña Admin no aparece. JP ve todo, como siempre.',
        '«Ver como» (desde el 16-nov-2026, solo JP): desde el Hub, JP puede entrar a Clientes viendo lo que ve otra cuenta, para revisar qué ve y qué permisos tiene. Es SOLO PARA MIRAR: arriba aparece el cartel «Viendo como … · solo lectura» con el botón Salir. No se graba nada, no se piden permisos ni quién lo hace, no sale ningún WhatsApp (ni por el número del sistema ni abriendo WhatsApp o el mail) y no se marcan charlas como leídas. Al tocar algo que grabaría: si esa cuenta lo tiene Habilitado, lo avisa; si le pediría permiso, se abre igual la ventana de autorización del Hub, en solo lectura, con la lista real de quién podría autorizarlo (sin cámara: «Pedir a…» y «Autorizar con clave» solo muestran un cartel) y, al cerrarla, no se hace nada. Clodi, las fotos de las charlas y el estado de los números (Admin › Números) no cargan en ese modo. «Salir» vuelve al Hub con la cuenta de JP.',
        'Si un día el Hub no contesta, Clientes sigue funcionando como antes del 14-nov y la base sigue controlando.',
      ],
    },
    {
      icon: '📷', titulo: 'Registra quién lo hizo',
      desc: 'Desde el 14-nov-2026 JP puede marcar en el Hub qué funciones de Clientes anotan quién las hizo.',
      pasos: [
        'Si JP marcó una función con 📷 Registra quién en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo.',
        'Desde el 15-nov-2026 el reconocimiento por cara está prendido: con la cuenta del local la cámara te lee la cara en segundo plano, sin abrir ninguna ventana (avisa «Anotado: …») y sigue sola. Si no te reconoce o todavía no tenés la cara grabada, aparece la lista con los nombres de la gente del local: tocás el tuyo y sigue. Si venís de otro local, tocá «Ver todos los locales». En las compus que tienen el fichador por cámara (desde el 16-nov-2026): cuando el sistema necesita la cámara para ver quién sos o para autorizar, le pide al fichador que la suelte un momento y después se la devuelve sola; tarda uno o dos segundos más. Si igual dice que la cámara está ocupada, pausá el fichador desde su ícono al lado del reloj y probá de nuevo.',
        'Si cerrás esa ventana o tocás Cancelar, la operación no se hace: no se carga, no se cambia y no se manda nada.',
        'Puede pasar en: cargar un pedido; cambiar su estado, marcarlo listo, avisar a la clienta (por el número del local o con un mensaje armado), editarlo y borrarlo; responder por WhatsApp, descartar una sugerencia del bot o pausarlo; corregir la ficha de una clienta (etiquetas, celular); aceptar o rechazar los datos sacados de los chats; y, en Admin, configurar el bot, aplicar el nombre nuevo de un número (Admin › Números, con el PIN), conectar el número de siempre de un local, analizar chats exportados y generar el informe en el momento (Admin › Chats). Lo de Admin lo usa un administrador con su usuario, así que se anota solo, sin ventana (el PIN nunca queda en el registro).',
        'En WhatsApp no se pregunta dos veces: queda anotada la persona de «¿Quién responde?» (si la reconoció la cámara, queda «📷 por la cara»). Lo mismo al cargar un pedido desde una charla. Si te pregunta en otro paso (por ejemplo al responder desde la tarjeta del pedido), quedás como «¿Quién responde?» los 10 minutos.',
        'Para no llenar el registro, si la misma persona responde varios mensajes en la misma charla, se anota una vez cada 10 minutos.',
        'Al borrar un pedido, primero autoriza la encargada o un administrador y después se anota quién lo está borrando. Lo mismo con cualquier función que esté en «Pide permiso»: se anota a quien la usa, después de que autorizaron.',
        'La foto nunca se guarda: queda solo quién fue, cuándo, con qué cuenta y qué hizo. JP lo ve en el Hub → Permisos → Registro.',
      ],
    },
    {
      icon: '🧭', titulo: 'Cómo se navega',
      desc: 'La barra de arriba tiene, en orden, Pedidos (con las Alertas y el botón «Nuevo pedido» arriba de todo), WhatsApp, Correo y Satisfacción.',
      pasos: [
        'Al entrar, el CRM abre en Pedidos (hasta el 24-nov-2026 abría en Nuevo pedido). Arriba de todo, en el mismo renglón, están el botón oscuro «+ Nuevo pedido» y la barra verde de Alertas, mitad y mitad; si no hay alertas, «+ Nuevo pedido» ocupa todo el ancho.',
        'Desde el 24-nov-2026 Nuevo ya no es una pestaña aparte: «+ Nuevo pedido» abre el formulario en una ventana encima de lo que estás mirando, sin salir de ahí. Al guardar, o al cerrarla con la ✕, seguís donde estabas. El atajo de teclado N también la abre, desde cualquier pestaña.',
        'Cuando hay algo para hacer, la pestaña Pedidos se pone toda en verde con el número de alertas. Si está gris, no hay nada. Ese mismo número aparece en rojo sobre el ícono de la ventana en la barra de tareas (y en el ícono de la app en el celular), aunque la tengas minimizada.',
        'Desde el 4-nov-2026 Alertas ya no es una pestaña aparte: está arriba de todo dentro de Pedidos. La pestaña Hoy tampoco existe (26-oct-2026).',
        'Los botones tienen movimiento: al tocarlos rebotan y sale una onda desde donde tocaste, así te das cuenta de que tomó el toque. Con el mouse, además, se agrandan un poco al pasar por encima. En las alertas, el botón principal late suave para que se vea qué conviene hacer.',
      ],
    },
    {
      icon: '➕', titulo: 'Nuevo pedido',
      desc: 'Cargar el encargo de una clienta cuando no hay stock o hay que traerlo.',
      pasos: [
        'Clodi te lo puede dejar preparado: decile, por ejemplo, «cargame un pedido para María García, DNI 30111222, celular 1155667788, del artículo 12345». Abre Nuevo pedido y completa lo que le dijiste; si de un artículo hay varios parecidos, deja la búsqueda abierta para que elijas. Nada se guarda hasta que tocás Enviar en la tarjeta de Clodi (o «Guardar pedido»): ahí te reconoce la cámara y sale la confirmación a la clienta, como siempre.',
        'Dónde está (desde el 24-nov-2026): en Pedidos, el botón oscuro «+ Nuevo pedido» de arriba de todo, al lado de la barra verde de Alertas. Se abre en una ventana encima de la lista, sin salir de donde estás. Si la cerrás con la ✕ sin guardar, lo que cargaste queda para cuando la vuelvas a abrir. Al guardar, la ventana se cierra sola y seguís en Pedidos. Con el teclado: N la abre, Ctrl+Enter guarda y Esc la cierra (si no estás escribiendo en un casillero).',
        'Quién lo carga (desde el 19-nov-2026): ya no se elige la vendedora. Al tocar «Guardar pedido», la cámara te reconoce en segundo plano (aparece «Un momento…» y después tu nombre) y el pedido queda a tu nombre. Si no te reconoce o no hay cámara, tocás tu nombre en la lista; si venís de otro local, «Ver todos los locales». Si entraste con tu usuario, queda a tu nombre sin cámara. Cada pedido se reconoce de nuevo: si el siguiente lo carga otra persona, queda a nombre de ella.',
        'Cargá el DNI o CUIT: si la clienta ya compró alguna vez, el sistema la detecta solo y completa sus datos.',
        'Dar de alta (agendar) una clienta nueva: no hay un alta suelta. La clienta queda registrada cuando le cargás un pedido acá con su DNI: si no estaba, se da de alta sola en Dragonfish en unos 15 minutos (en la tarjeta dice «⏳ Dragon» hasta que entra). Si te pasó sus datos por WhatsApp, también se confirma desde Alertas › «Clientes con datos para confirmar». Ojo: si el DNI que ponés ya es de una clienta, el formulario se completa con los datos de su ficha (nombre, celular, mail); revisalos antes de guardar y, si no es ella, corregí el DNI.',
        'El celular cargalo con la característica: 11 y los 8 números (sin el 0 ni el 15). Si lo ponés como 15 + 8 números, o solo los 8, el sistema le agrega el 11 solo al salir del casillero: es de Buenos Aires. Si es de otra ciudad, poné su característica.',
        'Agregá los artículos buscando por descripción o SKU. Al lado de cada código ves el stock vivo de cada local: A = Alcorta, U = Unicenter, O = Oficina (verde si hay).',
        'Anotá seña si dejó, y cualquier aclaración en las notas.',
        'El pedido arranca en estado "Pendiente".',
        'Al guardar, a la clienta le llega la confirmación del pedido ("registramos tu pedido de…, te avisamos apenas esté disponible"). Si tu local tiene el WhatsApp conectado al sistema, sale sola desde el número del sistema (no se abre tu WhatsApp) y ves "Confirmación enviada"; si algo falla, te ofrece mandarla desde el WhatsApp del local. Si tu local no está conectado, se abre el WhatsApp del local con el mensaje escrito, como siempre.',
        'Los mensajes de WhatsApp que arma el sistema (la confirmación del pedido y el aviso de que llegó) usan el primer nombre de la clienta con mayúscula inicial ("Hola Karina!", no "Hola KARINA!") y el artículo en minúscula y con tildes ("el juego de sábanas Paris queen"), aunque en el sistema esté todo en mayúsculas. Si escribiste la descripción a mano, sale tal cual.',
        'Si tu local tiene el WhatsApp conectado al sistema, vas a ver el botón verde "Enviar aviso": manda el mensaje desde el número del local y marca Avisado solo. Cuando el cliente responde, el pedido pasa a "Respondió" automáticamente y ves su mensaje en la tarjeta, junto con ✓✓ entregado / leído.',
        'Con el aviso mandado por el sistema, vos solo cargás el pedido y mandás el primer aviso: lo demás es automático. Si la clienta contesta, pasa a Respondió. Si no contesta, a las 48 horas le llega un recontacto, 48 horas después otro y, si sigue sin contestar 48 horas más, el pedido pasa a No contestó. Los recontactos salen entre las 10 y las 20, nunca de noche. Ya no hace falta cargar si respondió.',
        'Si el DNI no tenía ficha, el pedido muestra "⏳ Dragon": el cliente se da de alta solo en Dragonfish desde Oficina (cada 15 min) y pasa a "✔ Dragon". No hace falta cargarlo a mano.',
      ],
    },
    {
      icon: '📦', titulo: 'Pedidos',
      desc: 'Arriba, las Alertas en verde; abajo, el listado del resto de los pedidos con el circuito de estados.',
      pasos: [
        'Si hay alertas, arriba de todo aparece la barra verde "Alertas" con el número y abajo sus tarjetas (ver Alertas). Debajo dice "Los demás pedidos": ahí están los filtros y el resto. Un pedido que tiene una alerta se ve solo arriba; si el filtro elegido tiene alguno, te lo avisa ("1 pedido de este filtro está arriba, en Alertas").',
        'Cuando abrís el chat de WhatsApp de un pedido Avisado y volvés al CRM, aparece abajo "¿Respondió?": tocás Sí, No o Después y listo. No hace falta entrar al pedido para cargar la respuesta.',
        'El circuito es: Pendiente → Listo para avisar → Avisado → Respondió / No contestó → Completado o Cancelado.',
        'Para corregir un pedido tocá el lápiz ✎ de la tarjeta. Abajo de todo está "🗑 Eliminar pedido": borrar un pedido lo autoriza la encargada del local o un administrador. Desde el 15-nov-2026 se abre la ventana de autorización del Hub: la encargada mira a la cámara, o le llega un aviso al celular para aceptar, o pone ahí su mail y su clave personales (ver «Permisos del Hub»). La cuenta del local o de la oficina no alcanza, y la encargada de otro local tampoco; además tiene que tener «Borrar un pedido» habilitado en el Hub. Esa ventana ya es la confirmación: el pedido se borra definitivamente y en el historial queda quién lo autorizó. Un administrador (o la encargada entrando con su usuario) lo borra directo, con dos confirmaciones.',
        'Los botones de cada pedido son solo íconos: dejá el mouse encima (o mantené apretado en el celular) y te dice qué hace. El más grande y de color es la acción principal de ese estado: avisar, marcar que respondió o que ya retiró. El verde siempre es WhatsApp.',
        'Cuando llega la mercadería, pasá el pedido a "Listo para avisar".',
        'El botón de WhatsApp arma el mensaje solo, con la plantilla que corresponde al estado.',
        'Desde el 25-nov-2026, con el número del local conectado al sistema, todos los botones de WhatsApp del CRM llevan a la pestaña WhatsApp: abren la charla de esa clienta con el mensaje ya escrito en el cuadro, listo para revisar y mandar con Enter. Pasa con el de abrir el chat del pedido, el de cumpleaños, el de la ficha de la clienta y las plantillas armadas. Ya no abren Edge ni WhatsApp Web. Si pasaron más de 24 horas desde el último mensaje de la clienta (o nunca le escribió al número del local), WhatsApp no deja escribirle desde acá: abajo de la charla aparece el mensaje que ibas a mandar, con «Copiarlo», para mandarlo desde el celular del local. Los avisos de "ya llegó" y de recontacto salen igual, con el botón verde de enviar del pedido.',
        'Al avisar, marcá "Avisado" — si en 60 minutos no hay respuesta, el sistema te lo recuerda solo.',
        'Filtrá por vendedora, estado o etiquetas para encontrar rápido lo que buscás.',
        'Si el local tiene el WhatsApp conectado, en la tarjeta aparece "💬 WhatsApp" con toda la conversación: tocalo para abrirla. Mientras el cliente escribió en las últimas 24 h podés contestarle ahí mismo desde el número del local (Ctrl+Enter envía). Pasadas las 24 h solo se puede mandar la plantilla de recontacto.',
        '¿Quién responde? (desde el 13-nov-2026): como la compu entra con el usuario del local, la primera vez que mandás un mensaje por WhatsApp el sistema pregunta quién sos. Desde el 15-nov-2026 la cámara te lee la cara en segundo plano, sin abrir ninguna ventana: aparece «Un momento…» y después «Responde: Soraya» (hay que tener la cara grabada en el Hub). Si en unos segundos no te reconoce o no hay cámara, elegís tu nombre de la lista del equipo (con un puntito verde las que están en el local ahora). Tu nombre sale como te conocen todos, el mismo que en los pedidos (desde el 19-nov-2026), aunque en el legajo figure primero otro nombre. Queda 10 minutos: abajo de la charla dice "Respondés como Soraya (8 min más) · Cambiar". Los mensajes salen firmados con tu nombre y la charla queda "la sigue Soraya".',
        'Cuando Clodi pasa una consulta al local, en la charla aparece el botón "🙋 Tomar la consulta". Al tocarlo te pregunta quién sos (cara o lista) y le manda solo a la clienta un saludo: "¡Hola! Soy Soraya, de Claudia Adorno Unicenter. Ya vi tu consulta y te sigo yo por acá 🙂". Después aparece el cuadro para escribirle vos; Clodi se queda callado en esa charla.',
        'Si Clodi pasó una consulta al local y nadie la toma en 20 minutos (con el local abierto), a las encargadas les llega la notificación "⏰ Nadie tomó la consulta de … (hace 20 min)"; al tocarla se abre esa charla. No llega si alguien ya le contestó, desde el módulo o desde el celular (desde el 24-nov-2026). Si a la hora sigue sin respuesta, llega un segundo aviso, "⏰ Sigue sin respuesta la consulta de …", a las encargadas y a las que están trabajando en el local en ese momento (desde el 1-dic-2026).',
        'Todos los días a las 10:05 llega "☀️ N consultas quedaron sin responder", con las que Clodi pasó al local y que todavía nadie contestó, de los últimos 7 días (hasta el 1-dic-2026 eran solo las últimas 24 horas). Esas charlas siguen marcadas "para atender" en la pestaña WhatsApp durante esos 7 días, aunque la clienta no vuelva a escribir: contestale (si pasaron más de 24 horas, con «Mandar por WhatsApp Web» o desde el celular del local) o, si no hace falta, devolvésela al bot con el ✓. Conviene arrancar el día por ahí.',
        'Si una clienta le avisa a Clodi que ya no necesita su pedido (lo consiguió en otro lado, se arrepintió) o que ya lo retiró, Clodi le agradece y no te pasa la charla (no hace falta escribirle). Te llega "🗑 … ya no necesita su pedido" o "✅ … dice que ya retiró su pedido": entrá al pedido y marcalo Cancelado o Completado, así dejan de salir los avisos automáticos de ese pedido (desde el 1-dic-2026).',
        'Si la clienta nombra a alguien del equipo con un apodo o el nombre cortado ("la Andre", "la Sori"), Clodi le pregunta primero si se refiere a esa persona ("te referís a Andrea?") y recién cuando confirma le avisa a ella.',
        'Si el bot del local está en "Sugiere respuestas", cuando el cliente escribe te deja una "respuesta sugerida" en la tarjeta y en Alertas: ✓ la mandás tal cual, ✎ la corregís antes de mandarla o ✗ la descartás; nada sale sin que alguien lo apruebe. Si está en "Responde solo", el bot (Clodi, la asistente virtual) contesta directo y vos ves toda la charla en "💬 WhatsApp".',
        'Cuando la clienta necesita a una persona (lo pide, tiene una queja o un cambio, quiere reservar, o el bot no sabe la respuesta), el bot le avisa "dame un segundo que busco a alguno de los chicos del local" (si el local está cerrado, que le escriben apenas abra) y a las que están trabajando en el local en ese momento (según las fichadas del reloj) y a la encargada les llega al celular la notificación "💬 Nombre necesita una persona", que abre la charla directo. Contestale vos desde la pestaña WhatsApp. Si nadie del local le escribe en 3 horas, el bot la vuelve a atender solo (y le pide disculpas si reclama).',
        'Lo que el bot nunca hace: decir precios (pasa el link de la web, ahí está el precio), ofrecer reservar o guardar un producto (si la clienta lo pide, le cuenta lo de la seña y te la pasa; desde el 2-dic-2026 la seña es solo para algo nuevo sin pagar: si es un cambio, algo ya pagado, su propio pedido o algo que quiere sumar para llevarse con su pedido, no habla de seña y te pasa la charla para que se lo separes) ni confirmar stock sin mirar el sistema (dice "según el sistema hoy lo tenemos", le ofrece que ustedes lo confirmen y la invita a pasar por el local). Tampoco dice «no lo tenemos» ni «no lo encuentro» (desde el 1-dic-2026): además de la web mira el stock del local, así que lo que está en el local y no en la web (toallones, batas, ceniceros, alfombras de baño…) lo ve; si no aparece en ningún lado, le dice que se lo consulta a ustedes y te pasa la charla. Si pide fotos de algo que no está en la web, te la pasa para que se las mandes. Si pregunta por un pedido que no figura con su celular, no le dice «no figura a tu nombre»: te la pasa, porque puede estar cargado con otro número. Audios, videos y archivos no los puede ver: te los pasa. Si un mensaje le llega cortado (a veces WhatsApp no lo entrega), le pide a la clienta que lo mande de nuevo; si le vuelve a pasar, te la pasa. Si una clienta dice que algo llegó roto o con un defecto, le pide una foto o un video del daño y la foto del ticket o la factura, y te pasa la charla; cuando llega ese video, le agradece y te la pasa (no le dice que no lo puede ver). Datos de la clienta (desde el 1-dic-2026, con mucho tacto, porque el DNI pone a la defensiva): los pide solo cuando quiere comprar, encargar o reservar algo nuevo, y siempre con una excusa a favor de ella («para dejarlo anotado a tu nombre, me pasás nombre y apellido?»); el DNI, como mucho, opcional («si querés»). Nunca se los pide si solo consulta, si ya tiene un pedido cargado, si pregunta por su pedido o lo cancela, si pide hablar con una persona, por una factura ni en una queja. Si pregunta para qué o no quiere, le explica en una frase y no insiste.',
        'Si la clienta pregunta por algo que hoy no hay en el local, el bot le ofrece anotarla y, si dice que sí, carga solo el pedido "Avisar cuando ingrese" a su nombre (vendedora "Clodi (WhatsApp)") y te llega la notificación "🆕 Clodi anotó un pedido". Revisalo como cualquier pedido: si en la nota dice "completar DNI" o "sin código de Dragonfish", completalo vos. Cuando llega la mercadería se avisa igual que siempre.',
        'El bot sabe quién está trabajando ahora en el local (por el reloj de fichadas y los turnos). Si la clienta pregunta "¿está Soraya?", le dice si está o no (sin dar horarios). Si pide que la atienda una vendedora en particular, el aviso le llega solo a esa vendedora ("💬 … quiere que la atiendas vos"); si esa vendedora no está ahora, le llega igual y también al local, para que alguien la atienda. Si pregunta por alguien que no trabaja en ese local, le dice que no la ubica en el equipo (capaz la atendió en el otro local) y le ofrece que la ayude alguno de los chicos. Si una clienta felicita a alguien del equipo, Clodi le agradece y le hace llegar el mensaje a esa persona (le llega el aviso a ella). Si el mensaje es para alguien del equipo por su nombre o sigue algo que ya hablaron («Hola Adrián!», «recién hablamos por teléfono»), Clodi no le resuelve el tema ni le manda productos: le dice que se lo pasa a esa persona y el aviso le llega a ella (desde el 2-dic-2026).',
        'Otras cosas del bot: si preguntan por envíos o compras online, le pasa el WhatsApp de administración (no te la pasa a vos). Si la clienta pregunta si le guardan un pedido que ya llegó, no le habla de seña (no es una reserva): te la pasa para que le confirmes hasta cuándo. Si no está exactamente lo que busca, le ofrece lo más parecido de la web antes de pasártela (por ejemplo, para algo con aroma, la línea Spa). Si del otro lado hay un sistema automático, el bot de otra empresa o alguien de adentro (la Oficina, el depósito, otro local), Clodi no le contesta nada y te pasa la charla una sola vez, con el aviso «🤖 Mensaje automático o de adentro: Clodi no le contesta» (desde el 2-dic-2026); si es un número que escribe seguido, sumalo a Números sin Clodi. Y en una charla que ya te pasó, si Clodi ya le contestó y la clienta solo agradece o confirma («perfecto», «dale»), no le vuelve a escribir.',
        'Si aprobás o corregís la sugerencia, el bot sigue atendiendo esa conversación. Si escribís vos un mensaje propio, el bot se corre durante 12 horas para no pisarte; con el ✓ del recuadro "bot en pausa" se lo devolvés antes. Pero si la clienta vuelve a escribir y en 20 minutos nadie del local le contesta, Clodi la retoma para que no quede sola (desde el 1-dic-2026): resuelve lo que puede y, si era algo que estabas viendo vos, le dice que ya te avisa y te llega la notificación «💬 … sigue esperando tu respuesta».',
      ],
    },
    {
      icon: '💬', titulo: 'WhatsApp',
      desc: 'Todas las charlas del número del local en el sistema (el del bot), tengan o no un pedido. Funciona como el WhatsApp Web.',
      pasos: [
        'A la izquierda está la lista de charlas, la más nueva arriba. El número verde son los mensajes que nadie del local leyó todavía. Las que necesitan a una persona aparecen primero y con la cara en amarillo: "para atender", "sugerencia" (el bot dejó una respuesta para aprobar) o "pasada al local" (el bot la derivó).',
        'Cuando hay una charla para atender, la pestaña WhatsApp se pone verde con el número (cuenta las de las últimas 24 horas) y suma en el número rojo del ícono de la ventana. Arriba de la lista podés filtrar Todas, Para atender o Sin leer, y buscar por nombre o celular.',
        'Aviso cuando entra una charla para atender: en la PC del local suena un aviso y sale un cartel abajo, aunque estés en otra pestaña del CRM. Si tocás "🔔 Activar avisos en esta PC" (arriba de la lista, una sola vez por PC) y le das Permitir, también aparece la notificación de Windows aunque el CRM esté minimizado; tocándola se abre la charla.',
        'Sonidos (desde el 25-nov-2026): desde el 2-dic-2026 el WhatsApp suena en un solo caso: cuando Clodi pasa una charla al local para que la atienda una persona. Ese aviso es fuerte y se repite tres veces, para que no se pierda. Los demás WhatsApp que llegan ya no suenan (los contesta Clodi): solo sale abajo un cartel con quién escribió. Si estás mirando esa charla, no suena. Los mails nuevos también suenan (ver Correo). Con la campanita que está arriba de la lista, al lado de «Todas / Para atender / Sin leer», lo prendés o apagás en esa PC: 🔔 en verde es prendido, 🔕 es apagado. Si la PC recién se prendió, hacé un clic en el CRM: el navegador no deja sonar hasta el primer clic.',
        'Al celular les llega la notificación a las que están trabajando en el local en ese momento (el sistema lo sabe por las fichadas del reloj, y si todavía no fichó, por el turno) y a la encargada. Para recibirla hay que tener activadas las notificaciones en RRHH, Stock o Ventas. Tocándola se abre la charla directo.',
        'Tocá una charla para verla entera: lo que escribió la clienta (blanco), lo que contestó Clodi, el bot (violeta), y lo que mandaron ustedes (verde), con ✓ enviado, ✓✓ entregado y ✓✓ leído.',
        'Para contestar escribí abajo y apretá Enter (Shift+Enter para bajar de renglón). Sale desde el número del local. WhatsApp solo deja escribir libre hasta 24 horas después del último mensaje de la clienta; pasado ese tiempo el cuadro se cierra hasta que ella vuelva a escribir.',
        'Mandar por WhatsApp Web (desde el 30-nov-2026, en las compus del local que tienen instalado el complemento de Claudia Adorno): cuando pasaron las 24 horas, abajo de la charla aparece un cuadro con el botón «Mandar por WhatsApp Web». Escribí el mensaje y apretá Enter: se abre una ventana chica y blanca, en el medio de la pantalla, con un cartel que muestra tu mensaje y dice «Apretá Enter para mandar el mensaje». No se ve nada de WhatsApp. Apretás Enter, dice «Mensaje enviado ✓» y se cierra sola. Si querés cambiar el texto, cerrá la ventana y corregilo en el cuadro del CRM. Desde la versión 1.1 del complemento también se pueden mandar fotos y archivos por ahí: los adjuntás con el clip, pegándolos con Ctrl+V o arrastrándolos a la charla, igual que siempre; en la ventanita el cartel muestra el nombre de cada archivo y con Enter sale todo junto. Desde la versión 1.2 del complemento ya no hace falta el segundo Enter: tocás «Mandar por WhatsApp Web» (o Enter en el cuadro), la ventanita se abre, dice «Mandando el mensaje…», lo manda sola y se cierra. Ojo: sale tal cual lo escribiste, así que revisalo antes de tocar el botón. Si alguna vez la ventanita se queda en «Apretá Enter para mandar el mensaje», apretá Enter y sale como antes. Desde la versión 1.3 del complemento la ventanita ni se ve: tocás «Mandar por WhatsApp Web», el sistema avisa «Mandando por WhatsApp Web…», el botón queda apagado unos segundos y después avisa «Mensaje enviado por WhatsApp Web»; recién ahí se limpia el cuadro. La ventanita solo aparece si hace falta que hagas algo (escanear el código con el celular del local, apretar Enter porque no salió solo) o si a los 15 segundos el mensaje no salió. Si avisa «El mensaje no salió», lo que escribiste sigue en el cuadro: probá de nuevo. Sale desde el WhatsApp del local. Ojo: mandar el mensaje no reabre la charla; se reabre cuando la otra persona contesta, y ahí seguís escribiendo desde acá como siempre. Sirve sobre todo para los mensajes internos (Oficina, el otro local, proveedores de la casa). Si el botón no aparece es porque esa compu no tiene el complemento, o porque la charla es de otro local: en ese caso se manda desde el celular del local. En la charla, los links de los mensajes se ven en azul y se abren con un toque en otra pestaña; los archivos (por ejemplo el PDF de la factura) aparecen en un recuadro que se toca para abrirlos; y los mensajes que llevan botones, como la encuesta que va con el comprobante, muestran los botones abajo del texto igual que en WhatsApp (son solo para verlos: los toca la clienta desde su celular).',
        'Nueva charla (desde el 30-nov-2026, en las mismas compus con el complemento): para escribirle a un número que todavía no está en la lista, escribí el celular con característica (por ejemplo 11 5555-4444) en el buscador de charlas. Si ese número no tiene charla, arriba de la lista aparece «＋ Nueva charla» con el número: tocala o apretá Enter. Se abre la charla vacía con el cuadro «Mandar por WhatsApp Web»: escribís, Enter, y sale por la ventanita blanca. Cuando la persona contesta, la charla aparece en la lista y seguís desde acá. Si el número ya tenía charla, se abre esa. El texto del cuadro se limpia solo al cerrarse la ventanita.',
        'Fotos y archivos (desde el 25-nov-2026): para mandarle una foto, un video o un archivo a la clienta, arrastralo desde la compu a la charla, pegalo en el cuadro con Ctrl+V (una captura, una foto copiada de la web o un archivo copiado en la carpeta) o elegilo con el clip 📎 que está al lado del cuadro. Se pueden poner varios a la vez (hasta 10). Arriba del cuadro aparecen los que están listos para mandar; con la ✗ sacás el que no va. Lo que escribas va como texto del primero (es opcional) y con Enter salen desde el número del local, uno por uno. Un archivo tarda unos segundos: mientras tanto abajo dice «📤 Mandando…» y no se puede volver a mandar, así no le llega dos veces a la clienta; esperá a que termine. Se pueden mandar fotos, videos MP4 y archivos PDF, Word, Excel, PowerPoint y de texto, de hasta 16 MB cada uno; las fotos el sistema las achica para que lleguen rápido. Igual que el texto, se pueden mandar solo hasta 24 horas después del último mensaje de la clienta. Si copiás celdas de Excel o texto de Word y lo pegás en el cuadro, se pega el texto, no una imagen.',
        'Si hay una respuesta sugerida por el bot: ✓ la mandás tal cual, ✎ la corregís en el cuadro antes de mandarla o ✗ la descartás.',
        'Clodi te puede dejar un mensaje escrito sin mandarlo: decile «escribile a María García que ya llegó su pedido». Abre la charla y pone el texto en el cuadro; lo revisás y lo mandás vos con Enter. Clodi nunca lo manda sola. Si hay varias clientas con ese nombre te pide el apellido o el celular, y si en esa charla ya hay algo escrito sin mandar no lo pisa.',
        'Si la clienta te encarga algo, tocá el botón de pedido que está a la izquierda del cuadro de escribir: se abre Nuevo pedido encima de la charla con sus datos ya cargados (nombre, DNI, celular y mail, si los tenemos). Elegís el artículo y guardás: el pedido queda a nombre de quien responde la charla (si todavía no hay nadie, te reconoce la cámara o elegís tu nombre, y quedás respondiendo la charla). El pedido queda en el local de la charla y en el cuadro queda escrita la confirmación para la clienta: revisala y mandala con Enter. Con la ✗ de arriba cerrás sin guardar.',
        'Arriba a la derecha de la charla ves qué hace el bot ahí: con ✗ lo pausás y la seguís vos; con ✓ se la devolvés al bot. Si escribís un mensaje propio, el bot se corre solo durante 12 horas. Si la clienta vuelve a escribir y en 20 minutos nadie le contesta (ni desde acá ni desde el celular), Clodi la retoma: contesta lo que puede y, si es algo que estabas viendo vos, le avisa que ya te lo pasa y te llega «💬 … sigue esperando tu respuesta» (desde el 1-dic-2026).',
        'Sugerencias para el bot (desde el 1-dic-2026): al lado del recuadro del bot está el botón «💡 Sugerencias». Si Clodi contestó algo que no te gustó (un dato mal, no entendió, lo dijo raro, te la pasó sin necesidad), tocalo. Arriba elegís sobre qué respuesta es (salen las últimas 4 de Clodi en esa charla, o «En general») y abajo escribís qué estuvo mal o cómo lo habrías dicho vos. Tocá «Guardar sugerencia». La clienta no ve nada. Todas las semanas se juntan las sugerencias de los dos locales y se usan para mejorar al bot.',
        'Nota de la charla (desde el 4-dic-2026): arriba de la charla tocá «📝 Nota» y escribí lo que hay que recordar de esa persona (por ejemplo «mandarle la SMINI cuando entre»). Queda en la pastilla amarilla de arriba y debajo del nombre en la lista de charlas, y el buscador también la encuentra. La ve todo el local; la clienta no la ve. Usala en vez de escribir esas cosas en el nombre del contacto: el nombre va solo con nombre y apellido. Para cambiarla tocá la pastilla; para sacarla, dejá el cuadro vacío y guardá. Clodi no la lee ni la cambia.',
        'Agendar el contacto en el celular del local (desde el 3-dic-2026): cuando te escribe un número que no está agendado (por ejemplo «Hola, soy Martín»), arriba de la charla tocá «📇 Agendar», escribí el nombre y apellido y tocá «Agendar». Con DNI (desde el 4-dic-2026): si la persona te pasa el DNI, escribilo en el primer casillero. Si ya es cliente, te trae solo el nombre y apellido de la ficha y se agenda con ese nombre; si la ficha no tenía celular, se le guarda este WhatsApp, y si ya tenía otro celular no se cambia y te avisa. Si el DNI no está en el sistema, se da de alta la ficha con este WhatsApp, el DNI y el nombre y apellido que escribas (hacen falta los dos; la última palabra se toma como apellido). Si el número ya estaba en el celular con otro nombre y hay ficha, se corrige con el nombre de la ficha. Sin DNI, solo se agenda. En la misma ventanita, el tercer casillero es la nota de la charla (la misma del botón «📝 Nota»): si la escribís, se guarda al agendar. Las explicaciones de cada casillero están ocultas: tocá la ⓘ para verlas. Agendar a alguien que todavía no escribió (desde el 4-dic-2026): si una persona te dejó su WhatsApp anotado, arriba de la lista de charlas tocá «📇 Agendar contacto», escribí el celular con característica (por ejemplo 11 5555 1234) y completá lo mismo: DNI si lo tenés, nombre y apellido y nota. Se agenda en el celular de tu local sin abrir charla y sin mandarle ningún mensaje; un administrador elige ahí mismo en el celular de qué local se agenda. El contacto queda en la agenda del celular de tu local y, en uno o dos minutos, el WhatsApp de ese celular lo muestra con ese nombre. Cada local tiene su agenda: lo que agenda Unicenter no lo ve Alcorta, y al revés. Si agendás sin DNI y el número ya estaba agendado en el celular, no se cambia y te dice con qué nombre figura. Si volvés a agendar un contacto que agendaste desde acá con otro nombre, se le cambia el nombre. El botón aparece solo si podés responder el WhatsApp de ese local y si la cuenta de Google del local ya dio el permiso; eso lo hace un administrador una sola vez en Admin › Bot WhatsApp › «📇 Agenda del celular de cada local» (hay que entrar con la cuenta del local y tildar la casilla de contactos, que viene sin tildar).',
        'Si la clienta manda varios mensajes seguidos (por ejemplo "hola", "estoy en Neuquén", "hacen envíos?"), Clodi espera unos segundos a que termine de escribir y le contesta una sola vez a todo junto. Por eso a veces la respuesta tarda unos 10 segundos más.',
        'Las fotos que manda la clienta se ven en la charla (tocala para agrandarla). Los audios, videos y archivos se abren al tocarlos. WhatsApp guarda esos archivos unos 30 días. Desde el 24-nov-2026 también se ven y se escuchan las fotos, audios, videos y archivos que mandan ustedes desde el celular del local. Las fotos, videos y archivos que mandan desde acá quedan guardados y se ven siempre.',
        'Facturas del POS (desde el 25-nov-2026): cuando en el POS mandan una factura, nota de crédito o presupuesto por WhatsApp, sale desde el número del local con el PDF adjunto (por ejemplo «FacturaB_0002-00000013.pdf») y queda en la charla de esa clienta: tocá el archivo para abrirlo. Si la clienta escribió en las últimas 24 horas va el PDF con un saludo; si no, va con el mensaje aprobado por WhatsApp para comprobantes. La Oficina todavía no tiene número en el sistema: desde ahí sigue saliendo por el WhatsApp de la PC. En las facturas, en el mismo mensaje del PDF va la encuesta «¿Qué tal te atendimos? Un toque alcanza 👇» con tres botones: «Con ganas de volver», «Conforme» y «No era lo esperado». Cuando la clienta toca uno, en la charla se ve lo que eligió y la respuesta automática «¡Gracias por contarnos!» con un link para dejar un comentario. Vale la primera respuesta: si después toca otro botón, se le recuerda lo que había elegido. Clodi no contesta esos toques y no cambian el estado de ningún pedido. Las respuestas se ven en POS › Comprobantes › Encuestas.',
        'Audios a texto (desde el 24-nov-2026, cuando un administrador prende la transcripción): cada audio, de la clienta o mandado desde el celular, se pasa a texto solo. Abajo del ▶ aparece «📝» con lo que dice, así lo leés sin escucharlo. Clodi lee ese texto y le contesta como si la clienta lo hubiera escrito. Es automático y puede tener algún error: si algo no cierra, escuchá el audio. Si un audio no tiene «📝», no se pudo pasar a texto: Clodi le avisa a la clienta que no escucha audios y le pasa la charla al local.',
        'En las charlas del historial (lo de antes de conectar el número) las fotos y los audios aparecen como «📎 Archivo del historial»: WhatsApp pasa los mensajes escritos, pero no los archivos. Para verlos, buscá la charla en el celular del local.',
        'Si la clienta reacciona a un mensaje con un emoji (👍, ❤️), el emoji aparece abajo de ese mensaje, como en WhatsApp, y en la lista dice "Reaccionó 👍". Una reacción sola no deja la charla "para atender" ni suma como mensaje sin leer.',
        'Al abrir una charla queda leída para todo el local. Si la abre alguien de la oficina, para ustedes sigue como nueva. Desde la Oficina se pueden mirar las charlas de los locales, pero no responderlas: eso lo hacen ustedes.',
        'Si tu local todavía usa el número +1 del sistema, acá están solo esas charlas; las del celular del local siguen en el WhatsApp de siempre. Cuando el local conecta su número de siempre (lo hace un administrador desde Admin › Bot WhatsApp), acá aparecen también las charlas del celular de los últimos 6 meses (sin los grupos), y lo que contestes desde el celular queda en la charla.',
        'Con el número de siempre conectado, el celular sigue funcionando igual. Si le contestás a una clienta desde el celular, Clodi se corre de esa charla durante 12 horas, igual que si le escribís desde acá (y también la retoma si la clienta queda 20 minutos sin respuesta). El mensaje automático de ausencia del WhatsApp Business («Gracias por tu mensaje. En este momento no podemos responder…») y las reacciones con emoji no cuentan como que alguien contestó: Clodi sigue atendiendo (desde el 1-dic-2026). En la compu se contesta desde acá: desde el 25-nov-2026 WhatsApp Web está bloqueado en las PC de los locales (Chrome y Edge dicen «Esta página está bloqueada»), y WhatsApp para Windows no anda con ese número.',
      ],
    },
    {
      icon: '✉️', titulo: 'Correo',
      desc: 'El mail del local dentro del sistema, para no tener que abrir el Outlook (desde el 24-nov-2026).',
      pasos: [
        'La pestaña ✉️ Correo se ve en las cuentas de los locales y de la oficina. Mientras tu casilla no esté prendida, al tocarla dice «Próximamente»: hasta entonces se sigue usando el Outlook como siempre. Las casillas se van prendiendo de a una desde Admin › Correo, cuando cada una tiene su clave cargada.',
        'Con la casilla prendida, cada cuenta ve la suya (por ejemplo, la cuenta de Alcorta ve alcorta@claudiaadorno.com). El número rojo de la pestaña son los mails sin leer; se actualiza solo cada 3 minutos. Desde el 25-nov-2026, cuando llega un mail nuevo suena un aviso de tres notas y abajo sale «✉️ Llegó un mail a…» (se prende o apaga con la campanita 🔔 de la pestaña WhatsApp). Suena solo cuando entra un mail: leer uno (acá, en el Outlook o en otra PC) o marcarlo como no leído no lo hace sonar, y un mail que llega mientras alguien lee otro suena igual.',
        'Arriba elegís la casilla (si tenés más de una) y la carpeta: Entrada, Enviados o Papelera. Los mails sin leer se ven en negrita; el 📎 avisa que trae adjuntos y la ↩ que ya se respondió. Abajo de la lista, «Ver más viejos» trae los anteriores.',
        'Para buscar, escribí en «Buscar…» y apretá Enter: busca en quién lo mandó, a quién, el asunto y el texto. Borrás lo escrito y Enter para volver a ver todo.',
        'Tocá un mail para leerlo: a la derecha (en el celular, en pantalla completa; con la flecha volvés) ves el asunto, quién lo mandó, la fecha, para quién y con copia a quién. Los adjuntos están arriba del mail: tocá uno para bajarlo. Al abrirlo queda leído; con el ícono del sobre lo dejás como no leído.',
        'Como en el Outlook, las imágenes que vienen de internet no se cargan solas (así el que mandó el mail no se entera de que lo abriste): arriba del mail aparece un aviso amarillo con «Mostrar imágenes». Tocalo solo si el mail es de alguien conocido.',
        'Con las flechas de arriba: Responder, Responder a todos o Reenviar (el reenvío lleva los adjuntos del mail original). Con ✏️ Escribir mandás uno nuevo. Para, CC (varias direcciones separadas por coma), Asunto y el texto; 📎 Adjuntar suma archivos de la compu (hasta 15 MB entre todos). La firma del local ya viene puesta abajo.',
        'Al tocar Enviar, con la cuenta del local te pregunta quién lo manda (por la cámara o tocando tu nombre, como en WhatsApp; si ya respondiste algo en los últimos 10 minutos, no vuelve a preguntar) y queda anotado. El mail sale desde la casilla del local y queda en Enviados, igual que si lo mandaras desde el Outlook.',
        'El tacho manda el mail a la Papelera (no se borra del todo). El texto de los mails no se copia al sistema: se lee del servidor de correo en el momento, así que lo que ves acá es lo mismo que en el Outlook o en el celular, y lo que hacés acá (leer, borrar, responder) también se ve allá. Del análisis (ver abajo) solo queda guardado quién lo mandó, el asunto, la fecha y lo que sacó el sistema.',
        'Si arriba aparece un aviso rojo (por ejemplo, que falta la clave o que el servidor no contesta), avisale a JP: se arregla desde Admin › Correo.',
        'Análisis de los mails (desde el 25-nov-2026): el sistema lee solo los mails que van llegando a las casillas prendidas, cada 5 minutos, y los analiza. Abajo del asunto de cada mail aparece una etiqueta (🛍️ Clienta, 📦 Proveedor, 🧾 Factura, 🏦 Pagos e impuestos, 🏬 Shopping, 👥 Interno, 📣 Publicidad u ✉️ Otro) y un resumen de una línea; si conviene atenderlo hoy, dice «Urgente». El sistema solo lee: no marca los mails como leídos ni cambia nada en la casilla. Los mails de antes de prender la casilla se analizan de la última semana para atrás.',
        'Arriba de la Entrada están los filtros: Todos, ⚠️ Urgentes, ↩ Para contestar y cada etiqueta, con cuántos hay entre los mails que tenés cargados en la lista.',
        'Al abrir un mail, arriba aparece «🤖 Análisis»: el resumen, si hay que contestarlo (o si ya se contestó y quién), si vence algo, los datos de la clienta y lo que pide, o los datos de la factura (tipo y número, quién la emite, CUIT, total y vencimiento; también los lee del PDF adjunto). Revisá siempre contra el mail: el análisis ayuda, pero lo puede leer mal. Si dice «⚠️ Parece un engaño», no toques los links ni contestes, y avisale a JP.',
        'Pedido por mail: si una clienta pide algo, «🛍️ Cargar el pedido» abre Nuevo pedido con su nombre, DNI, celular y mail, y en Notas lo que pide; buscá los artículos y guardá como siempre. El mail queda con «✓ Pedido cargado» y sale de las alertas. «✓ Listo, ya lo vi» saca el mail de las alertas sin contestarlo (por ejemplo, si ya lo resolviste por teléfono).',
        '📊 Tablero (el botón al lado de las casillas): por cada casilla que ves, en los últimos 7 o 30 días, cuántos mails llegaron (sin contar la publicidad), cuántos había que contestar, cuántos se contestaron, cuántos siguen sin respuesta, cuánto se tarda en contestar (la mitad de las respuestas salió en menos de ese tiempo) y cuántos fueron urgentes, de clientas o facturas. Abajo, las listas de los mails sin contestar, las consultas y pedidos de clientas y las facturas recibidas con el total; cada fila tiene «Abrir». Un mail cuenta como contestado cuando sale una respuesta desde esa casilla, por acá o por el Outlook.',
        'Las facturas que llegan por mail quedan juntas en el Tablero › «Facturas recibidas», con los datos leídos, para pasarlas a Compras y Gastos. Revisalas contra el original antes de cargarlas.',
      ],
    },
    {
      icon: '👥', titulo: 'Clientes',
      desc: 'La base de clientas: datos, historial de compras y etiquetas.',
      pasos: [
        'VIP automático (desde el 4-dic-2026): la etiqueta «VIP» la pone el sistema solo. Todas las mañanas mira cuánto compró cada cliente en los últimos 360 días (por importe) y les pone «VIP» a los 100 que más compraron; al que sale de los 100 se la saca. Por eso no hace falta ponerla a mano: si alguien la pone o la saca a mano, a la mañana siguiente el sistema la vuelve a dejar como corresponde. Para ver solo los VIP, tocá la pastilla «VIP» arriba de la lista de clientes. No cambia precios ni descuentos por sí sola.',
        'Etiqueta «Decoradora» (desde el 4-dic-2026): entre las etiquetas de clientes hay una nueva, «Decoradora», de color violeta fuerte. Se pone a mano desde la ficha, igual que VIP o Mayorista: abrís la ficha, tocás la etiqueta «Decoradora» en la fila de etiquetas para agregar, y se saca con la cruz. Arriba de la lista de clientes aparece como pastilla para ver solo las decoradoras. No cambia precios ni descuentos por sí sola: es para identificarlas.',
        'Admin en fichas (desde el 4-dic-2026): las pantallas Bot WhatsApp, Chats, Números y Correo de Admin están armadas en fichas rectangulares, una por función, cada una con una franja de color, su título y un cartel con el estado (por ejemplo «Avisos activos», «Conectado», «Sin probar», «⚠ No entra»). Los textos que explican cada cosa ya no están a la vista: se abren tocando el botón redondo «i» de la franja y se cierran tocándolo de nuevo. Lo más técnico queda plegado detrás de un renglón que empieza con «＋». Bot WhatsApp tiene tres grupos: «Cada número» (una ficha por local con las tres pastillas Apagado / Sugiere respuestas / Responde solo, «＋ Probar solo con algunos celulares» y el botón de guardar, más la ficha rosa «Números sin Clodi»), «Conexiones» (Conectar el número de siempre, Agenda del celular y Web para los productos) y «Enseñarle a Clodi» (Cómo habla, Preguntas frecuentes, Probar a Clodi, Lo que aprende y Reglas fijas, que se ven con «＋ Ver las reglas»). Chats tiene tres fichas: Subir chats del celular, Informe mensual (con la cantidad de conversaciones, el costo de IA del mes, «＋ Leer el informe» y «Generar ahora») y Conversaciones analizadas. Números tiene una ficha por número: verde si está conectado y al día, naranja si Meta aprobó un nombre nuevo y falta aplicarlo con el botón «Aplicar el nombre nuevo», gris si hay un problema. Correo tiene la ficha «Cómo funciona el correo» y una por casilla, con «La ven», la casilla «Activa», «＋ Servidores, usuario y firma» y los botones Probar conexión, Leer y analizar ahora y Guardar. Las fichas de una misma fila tienen el mismo alto, y las listas largas («Números sin Clodi», «Lo que aprende» y «Conversaciones analizadas») tienen un alto fijo y se recorren con su propia barra, para que no queden huecos entre ficha y ficha. No cambió lo que hace cada botón ni lo que se guarda: solo cómo está armada la pantalla.',
        'Cumpleaños en tarjetas (desde el 4-dic-2026): en Admin › Cumpleaños cada cliente va en una tarjeta rectangular, varias por fila, agrupadas en Hoy, Esta semana, Próximos 30 días y 30-60 días. La franja de arriba es rosa fuerte si cumple hoy, naranja si cumple esta semana y violeta en el resto. Cada tarjeta dice en cuántos días cumple, la fecha, los años, cuántas compras tiene y su local, y abajo el botón verde «Saludar» abre el WhatsApp con el saludo ya escrito. Tocando la tarjeta se abre la ficha.',
        'Quién atendió cada venta (desde el 4-dic-2026): en el historial de la ficha, al tocar una venta se despliegan los productos y, arriba de ellos, dos pastillas: «🧑‍💼 Vendedor» (quién la atendió) y «🧾 Caja» (quién la cobró). En las ventas hechas con el POS aparecen los dos nombres, y también se leen sin desplegar, en el renglón de la venta. En las facturas del sistema anterior solo quedó guardado quién vendió: la pastilla de Caja dice que no quedó guardada. Las ventas del POS aparecen en el historial con la marca «POS» al lado del número.',
        'Cliente vetado (desde el 4-dic-2026): a un cliente vetado no se le factura. Para vetarlo, abrí su ficha y tocá «🚫 Vetar cliente» (debajo de las etiquetas): hay que escribir sí o sí por qué se lo veta, porque ese texto es el que va a leer la vendedora cuando lo cargue. Lo pueden hacer JP y las encargadas; desde la cuenta del local se pide permiso y una encargada o JP lo autoriza. Queda anotado quién lo vetó, cuándo y por qué. La ficha muestra un cartel rojo «CLIENTE VETADO» con el motivo y la tarjeta de la lista una franja roja «VETADO». Para levantarlo, en la misma ficha tocá «✅ Sacar el veto» y escribí el motivo. El veto no es una etiqueta común: no se pone ni se saca desde «+ Etiqueta» (la etiqueta «Lista negra» sigue siendo solo un aviso y no frena nada). En el mostrador, el POS muestra un cartel rojo con el motivo al cargar a un cliente vetado (también si es la persona que compra en una factura a empresa) y no deja sacarle factura ni comprobante X; tampoco en las ventas online. Lo que sí deja hacer es una nota de crédito o corregir una factura que ese cliente ya tenía.',
        'Ordenar la lista y clientes frecuentes (desde el 4-dic-2026): arriba de la lista hay dos pastillas, «💰 Importe» y «🛍️ Cantidad de compras». Con la primera va primero quien más gastó; con la segunda, quien más compras hizo en los últimos 360 días. Cada tarjeta muestra las «Compras del último año» y las «Compras en total». La etiqueta «Frecuente» la pone el sistema solo: todas las madrugadas cuenta las compras de los últimos 360 días de cada cliente y se la pone a quien tiene más de 5; si baja a 5 o menos, se la saca. Por eso no hace falta ponerla a mano (y si se pone a mano a alguien que no llega, a la madrugada siguiente se va). Tocando la pastilla «Frecuente» de los filtros se ven solo los frecuentes. Una compra de hoy se cuenta recién a la madrugada siguiente.',
        'Cómo se ve (desde el 4-dic-2026): la lista de clientes viene en tarjetas rectangulares, varias por fila. Cada tarjeta tiene arriba el nombre sobre una franja de color (violeta si es una persona, verde azulado si es una empresa), el total del año, la cantidad de compras, la fecha de la última, el documento, el celular y sus etiquetas. Tocando la tarjeta se abre la ficha, que ahora viene en dos columnas: a la izquierda, sobre fondo oscuro, el nombre, los botones (WhatsApp, Email, Llamar y Excel, todos en un mismo renglón), las etiquetas, los datos de contacto y las observaciones en un recuadro naranja; a la derecha, los cuatro números del año en cuadros de color, el descuento negociable con una barra que muestra cuánto le falta para el tramo siguiente, los puntos y el historial de compras y pedidos. En el celular las dos columnas van una debajo de la otra.',
        'Buscá por nombre, DNI o CUIT — están todas las clientas de Dragonfish. También encuentra por una parte del celular o del mail. Desde el 25-nov-2026 la búsqueda es casi instantánea (antes podía tardar un segundo). Lo que escribís se busca tal cual: el % o el _ no hacen nada especial.',
        'Esta pestaña es para buscar y ver. Para dar de alta (agendar) una clienta nueva, cargale un pedido (Pedidos › «+ Nuevo pedido»): ahí queda registrada.',
        'La ficha muestra el historial completo de compras y los pedidos que hizo.',
        'Podés ponerle etiquetas (tags) para agruparlas y filtrarlas después.',
        'En la ficha aparece "💬 Lo que sabemos por WhatsApp": lo que le gusta, los productos que pidió (marcados los que no había), fechas que mencionó (cumpleaños, eventos) y un resumen de las últimas charlas. Sale solo de los chats analizados.',
      ],
    },
    {
      icon: '⭐', titulo: 'Puntos',
      desc: 'Las clientas juntan puntos con cada compra en los locales y después los usan como descuento.',
      pasos: [
        'Cómo funciona: cada compra en un local suma en puntos el 5 % de lo que pagó la clienta (una compra de $ 100.000 suma 5.000 puntos). Cada punto vale $ 1 de descuento en una compra siguiente.',
        'Los puntos se pueden usar recién a los 7 días de la compra y vencen al año. Al canjear se gastan primero los más viejos.',
        'Suman las facturas y también las ventas sin factura, siempre que la venta tenga la clienta cargada. No suma lo que se paga con vale o gift card, ni la compra de una gift card, ni una seña (suma cuando se factura).',
        'Participan Alcorta, Unicenter y el Atelier Libertador. La Oficina y la tienda web no suman puntos. Cuentan las compras desde el 1 de enero de 2027: las anteriores no dan puntos.',
        'El canje se hace en el punto de venta y en la factura se ve como un descuento, no como una forma de pago. Lo puede hacer cualquier vendedora y no tiene tope: se puede cubrir toda la compra con puntos.',
        'Si una compra se anula o se devuelve con nota de crédito, se quitan los puntos que había sumado y se devuelven los que se habían canjeado en ella.',
        'En la ficha de cada clienta (pestaña Clientes) está el apartado «⭐ Puntos»: cuántos tiene para usar hoy, cuántos están todavía en espera, cuándo es el próximo vencimiento y la lista de movimientos (compras, canjes, ajustes, vencimientos).',
        'Ajustar puntos a mano: solo un administrador, con el botón «Ajustar» de la ficha. Se escribe la cantidad (con un menos adelante para quitar) y el motivo, que es obligatorio y queda guardado con quién lo hizo.',
        'Admin › «⭐ Puntos» (solo administradores) tiene tres partes. Reglas: la llave general para prender o apagar todo, el porcentaje, los días de espera, a los cuántos días vencen, desde qué fecha cuentan las compras, los locales que participan y el regalo de cumpleaños.',
        'Puntos dobles o triples: en Admin › «⭐ Puntos» se carga un «momento» con nombre, por cuánto se multiplican los puntos y desde y hasta qué día (por ejemplo el cumpleaños de la empresa). Puede valer en todos los locales o en algunos, y también para una sola clienta poniendo su DNI o CUIT (una clienta habitual con puntos dobles todo el año). Si dos momentos coinciden, vale el que más multiplica. Se apagan con el botón «Apagar».',
        'Regalo de cumpleaños: en las reglas se pone cuántos puntos se regalan y cuántos días duran. Con 0 no se regala nada (así está hoy, hasta que se defina la cantidad). El regalo se acredita solo el día del cumpleaños a las clientas que tienen la fecha cargada.',
        'Últimos movimientos: en Admin › «⭐ Puntos», abajo, la lista de los 200 movimientos más nuevos de todas las clientas.',
        'Hasta que se prenda la llave general, el sistema de puntos no suma ni canjea nada.',
      ],
    },
    {
      icon: '🏷', titulo: 'Descuento negociable',
      desc: 'Hasta qué descuento se le puede hacer a cada clienta, según lo que compró en el último año.',
      pasos: [
        'Qué es: el sistema suma lo que la clienta compró en los últimos 360 días y, según ese total, dice hasta qué descuento se le puede hacer. Es un tope para negociar, no un descuento que se aplique solo: si la clienta tiene hasta 20 % y pide 10 %, se le hace 10 %.',
        'Tramos de hoy: si compró más de $ 1.000.000, hasta 15 %; más de $ 5.000.000, hasta 20 %; más de $ 10.000.000, hasta 25 %. Con menos de $ 1.000.000 no tiene descuento por este beneficio.',
        'Dónde se ve: en la ficha de cada clienta (pestaña Clientes), apartado «🏷 Descuento negociable». Muestra el tope («Hasta 15 %»), cuánto compró en los últimos 360 días y cuánto le falta comprar para pasar al tramo siguiente.',
        'Qué compras se cuentan: las de todos los locales, siempre que la venta tenga la clienta cargada. Una venta a consumidor final sin identificar a la clienta no suma: por eso conviene cargar siempre a la clienta al vender. Las devoluciones con nota de crédito hechas en el punto de venta se restan. La tienda web no se cuenta.',
        'Cambiar los tramos: solo un administrador, en Admin › «🏷 Descuentos». Cada renglón tiene el monto («Compró más de») y el porcentaje («Se le puede hacer hasta»). Se pueden agregar renglones con «＋ Agregar un tramo», quitarlos con «Quitar» y cambiar de cuántos días se cuentan las compras. Se guarda con «Guardar los tramos». A más compra, el porcentaje tiene que ser más alto.',
        'El descuento negociable es aparte de los puntos: los puntos son de la clienta y se canjean cuando ella quiere; el descuento negociable es lo máximo que puede ofrecer la vendedora.',
      ],
    },
    {
      icon: '⏰', titulo: 'Alertas',
      desc: 'Todos los pedidos que están esperando una acción tuya. Están arriba de todo en la pestaña Pedidos.',
      pasos: [
        'Primero aparecen siempre los artículos que ya llegaron y hay que avisar; abajo, los pedidos avisados hace más de una hora que esperan que cargues si el cliente respondió. Cuando los avisos salgan por la API, esa segunda parte se completa sola.',
        'Concentra los avisados sin respuesta (+60 min) y otros vencimientos.',
        'El numerito rojo del encabezado te dice cuántas alertas hay sin resolver.',
        'Abajo de todo, "🪪 Clientes con datos para confirmar": son datos que el cliente pasó por WhatsApp (DNI, mail, cumpleaños). Con ✓ los revisás, corregís si hace falta y confirmás: si es nuevo se da de alta en Dragonfish (lo sube la PC de Oficina cada 15 min); si ya era cliente se completa lo que le faltaba, sin pisar nada. Con ✗ los descartás. Nada se carga sin que una persona lo confirme.',
        'Desde el 25-nov-2026, al final, "✉️ Mails para atender": los mails urgentes, los que esperan respuesta hace más de 3 horas y los pedidos de clientas que llegaron por mail y todavía no se cargaron (de los últimos 14 días y de las casillas que ve tu cuenta). Con el sobre abrís el mail, con la bolsita cargás el pedido y con ✓ («Listo, ya lo vi») lo sacás de la lista. Cuando se contesta el mail, por acá o por el Outlook, sale solo.',
      ],
    },
    {
      icon: '⭐', titulo: 'Satisfacción',
      desc: 'Las encuestas que las clientas responden después de completar su pedido.',
      pasos: [
        'Cada pedido completado dispara una encuesta (Google Forms); las respuestas se ven acá.',
        'Sirve para ver cómo venimos en atención por local y por vendedora.',
      ],
    },
    {
      icon: '🔍', titulo: 'Buscador y ajustes',
      desc: 'Herramientas del encabezado, siempre a mano.',
      pasos: [
        'La lupa 🔍 (o Ctrl+B) busca en todo: clientes, pedidos, productos y facturas.',
        '🌙 cambia entre tema claro y oscuro.',
        '↻ actualiza los datos sin recargar la página.',
        'Arriba a la derecha está el número de versión del CRM (por ejemplo "v94"). Si se publicó una versión más nueva mientras tenías la página abierta, se pone amarillo y dice "Actualizar a v95": tocalo y el CRM se recarga con la nueva. Si algo no anda como te contaron, mirá primero ese número.',
      ],
    },
    {
      icon: '📊', titulo: 'Tablas tipo Excel',
      desc: 'Desde el 19-nov-2026 todas las tablas funcionan igual que en Excel, en todos los módulos. En Clientes son las de Admin: Métricas (por local, por vendedora y por mes) y la lista de clientes registrados.',
      pasos: [
        'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
        'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.',
        'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.',
        'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.',
        'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
        'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
        'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
      ],
    },
  ];

  if (admin) {
    base.push({
      icon: '🛠', titulo: 'Admin',
      desc: 'Panel de administración — solo JP.',
      pasos: [
        'Pestaña ⏱ Métricas: cuánto tardan las vendedoras en avisar desde que hay stock, cuánto en cargar la respuesta, cuántos pedidos quedan colgados y cuántos se completan. Por local, por vendedora y por mes; elegí el período arriba. Verde = bien, rojo = atrasado.',
        'Auditoría: registro de todos los cambios (quién tocó qué y cuándo).',
        'Demanda no satisfecha: qué pidieron las clientas que no teníamos — insumo para compras.',
        'Gestión de vendedoras, plantillas de WhatsApp y configuración general.',
        'Si tenés activado el código del celular, al entrar como administrador (con la clave o desde el Hub) el CRM te pide el código de 6 números de la app de autenticación, igual que los otros módulos. Sin el código no se puede usar Admin.',
        'Pestaña 🤖 Bot WhatsApp: prendé o apagá el bot de cada local. "Sugiere respuestas" deja que la vendedora apruebe cada mensaje; "Responde solo" contesta directo. Para probar, cargá tu celular en la lista: el bot te contesta solo a vos y al resto le sigue dejando sugerencias. No prende los avisos por API ni el recontacto automático.',
        'Conectar el número de siempre del local (en Bot WhatsApp): elegís el local y tocás "Conectar número". Se abre la ventana de Meta: con el celular del local a mano (WhatsApp Business actualizado) tocás Continuar, ponés el número del local, elegís la empresa «Claudia Adorno SRL», escaneás con la app del celular el código QR que muestra Meta (Conectar y compartir el historial), y después Confirmar y Finalizar. El número de siempre pasa a ser el del local en el CRM y en Clodi, y el +1 queda libre. Las charlas de los últimos 6 meses van llegando en unos minutos (abajo del botón ves cómo va). Los avisos por API de ese local quedan apagados hasta que Meta apruebe las plantillas en el número nuevo y se cargue la forma de pago; mientras tanto los avisos salen como antes, desde el WhatsApp del local.',
        'En la página de Meta, si te pregunta «¿Quieres continuar con tu configuración anterior?», tocá «Editar configuración» (no «Continuar como…»): si no, Meta no muestra los pasos del número y del código. Si en algún momento Meta pide un código por SMS o por llamada, no lo pongas (pasaría el número a la API y lo sacaría de la app del celular): cerrá la ventana y avisale a JP.',
        'Números sin Clodi (desde el 24-nov-2026, en Bot WhatsApp): para los que no son clientas y escriben al número del local (el depósito, proveedores, las chicas del equipo, los otros locales). Ponés quién es, el celular con el código de área y si vale para todos los locales o para uno solo, y tocás ✓. A esos números Clodi no les contesta ni deja sugerencia; los mensajes llegan igual a la bandeja y al celular del local. Con la ✕ lo sacás de la lista y Clodi le vuelve a contestar. Solo lo cargan los administradores. Desde el 2-dic-2026 las chicas del equipo se cargan solas desde RRHH, con el celular de su ficha («Nombre Apellido (equipo, RRHH)»), y salen solas cuando se dan de baja: esas dicen «desde RRHH» en vez de la ✕, y si el celular está mal se corrige en su ficha de RRHH.',
        'Más abajo, en la misma pestaña, le enseñás al bot: "Cómo habla" (tono, largo, emojis) y "Preguntas frecuentes" (lo que puede contestar: reservas, cambios, medios de pago, envíos). Lo que no esté ahí, no lo inventa: lo pasa a una vendedora. Entran hasta 12.000 caracteres en "Cómo habla" y 20.000 en las preguntas frecuentes, y el bot lee todo (hasta el 1-dic-2026 leía solo los primeros 8.000 del estilo). Con "Probar el bot" ves qué contestaría antes de guardar. También aprende de cómo las vendedoras corrigen sus respuestas; si una corrección no te gusta, la sacás con ✗.',
        'Pestaña 💬 Chats: subí chats exportados del WhatsApp del local (en el chat: Exportar chat › Sin archivos; el .txt de Android o el .zip de iPhone, varios a la vez) y el sistema los analiza: resumen, gustos, productos pedidos y sin stock, y los datos del cliente para confirmar en Alertas. Más abajo está el informe mensual (se arma solo el día 1 de cada mes con el mes anterior; "Generar ahora" muestra el mes en curso) y la lista de conversaciones analizadas: tocá una para ver el detalle. Las charlas de los números del local se analizan solas 6 horas después de que quedan quietas.',
        '«Analizar» (chats exportados) y «Generar ahora» (informe) gastan IA, así que desde el 14-nov-2026 cada uno tiene su propio permiso en el Hub: «Subir chats exportados del celular y analizarlos con IA» y «Generar el informe mensual de WhatsApp en el momento». Si está Oculto, el botón no aparece; si Pide permiso, lo autoriza alguien que lo tenga habilitado, con la ventana de autorización del Hub (cara, aviso al celu o su clave); y si JP lo marcó con 📷, se anota quién lo hizo antes de llamar a la IA. El servidor también lo controla: aunque alguien quiera saltearse el botón, no se gasta IA sin el permiso. El informe automático del día 1 y el análisis solo de las charlas del número del local no dependen de esto.',
        'Cuando una clienta pregunta por un producto, el bot lo busca en la web y le manda la foto con el nombre y el link (ahí está el precio), y le dice si según el sistema hay en el local. Con la misma búsqueda mira el stock del local: si algo está en el local y no en la web, le dice que según el sistema lo tienen y la invita a pasar (sin link ni precio); si no aparece en ningún lado, nunca dice «no lo tenemos»: pasa la charla al local. Si pregunta medidas, material o color, los lee de la página del producto. Si hay muchos modelos, le pasa 2 o 3 y el link del buscador de la web para ver el resto. En "Web que usa el bot" elegís www.claudiaadorno.com o la tienda del Atelier (cuando esté abierta al público). Si la clienta manda una foto de un producto, el bot la compara con las fotos de la web y le pasa el link; si hay dos muy parecidos, le pasa los dos.',
        'El bot le pide a la clienta, una sola vez y sin insistir, nombre y apellido, DNI y mail para registrarla (si ya los tenemos, no los pide). No la da de alta: esos datos aparecen en Alertas › clientes con datos para confirmar, y ahí una vendedora los confirma.',
        'Pestaña ✉️ Correo (desde el 24-nov-2026): cada casilla de mail con su servidor de entrada y de salida, el usuario, la firma, si está activa y «La ven» (qué cuentas del sistema la tienen en su pestaña Correo). Las claves de las casillas NO se cargan acá: van en Supabase, en los secretos de la función «correo», con el nombre que dice cada casilla (por ejemplo CORREO_CLAVE_ALCORTA); así no pasan por el navegador ni quedan en la base. «Probar conexión» entra y sale sin leer nada y dice si anda la entrada (leer) y la salida (mandar). En una casilla activa, «Leer y analizar ahora» lee los mails nuevos y los analiza en el momento (si no, el sistema lo hace solo cada 5 minutos). En el Hub, el apartado «Correo» de Clientes tiene dos permisos: leer el correo y contestar o escribir mails.',
        'Al final de la pestaña, "🔒 Reglas fijas (no se cambian desde acá)" muestra lo que el bot nunca negocia: precios, stock, reservas, cuándo pasa la charla al local y cómo escribe. Si "Cómo habla" o las preguntas frecuentes dicen otra cosa, mandan esas reglas. El bot llama a la clienta por el primer nombre o su apodo (Florencia → Flor), saluda solo en el primer mensaje y usa el nombre poco: si ya la nombró en las últimas 3 horas, no lo repite.',
      ],
    });
  }
  return base;
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Clientes</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#0f6e56;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #0f6e56;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#064e3b;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#fef3c7;border-left:4px solid #d97706;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#92400e;}`;
  document.head.appendChild(css);

  const hdr = document.querySelector('.header-right');
  if (hdr) {
    const b = document.createElement('button');
    b.className = 'hdr-ico';
    b.title = 'Manual de uso';
    b.setAttribute('aria-label', 'Manual');
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2z"/></svg>';
    b.onclick = () => abrirManual();
    hdr.insertBefore(b, hdr.firstChild);
  }
})();

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
