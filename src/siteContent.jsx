import {
    Droplets,
    Code2,
    Activity,
    Users,
    Target,
    BrainCircuit,
    Cpu,
} from 'lucide-react';

export const waterServices = [
    {
        icon: <Droplets />,
        title: "Planificación Hídrica",
        desc: "Modelos, calidad y escorrentía."
    },
    {
        icon: <Activity />,
        title: "Redes & Abastecimiento",
        desc: "Modelos hidráulicos y saneamiento."
    },
    {
        icon: <Code2 />,
        title: "Software para el Agua",
        desc: "Herramientas y automatizaciones a medida."
    },
    {
        icon: <Cpu />,
        title: "IA & Datos Hídricos",
        desc: "Datos, GIS e IA aplicada."
    }
];

export const techServices = [
    {
        icon: <Target />,
        title: "Visión de Producto",
        desc: "Negocio, usuario y tecnología."
    },
    {
        icon: <BrainCircuit />,
        title: "IA Nativa",
        desc: "Modelos y automatización."
    },
    {
        icon: <Code2 />,
        title: "Desarrollo a Medida",
        desc: "Fullstack, APIs y datos."
    },
    {
        icon: <Activity />,
        title: "DevOps & Plataforma",
        desc: "Infraestructura y CI/CD."
    }
];

export const waterClientLogos = [
    { src: "logo-aquatic-informatics.png", alt: "Aquatic Informatics", url: "https://aquaticinformatics.com" },
    { src: "logo-iiama.png", alt: "IIAMA", url: "https://iiama.upv.es" },
    { src: "logo-qatium.svg", alt: "Qatium", url: "https://qatium.com" },
    { src: "logo-upv.png", alt: "Universitat Politècnica de València", url: "https://www.upv.es" }
];

export const softwareClientLogos = [
    { src: "logo-cooltra.svg", alt: "Cooltra", url: "https://cooltra.com/es/" },
    { src: "logo-ibim.png", alt: "IBIM", url: "https://www.ibim.es" },
    { src: "logo-innoquotient.png", alt: "InnoQuotient", url: "https://www.innoquotient.com/es/?utm_source=fluit&utm_medium=referral&utm_campaign=portfolio" },
    { src: "loginser-logo.svg", alt: "Loginser", url: "https://loginser.es" }
];

export const identityCards = [
    { icon: <Droplets size={28} />, title: 'Ingeniería Hidráulica',  desc: 'Tu consultora de recursos hídricos. Modelación, planificación y conexión directa con centros de investigación de referencia.' },
    { icon: <Code2 size={28} />,    title: 'Desarrollo de Software', desc: 'Tu equipo de desarrollo externo. Creamos herramientas a medida que resuelven problemas reales.' },
    { icon: <BrainCircuit size={28} />, title: 'IA & Datos',         desc: 'Especialistas en integrar inteligencia artificial y análisis de datos en tus procesos y productos.' },
    { icon: <Users size={28} />,    title: 'Cooperativa Social',     desc: 'Personas antes que beneficios. Priorizamos la calidad, el compromiso y las relaciones a largo plazo.' },
];

export const founders = [
    { name: 'Edgar Belda',      photo: 'edgar.webp',   role: 'Full-stack · Hidráulica',      linkedin: 'edgarbelda' },
    { name: 'Elena Melchor',    photo: 'elena.webp',   role: 'Full-stack · Backend · GIS',   linkedin: 'emelgil' },
    { name: 'Néstor Lerma',     photo: 'nestor.webp',  role: 'Full-stack · Hidráulica',      linkedin: 'neslerel' },
    { name: 'Vicente Baixauli', photo: 'vicente.webp', role: 'Full-stack · Plataforma · IA', linkedin: 'vibaiher' },
];
