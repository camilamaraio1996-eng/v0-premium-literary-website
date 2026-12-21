/**
 * TODOS LOS TEXTOS DE /curso/aplicar — editalos acá, en un solo lugar.
 * (Las preguntas y respuestas se guardan tal cual figuran acá.)
 * Orden: Inicio (con video) → Pregunta 1 → 2 → 3 → Información → Pregunta 4 → Calendario o mensaje amable.
 */
export const CONTENT = {
  intro: {
    title: 'Empezá tu proyecto literario este 2027.',
    subtitle: 'Taller online de escritura creativa · Febrero 2027 · Cupos limitados',
    button: 'Comenzar',
  },
  questions: [
    {
      key: 'a',
      title: '¿Qué es lo que más te frena a la hora de empezar tu proyecto?',
      options: ['No tengo tiempo', 'No sé cómo estructurarlo', 'Me paraliza la hoja en blanco', 'Empiezo, pero lo abandono', 'No sé qué quiero contar'],
    },
    {
      key: 'b',
      title: '¿En qué punto está tu proyecto literario hoy?',
      options: [
        'Solo tengo ganas, todavía sin idea',
        'Tengo ideas sueltas y frases guardadas',
        'Tengo una historia en la cabeza, pero no la escribí',
        'Tengo páginas escritas, pero no sé cómo seguir',
      ],
    },
    {
      key: 'c',
      title: '¿Cómo imaginás tu escritura dentro de 3 meses?',
      options: [
        'Escribiendo todas las semanas, con un hábito',
        'Con mi proyecto planificado y claro',
        'Con varios textos terminados',
        'Sabiendo por fin qué quiero contar',
      ],
    },
    {
      key: 'd',
      title: '¿Cuánto podrías invertir por los 3 meses del taller, el kit y el envío?',
      /** qualifies = ve el calendario; si no, ve el mensaje amable */
      options: [
        { label: 'Más de $850.000', qualifies: true },
        { label: 'Entre $600.000 y $850.000', qualifies: true },
        { label: 'Menos de $600.000', qualifies: false },
      ],
    },
  ],
  info: {
    eyebrow: 'Esto es para vos',
    title: 'Taller de escritura creativa',
    text: 'Tres meses para construir el hábito de escribir y darle forma a tu proyecto literario, acompañado en cada paso. Comienza en febrero 2027, con cupos limitados.',
    routeTitle: 'Cómo es el recorrido',
    routeNote: 'Todas las semanas tienen actividades diarias: 5 por semana, 60 en total.',
    weeks: [
      {
        when: 'Semanas 1 a 4',
        name: 'Descubrir',
        text: 'Actividades sobre tu personalidad, tu observación, tu memoria y tu imaginación. Escribís un texto por semana y, al cierre, un texto más grande sobre la temática central que va a englobar tu obra, derivada de estas actividades.',
      },
      {
        when: 'Semanas 5 a 8',
        name: 'Explorar',
        text: 'Actividades para trabajar tus personajes, el contexto y los narradores. Un texto por semana y, al cierre, un texto más grande que es el principio de tu obra. Terminás con el mapa completo de tu obra, ya empezada.',
      },
      {
        when: 'Semanas 9 a 12',
        name: 'Escribir',
        text: 'Actividades diarias, sin texto semanal. Elegís tus horarios y la cantidad de palabras para avanzar en tu obra.',
      },
    ],
    extraWeek: { when: 'Semana extra', name: 'Cierre', text: 'La planificación a futuro de lo que te queda por escribir.' },
    includesTitle: 'Qué incluye',
    includes: [
      {
        icon: 'pencil',
        title: 'Construir el hábito de escribir, y formar a partir de eso tu mapa de obra.',
        text: 'Cada semana escribís un texto desde las actividades. No son consignas al azar: te llevan a descubrir lo que te interesa y a encontrar tus propias temáticas, sin escribir sobre cosas que no tienen que ver con vos. El último mes se hace la construcción del proyecto en base a todo lo visto en las semanas anteriores.',
      },
      {
        icon: 'package',
        title: 'Kit en tu casa, con envío',
        text: 'Tu Diario y una Guía de 70 páginas con información valiosa y las 60 actividades. Incluye lapiceras, resaltadores, post-its y demás útiles para escribir, y un QR con recomendaciones de libros y podcasts para acompañar el proceso.',
      },
      { icon: 'video', title: 'Un encuentro por semana', text: 'Online, para trabajar en grupo.' },
      { icon: 'telegram', title: 'Acompañamiento por Telegram', text: 'Consultame tus dudas, compartí tus textos y leé los de otras personas.' },
    ],
    takeawayTitle: 'Una obra no se termina en tres meses.',
    takeawaySub: 'Pero te llevás:',
    takeaways: [
      'El hábito de escribir',
      'Unas 10.000 palabras escritas, y más si hacés todo el recorrido',
      '60 actividades hechas: un banco de ideas para tu obra',
      'Saber qué querés contar',
      'La estructura de tu obra, armada de principio a fin',
      'Tu obra ya empezada',
      'Un plan para continuarla, adaptado a tu rutina',
    ],
    button: 'Seguir',
  },
  back: 'Volver',
  qualified: {
    title: 'Reservá tu llamada de 20 minutos',
    text: 'La llamada para conocernos y ver si tu perfil encaja con lo que brindamos en el taller.',
  },
  notQualified: {
    title: 'Gracias por contarme',
    text: [
      'Hoy el taller no entra en lo que podés invertir, y está bien: lo importante es que no dejes de escribir.',
      'Seguime en Instagram @camila.maraio y en mi podcast En voz alta. Si querés, dejame tu mail y te aviso cuando abra una nueva edición.',
    ],
    instagramUrl: 'https://www.instagram.com/camila.maraio',
    instagramLabel: 'Ir a mi Instagram',
    emailLabel: 'Tu mail, para avisarte de la próxima edición (opcional)',
    emailButton: 'Avisame',
    emailThanks: '¡Listo! Te aviso cuando abra una nueva edición.',
  },
  calendar: {
    reserve: 'Reservar este horario',
    reserved: 'Reservado',
    pickFirst: 'Elegí un horario primero.',
    noSlots: 'Por ahora no quedan horarios disponibles. Escribime por WhatsApp y vemos.',
    formTitle: 'Tus datos',
    name: 'Tu nombre',
    email: 'Tu mail',
    whatsapp: 'Tu WhatsApp (sin 0 ni 15)',
    submit: 'Confirmar mi llamada',
    taken: 'Ese horario se acaba de ocupar. Elegí otro, por favor.',
    error: 'Hubo un problema. Probá de nuevo en un momento.',
  },
  confirmed: {
    title: '¡Listo, tu llamada está reservada!',
    text: 'Te escribo por WhatsApp para confirmarte la videollamada.',
    mailNote: 'También te va a llegar un mail con los datos.',
    addToCalendar: 'Agregar a mi calendario',
  },
}
