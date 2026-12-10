// Contenido centralizado del sitio. Editar aquí actualiza el sitio completo.

export const site = {
  name: "Gustavo Struve",
  brand: "Consultoría Integral",
  domain: "gustavostruve.com",
  email: "gustavo.struve@gmail.com",
  phone: "+593 995 008 070",
  whatsapp: "593995008070",
  meetingUrl: "https://meetings.hubspot.com/gstruve",
  linkedin: "https://linkedin.com/in/gustavostruve",
  facebook: "https://www.facebook.com/gustavostruveconsultoria",
  instagram: "https://www.instagram.com/gustavostruvemkt/",
  youtube: "https://www.youtube.com/@gustavostruveCI",
  location: "Quito, Ecuador",
  struvemktUrl: "https://struvemkt.com/",
};

export const smartHospitalIndex = {
  name: "Evaluación de Madurez Digital con IA",
  tagline: "Diagnóstico ejecutivo en menos de 15 minutos",
  text: "Evalúa gratis la madurez digital de tu hospital o clínica en 8 dimensiones clave y recibe un plan de acción ejecutivo. Sin costo.",
  cta: "Iniciar evaluación gratis",
  url: "https://smarthospitalindex.base44.app",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Consultoría", href: "/consultoria" },
  { label: "KliniQ 24/7", href: "/kliniq" },
  { label: "Productos Digitales", href: "/#productos" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/#contacto" },
];

export const hero = {
  eyebrow: "Consultoría Estratégica en Gestión de Salud + IA",
  headline: "Transformamos la gestión de tu institución de salud.",
  subheadline:
    "Resultados medibles. Sin grandes inversiones. A la medida de tu presupuesto.",
  cta: "Agenda una llamada de 20 minutos",
  ctaSecondary: "Ver servicios",
  stats: [
    { value: 200, suffix: "+", label: "Personas lideradas" },
    { value: 20, suffix: "+", label: "Años en gestión de salud" },
    { value: 4, suffix: "", label: "Países de impacto" },
  ],
};

export const painPoints = [
  {
    icon: "Clock",
    title: "Procesos lentos",
    text: "Demoras que frustran al paciente y generan costos innecesarios cada día.",
  },
  {
    icon: "LineChart",
    title: "Sin indicadores",
    text: "Decisiones tomadas por intuición, sin datos que las respalden.",
  },
  {
    icon: "Banknote",
    title: "Costos sin control",
    text: "Gastos que se repiten sin saber exactamente dónde está la fuga.",
  },
  {
    icon: "Users",
    title: "Equipo desalineado",
    text: "Cada área trabaja distinto, sin protocolos ni estándares comunes.",
  },
  {
    icon: "ShieldAlert",
    title: "Riesgo de calidad",
    text: "Procesos sin documentar que exponen a la institución a errores y sanciones.",
  },
  {
    icon: "Rocket",
    title: "Sin tiempo para crecer",
    text: "El día a día consume todo el tiempo y la estrategia queda postergada.",
  },
];

export const pillars = [
  {
    id: "consultoria",
    tag: "01",
    color: "teal",
    title: "Consultoría Personalizada",
    text: "Diagnóstico, optimización operativa y formación directiva 1 a 1 para clínicas, consultorios y centros de salud.",
    href: "#consultoria",
  },
  {
    id: "kliniq",
    tag: "02",
    color: "blue",
    title: "KliniQ 24/7",
    text: "El sistema operativo de tu consultorio: agenda, historia clínica, facturación y telemedicina en una sola plataforma.",
    href: "#kliniq",
  },
  {
    id: "struvemkt",
    tag: "03",
    color: "violet",
    title: "Struve MKT",
    text: "Agencia de IA para clínicas: web que convierte, bot de WhatsApp, CRM y automatizaciones que llenan tu agenda.",
    href: "#struvemkt",
  },
  {
    id: "productos",
    tag: "04",
    color: "amber",
    title: "Productos Digitales",
    text: "Ebooks y cursos on-demand para formarse en gestión de salud, transformación digital e inteligencia artificial.",
    href: "#productos",
  },
];

export const consultingServices = [
  {
    num: "01",
    name: "Diagnóstico 360 de Gestión Clínica",
    category: "Gestión Clínica",
    text: "La fotografía completa de tu operación. El primer paso para cualquier mejora real y sostenible.",
    price: "$500",
    unit: "pago único · 2 semanas",
    color: "teal",
    steps: [
      { title: "Sesión 1 — Levantamiento", text: "Análisis completo de tu operación: procesos, personas, indicadores, tecnología y cultura organizacional. 90 minutos." },
      { title: "Sesión 2 — Validación", text: "Presentación de hallazgos preliminares y profundización en áreas clave con el equipo directivo. 90 minutos." },
      { title: "Informe Ejecutivo", text: "Documento de 10-15 páginas con hallazgos, causas raíz y plan de acción priorizado por impacto y facilidad." },
      { title: "Sesión de Presentación", text: "Presentación del informe final, con espacio para preguntas y definición de próximos pasos. 60 minutos." },
    ],
  },
  {
    num: "02",
    name: "Programa de Optimización Operativa",
    category: "Operativa",
    text: "Acompañamiento mensual recurrente para implementar mejoras con indicadores y resultados reales.",
    price: "$700–$900",
    unit: "por mes · mínimo 3 meses",
    color: "blue",
    steps: [
      { title: "Mes 1", text: "Diagnóstico de los 3 problemas principales, diseño del plan de acción y definición de KPIs y tablero de control." },
      { title: "Mes 2", text: "Revisión de avance con datos reales, optimización de procesos identificados y diseño de herramientas de gestión." },
      { title: "Mes 3", text: "Consolidación de mejoras implementadas, entrenamiento al equipo y propuesta de continuidad y escalamiento." },
    ],
  },
  {
    num: "03",
    name: "Talleres Ejecutivos",
    category: "Formación Directiva",
    text: "Formación práctica para equipos directivos en gestión eficiente del sector salud.",
    price: "$120–$150",
    unit: "por persona · grupo de 8-15 · 4 sesiones",
    color: "violet",
    steps: [],
  },
  {
    num: "04",
    name: "Desarrollo de Sistemas de Gestión de la Calidad",
    category: "Consultoría Personalizada",
    text: "Diseño e implementación de tu sistema de gestión de calidad, alineado a normativa vigente y a la realidad operativa de tu institución.",
    price: "",
    unit: "consultoría personalizada",
    color: "amber",
    steps: [],
  },
  {
    num: "05",
    name: "Desarrollo y Acompañamiento en Plan de Negocios",
    category: "Estrategia",
    text: "Construcción de tu plan de negocios y acompañamiento en su ejecución, de la idea a un modelo viable y financiable.",
    price: "Según proyecto",
    unit: "se personaliza según alcance",
    color: "violet",
    steps: [],
  },
  {
    num: "06",
    name: "Planeación Estratégica Ágil en Salud",
    category: "Estrategia",
    text: "Desarrollo y acompañamiento de planeación estratégica ágil aplicada al sector salud, adaptada al contexto y ritmo real de tu institución.",
    price: "Según proyecto",
    unit: "se personaliza según alcance",
    color: "blue",
    steps: [],
  },
];

export const consultingResults = [
  { value: "15–30%", label: "Reducción de costos operativos", note: "En promedio en los primeros 3 meses de intervención" },
  { value: "2–4×", label: "Mayor velocidad de procesos clave", note: "Reducción de tiempos muertos y retrabajos documentados" },
  { value: "8.5+", label: "Satisfacción del paciente (NPS)", note: "Impacto directo de la mejora operativa en la experiencia" },
];

export const consultingProcess = [
  { num: "01", title: "Reunión exploratoria", text: "20 min gratuitos. Conversamos sobre tu realidad y definimos si hay fit. Sin compromiso." },
  { num: "02", title: "Propuesta personalizada", text: "En 48h te envío una propuesta ajustada a tu situación específica y tu presupuesto." },
  { num: "03", title: "Diagnóstico inicial", text: "Iniciamos con el Diagnóstico 360 para conocer a fondo tu operación antes de proponer soluciones." },
  { num: "04", title: "Plan de acción", text: "Definimos juntos las prioridades y el plan de trabajo mes a mes con indicadores claros." },
  { num: "05", title: "Implementación", text: "Trabajamos con tu equipo para ejecutar los cambios, no solo recomendarlos." },
  { num: "06", title: "Seguimiento y mejora", text: "Medimos resultados, ajustamos el rumbo y seguimos mejorando de forma continua." },
];

export const faq = [
  {
    q: "¿Cuánto tiempo tarda en verse resultados?",
    a: "En el Diagnóstico 360 ya tienes un plan de acción al final de la segunda semana. En el Programa de Optimización los primeros resultados medibles aparecen entre el mes 1 y el mes 2, dependiendo de la velocidad de implementación del equipo.",
  },
  {
    q: "¿Funciona para una clínica pequeña o solo para hospitales grandes?",
    a: "El modelo está diseñado específicamente para instituciones medianas y pequeñas: clínicas privadas, consultorios especializados y centros de salud que no tienen acceso a consultoras internacionales pero sí necesitan resultados profesionales.",
  },
  {
    q: "¿Necesito conocimientos previos de gestión?",
    a: "No. Una de las fortalezas de trabajar con Gustavo Struve es adaptar el lenguaje y las herramientas a la realidad de cada institución. Trabajamos con lo que ya existe y mejoramos desde ahí.",
  },
  {
    q: "¿Cómo funciona el precio del plan de negocios o del sistema de gestión de calidad?",
    a: "Ambos se cotizan según el alcance real de tu proyecto — tamaño de la institución, complejidad y tiempo estimado. En la reunión exploratoria definimos el alcance y en 48h recibes una propuesta con precio cerrado.",
  },
  {
    q: "¿Ofrecen marketing digital e inteligencia artificial para mi clínica?",
    a: "Sí, a través de Struve MKT, nuestra agencia de IA para el sector salud: webs de conversión, embudos de pacientes en redes, bots de WhatsApp que agendan, CRM con IA, automatizaciones y agentes de IA. Todo se diseña cumpliendo la Ley Orgánica de Protección de Datos Personales (LOPDP) de Ecuador, los bots no dan consejo médico y un humano aprueba lo que llega a los pacientes. Los sistemas se instalan en 3 a 6 semanas y los precios están publicados en struvemkt.com.",
  },
];

export const kliniq = {
  name: "KLINIQ 24/7",
  url: "/kliniq",
  demoUrl: "https://www.kliniq247.com/",
  slogan: "Tu consultorio, en control. Las 24 horas.",
  pitch:
    "El sistema operativo de tu consultorio médico: centraliza cada proceso desde la primera cita hasta la última factura, disponible las 24 horas, los 7 días de la semana.",
  value:
    "KLINIQ 24/7 elimina la fragmentación administrativa de tu consultorio o clínica, reuniendo en una sola plataforma en la nube todo lo que necesitas para gestionar tu práctica — sin importar la hora ni el dispositivo.",
  differentiators: [
    "Gestión clínica completa (agenda + historia clínica + recetas + facturación)",
    "Facturación electrónica SRI nativa, con XML firmado y autorización automática",
    "Telemedicina integrada, sin apps de terceros",
    "Cumplimiento normativo ecuatoriano desde el primer día (MSP, SRI, LOPDP)",
    "Módulo de Gestión de Calidad en Salud: reporte de eventos y planes de acción",
  ],
  modules: [
    { name: "Agenda", text: "Gestión de citas, recordatorios automáticos, calendario por médico." },
    { name: "Historia Clínica", text: "HCE estructurada, evoluciones, antecedentes, plantillas por especialidad." },
    { name: "Facturación SRI", text: "Facturación electrónica, XML firmado y autorización automática." },
    { name: "WhatsApp", text: "Recordatorios de cita por WhatsApp en un clic. Bot de agendamiento próximamente." },
    { name: "Telemedicina", text: "Videoconsulta integrada, sala de espera virtual, grabación opcional." },
    { name: "Gestión de Calidad", text: "Reporte de eventos adversos, análisis causal (RCA) y planes de acción con seguimiento." },
  ],
  plans: [
    { name: "Básico", desc: "$29/mes · hasta 2 usuarios", features: ["Pacientes ilimitados · hasta 800 atenciones al año", "Agenda, HCE, recetas y facturación SRI", "Control de inventarios y recordatorios por WhatsApp"] },
    { name: "Profesional", desc: "$89/mes · más popular", features: ["Hasta 5 usuarios · atenciones ilimitadas", "Telemedicina, reportes avanzados y NPS", "Gestión de Calidad con guía paso a paso"] },
    { name: "Completo", desc: "$149/mes · todo incluido", features: ["Hasta 15 usuarios · pacientes ilimitados", "Médico, Odontología y Psicología", "Eventos adversos, 99% de disponibilidad y soporte prioritario"] },
    { name: "Clínica a medida", desc: "Varias especialidades o sedes", features: ["Plan Completo configurado para tu operación", "Migración de datos y capacitación en sitio"] },
  ],
};

export type DigitalProduct = {
  title: string;
  format: string;
  description: string;
  status: "live" | "soon";
  url?: string;
  coverImage?: string;
};

export const digitalProducts: DigitalProduct[] = [
  {
    title: "Calidad Práctica",
    format: "Ebook",
    description: "Guía de implementación para dirigir un sistema de gestión de calidad real en tu clínica, sin departamento de calidad ni burocracia — con plan de 90 días, matrices de riesgo y plantillas descargables.",
    status: "live",
    url: "https://go.hotmart.com/U107314702D?dp=1",
    coverImage: "/images/products/calidad-practica.jpg",
  },
  {
    title: "De la Idea al Negocio Rentable",
    format: "Ebook",
    description: "Guía práctica para emprender un negocio de comida rápida, de la idea al primer cliente.",
    status: "live",
    url: "https://go.hotmart.com/L103986937J",
    coverImage: "/images/products/idea-a-negocio-rentable.jpg",
  },
  {
    title: "Emprende Desde Cero",
    format: "Ebook",
    description: "Guía realista para crear ingresos en 90 días, sin fórmulas mágicas.",
    status: "live",
    url: "https://go.hotmart.com/Y104464949S",
    coverImage: "/images/products/emprende-desde-cero.jpg",
  },
  {
    title: "Introducción a la Inteligencia Artificial",
    format: "Curso",
    description: "Curso completo para perder el miedo a la IA y empezar a aplicarla en el día a día.",
    status: "live",
    url: "https://go.hotmart.com/U104303889M",
    coverImage: "/images/products/introduccion-ia.jpg",
  },
];

export const about = {
  name: "Gustavo L. Struve A.",
  title: "Consultor Principal · MBA · Mgtr. Gerencia en Salud",
  bio: [
    "MBA y Máster en Gerencia en Salud, con más de 20 años de experiencia liderando operaciones en el sector salud en Ecuador y Latinoamérica.",
    "Ha ocupado cargos gerenciales en empresas de distintos sectores — salud, banca y retail — entre ellos Gerente Regional en VERIS, liderando equipos de más de 200 personas. Docente universitario en gestión de salud, formando a la próxima generación de directivos del sector.",
    "Desde 2013 es fundador y CEO de Gustavo Struve Consultoría Integral, acompañando al sector salud y a otros sectores con metodologías modernas de gestión — mejorando resultados operativos y optimizando la relación con cada cliente que asesora. También es fundador de KliniQ 24/7, software de gestión clínica, y de Struve MKT, agencia de IA y marketing para clínicas.",
  ],
  credentials: [
    "MBA · Formación ejecutiva",
    "CEO GSCI desde 2013",
    "200+ colaboradores liderados",
    "Docente universitario · Gestión de Salud",
    "Salud · Banca · Retail",
  ],
};

export const contact = {
  headline: "El siguiente paso es tuyo.",
  text: "Una conversación de 20 minutos puede ser el inicio de la transformación que tu institución necesita.",
  steps: [
    { num: "01", title: "Escríbeme hoy", text: "Un mensaje corto a WhatsApp o email con el nombre de tu institución y el área que más te preocupa." },
    { num: "02", title: "Agenda la llamada", text: "Eliges tú mismo el horario que más te convenga en mi calendario. Sin ida y vuelta de mensajes, sin costo." },
    { num: "03", title: "Conversamos sin compromiso", text: "Te escucho, te hago las preguntas correctas y te digo con honestidad si puedo ayudarte y cómo." },
    { num: "04", title: "Recibe tu propuesta", text: "En 48 horas tienes una propuesta personalizada con precio, alcance y próximos pasos concretos." },
  ],
};

export const tutor = {
  // Interruptor del tutor: mientras dure el módulo, true. Al terminar, cambiar a false
  // y /tutor deja de existir (404) y el widget deja de cargarse. Para otra clase, volver a true.
  enabled: true,
  agentId: "agent_3001m9ex0zbnfgebh5tc6vhspp32",
  name: "Mateo",
  module: "Economía y Finanzas en Salud",
  program: "Maestría en Gerencia de Instituciones de Salud",
  headline: "Mateo, tu tutor de Economía y Finanzas en Salud.",
  subheadline:
    "Habla o escríbele cuando quieras: te explica conceptos, resuelve tus dudas del módulo y te acompaña con ejemplos reales de la gestión de salud.",
  steps: [
    {
      num: "01",
      title: "Abre la conversación",
      text: "Toca el botón de Mateo y elige llamar por voz o chatear por texto. No necesitas crear una cuenta.",
    },
    {
      num: "02",
      title: "Pregunta como en clase",
      text: "Pídele que te explique un concepto, que te guíe en un ejercicio paso a paso o que te dé otro ejemplo hasta que lo veas claro.",
    },
    {
      num: "03",
      title: "Vuelve cuando lo necesites",
      text: "Está disponible de día, de noche y en tus ratos libres. Cada conversación empieza de cero.",
    },
  ],
  helpsWith: [
    "Costo de oportunidad aplicado a camas, quirófanos y presupuestos",
    "Costo-efectividad y evaluación económica de intervenciones",
    "Modelos de aseguramiento y financiamiento en salud",
    "Presupuestos y asignación de recursos en instituciones de salud",
    "Fórmulas y ejercicios del módulo, explicados variable por variable",
  ],
  doesNotHelpWith: [
    "Notas, revisiones de examen o actas de calificaciones",
    "Trámites administrativos, matrículas o excepciones",
  ],
  exampleQuestion: "¿Qué es el costo de oportunidad en un hospital?",
  exampleAnswer:
    "Excelente pregunta. Es lo que dejas de ganar al elegir una opción. Si asignas la última cama de UCI a una cirugía programada, el costo de oportunidad es el paciente de urgencias que esa cama pudo recibir. ¿Tiene sentido hasta aquí?",
  disclaimer:
    "Mateo es un asistente de inteligencia artificial: puede equivocarse. Contrasta lo que te diga con el sílabo y los materiales del módulo, y no compartas datos personales ni de pacientes en la conversación.",
};

export const struvemkt = {
  eyebrow: "03 — Struve MKT",
  headline: "Tu clínica, funcionando con IA.",
  text: "Struve MKT es la agencia de IA para el sector salud: webs, embudos de pacientes, bots de WhatsApp, CRM y automatizaciones que llenan tu agenda y ordenan tu operación, con la protección de datos de salud resuelta desde el diseño.",
  pieces: [
    { name: "Web de conversión", text: "Un sitio rápido, pensado para que el paciente agende. Preparado para Google y para los buscadores de IA." },
    { name: "Embudo de pacientes en redes", text: "Campañas en Meta conectadas a una landing y a un seguimiento automático por WhatsApp, medido hasta la cita." },
    { name: "Bot de WhatsApp con IA", text: "Responde en segundos, a cualquier hora: horarios, precios, seguros y reservas. Deriva a una persona cuando hace falta." },
    { name: "CRM con IA", text: "Todos los contactos en un solo lugar, calificados por IA y con seguimiento automático." },
    { name: "Automatización de procesos", text: "Confirmaciones, recordatorios, encuestas y reportes que dejan de depender de tu equipo." },
    { name: "Dashboard con agentes de IA", text: "Tus indicadores en un tablero vivo y agentes que preparan seguimientos y borradores para que tú apruebes." },
  ],
  guarantees: [
    "Protección de datos de pacientes (LOPDP) desde el diseño",
    "Bots que informan y agendan, nunca dan consejo médico",
    "Un humano aprueba lo que llega a pacientes o mueve dinero",
    "Integración nativa con KliniQ 24/7",
  ],
  cta: "Visitar Struve MKT",
  ctaSecondary: "Agendar diagnóstico",
  note: "Sistemas funcionando en 3 a 6 semanas. Precios publicados en struvemkt.com.",
};
