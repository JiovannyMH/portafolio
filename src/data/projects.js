export const profile = {
  name: 'Jiovanny Francisco Morales Hernandez',
  role: 'Ingeniero de Sistemas | Desarrollador Mid de Odoo | Especialista en IoT y Full-Stack',
  bio: 'Me enfoco en construir soluciones robustas, escalables y alineadas con objetivos de negocio.',
  photo: '/Jiovanny_portafolio.png',
}
export const projects = [
  {
    id: 'morak-proyect',
    title: 'Aplicacion movil para el TREP de partido politico y CNA',
    tagline: 'APK para la Recepcion, Transmisión y Validación de Datos Electorales del año 2025',
    description:
      'Aplicacion movil para la Recepcion, Transmisión y Validación de Datos Electorales.',
    flow: [
      'Este proyecto fue desarrollado para el TREP del Partido Liberal y del CNA durante las elecciones de 2025 en Honduras, con el objetivo de capturar y transmitir resultados electorales de forma rapida, confiable y auditada desde cada junta receptora.',
      'Mi rol fue en el desarrollo del módulo de entrada de datos, donde implementamos una arquitectura de validación en el lado del cliente',
      'La aplicacion movil guiaba al usuario paso a paso: autenticacion segura, seleccion de junta, registro de votos por partido, votos en blanco y votos nulos, validaciones de consistencia y carga de evidencia fotografica del acta.',
      'Una vez completada la captura, el sistema generaba automaticamente el resumen del acta y ejecutaba controles de integridad antes del envio, reduciendo errores de digitacion y mejorando la trazabilidad del proceso.',
      'Finalmente, las actas y sus resultados se enviaban en tiempo real a un dashboard central de monitoreo para seguimiento operativo, consolidacion de datos y toma de decisiones durante la jornada electoral.',
    ],
    stack: ['Flutter', 'Dart', 'PostgreSQL', 'AWS', 'Firebase', 'Data Integrity '],
    cover: '/proyectoMorak.png',
    gallery: ['/trep1.png', '/trep2.png', '/trep3.png', '/trep4.png', '/trep5.png', '/trep6.png', '/trep7.png'
      , '/trep8.png', '/trep9.png', '/trep10.png', '/trep11.png', '/trep12.png'
    ],
    dashboardGallery: ['/dash1.jpeg', '/dash2.jpeg', '/dash3.jpeg', '/dash4.png', '/dash5.png', '/dash6.png'],
    video: 'https://youtu.be/WZqje7p_0oE',
  },
  {
    id: 'proyect-biometric',
    title: 'Plataforma Cloud para Gestión Masiva de Dispositivos Biométricos',
    tagline: 'Panel visual para metricas en tiempo real.',
    description:
      'Dashboard web para gestionar ecosistemas de control de acceso biométrico a nivel empresarial.',
    flow: [
      'Este proyecto es un dashboard web para la gestion operativa de un ecosistema de control de acceso biometrico. Su objetivo principal es centralizar en una sola interfaz la administracion de ubicaciones (centros, edificios y aulas), dispositivos biometricos, usuarios/personas, registros de asistencia/acceso y comandos remotos a dispositivos.',
      'En terminos de negocio, resuelve la necesidad de monitorear y operar una red de equipos biometricos de forma rapida, visual y escalable.',
      'El sistema consolida datos desde multiples fuentes biometricas en un solo panel, permitiendo visualizar metricas de asistencia, acceso y ocupacion en tiempo real.',
      'Se calculan metricas clave (estadisticas de acceso, patrones de ocupacion, alertas de anomalias) y se actualizan visualmente en tiempo real a traves de dashboards interactivos.',
      'El usuario puede analizar tendencias, generar reportes y tomar decisiones operativas basadas en datos visuales consolidados de toda la red de dispositivos.',
    ],
    stack: ['Python', 'FastAPI', 'AWS', 'PostgreSQL', 'websockets'],
    cover: '/biometric-port.png',
    gallery: ['/biometric1.png', '/biometric2.png', '/biometric2,1.png', '/biometric2,3.png', '/biometric3.png', '/biometric4.png', '/biometric5.png', '/biometric6.png'],
    video: 'https://youtu.be/Z6pqtyZ3cxY',
  },
]
