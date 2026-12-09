export const portfolioSectors = [
    {
        slug: 'agua',
        tag: 'agua',
        label: 'Agua',
        title: 'Proyectos de agua: modelación hidráulica y software — Fluit',
        description: 'Proyectos de agua del equipo de Fluit: modelación hidráulica, gemelos digitales, plugins de QGIS, predicción hídrica y digitalización de redes.',
    },
    {
        slug: 'fintech',
        tag: 'fintech',
        label: 'Fintech',
        title: 'Proyectos fintech: plataformas de pagos — Fluit',
        description: 'Proyectos fintech del equipo de Fluit: pagos internacionales, escalado ante picos de tráfico, automatización financiera e integración de empresas adquiridas.',
    },
    {
        slug: 'retail',
        tag: 'retail',
        label: 'Retail',
        title: 'Proyectos de retail: datos y analítica — Fluit',
        description: 'Proyectos de retail del equipo de Fluit: analítica para moda, optimización de stock, arquitectura orientada a eventos y datos de negocio accesibles.',
    },
    {
        slug: 'logistica',
        tag: 'logística',
        label: 'Logística',
        title: 'Proyectos de logística: software para operadores — Fluit',
        description: 'Proyectos de logística del equipo de Fluit: plataformas para operadores logísticos, integración con agencias y ecommerce y predicción de contenedores.',
    },
    {
        slug: 'open-source',
        tag: 'open source',
        label: 'Open Source',
        title: 'Proyectos open source: QGIS y predicción hídrica — Fluit',
        description: 'Proyectos open source del equipo de Fluit: plugins de QGIS para redes de abastecimiento y predicción hídrica para sequías, inundaciones y riego.',
    },
    {
        slug: 'salud',
        tag: 'salud',
        label: 'Salud',
        title: 'Proyectos de salud: seguimiento de pacientes — Fluit',
        description: 'Proyectos de salud del equipo de Fluit: planificación del entrenamiento de pacientes, seguimiento de su evolución y coordinación con el hospital.',
    },
    {
        slug: 'consultoria',
        tag: 'consultoría',
        label: 'Consultoría',
        title: 'Proyectos de consultoría: plataformas de diagnóstico — Fluit',
        description: 'Proyectos de consultoría del equipo de Fluit: diagnóstico de la cultura de la innovación, cálculo de índices y generación automática de informes.',
    },
    {
        slug: 'movilidad',
        tag: 'movilidad',
        label: 'Movilidad',
        title: 'Proyectos de movilidad: motosharing y alquiler — Fluit',
        description: 'Proyectos de movilidad del equipo de Fluit: motosharing, monitorización de servicios, facturación electrónica e integraciones para alquiler de motos.',
    },
    {
        slug: 'construccion',
        tag: 'construcción',
        label: 'Construcción',
        title: 'Proyectos de construcción: plataformas BIM — Fluit',
        description: 'Proyectos de construcción del equipo de Fluit: auditoría técnica de plataformas BIM, plan de mejoras priorizado y evolución de su seguridad y operación.',
    },
];

export const sectorPath = (sector) => `/portfolio/${sector.slug}`;
