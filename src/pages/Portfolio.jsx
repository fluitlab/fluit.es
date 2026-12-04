import { useState } from 'react';
import { useMeta } from '../hooks/useMeta';
import { useInView } from '../hooks/useInView';
import { Link } from 'react-router-dom';
import { portfolioSectors, sectorPath } from '../portfolioSectors';
import {
    ArrowRight,
    Box,
    Briefcase,
    ExternalLink,
    Rocket,
    X,
} from 'lucide-react';

const teamPhotos = {
    Edgar: { photo: 'edgar.webp', name: 'Edgar' },
    Elena: { photo: 'elena.webp', name: 'Elena' },
    Néstor: { photo: 'nestor.webp', name: 'Néstor' },
    Vicente: { photo: 'vicente.webp', name: 'Vicente' },
};

const PortfolioHero = () => (
    <header className="hero portfolio-hero">
        <div className="container">
            <div className="hero-content portfolio-hero__content">
                <h1 className="portfolio-hero__title">Portfolio</h1>
                <p className="hero-p portfolio-hero__intro">
                    Proyectos que hemos desarrollado y empresas donde hemos crecido.
                </p>
            </div>
        </div>
    </header>
);

const cardPastel = (project) => {
    if (project.category === 'product') return 'lilac';
    const sector = portfolioSectors.find(({ tag }) => tag === project.tags?.[0]);
    return sector?.pastel ?? 'mint';
};

const ProjectCard = ({ project, index }) => {
    const [ref, inView] = useInView();

    return (
    <article
        ref={ref}
        className={`pcard${inView ? ' pcard--visible' : ''}`}
        style={{ '--reveal-index': index, '--pcard-pastel': `var(--pastel-${cardPastel(project)})` }}
    >
        <div className="pcard__side">
            {(project.image || project.compositeImages || project.logo) && (
                <div className="pcard__img-wrap">
                    {project.compositeImages ? (
                        <div className="pcard__composite">
                            <img
                                className="pcard__composite-main"
                                src={project.compositeImages[2]}
                                alt={`${project.title} resultado`}
                                loading="lazy"
                                decoding="async"
                            />
                            <img
                                className="pcard__composite-secondary"
                                src={project.compositeImages[1]}
                                alt={`${project.title} proceso`}
                                loading="lazy"
                                decoding="async"
                            />
                            <img
                                className="pcard__composite-accent"
                                src={project.compositeImages[0]}
                                alt={`${project.title} interfaz`}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    ) : project.image ? (
                        <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                    ) : (
                        <span className="pcard__logo">
                            <img src={project.logo} alt={`Logo de ${project.title}`} loading="lazy" decoding="async" />
                        </span>
                    )}
                    <span className={`pcard__badge pcard__badge--${project.category}`}>
                        {project.category === 'portfolio'
                            ? <><Rocket size={12} /> Cliente</>
                            : project.category === 'product'
                                ? <><Box size={12} /> Producto propio</>
                                : <><Briefcase size={12} /> Experiencia laboral</>}
                    </span>
                </div>
            )}

            <div className="pcard__intro">
                <div className="pcard__header">
                    <h2 className="pcard__title">{project.title}</h2>
                    <div className="pcard__team">
                        {project.team.map((member, i) => {
                            const info = teamPhotos[member];
                            return (
                                <span key={i} className="pcard__avatar" title={info.name}>
                                    <img
                                        src={`/assets/${info.photo}`}
                                        alt={info.name}
                                loading="lazy"
                                decoding="async"
                            />
                                </span>
                            );
                        })}
                    </div>
                </div>

                {project.role && (
                    <p className="pcard__role">{project.role}</p>
                )}

                {project.page && (
                    <Link to={project.page} className="pcard__link">
                        Ver producto <ArrowRight size={14} />
                    </Link>
                )}

                {project.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pcard__link"
                    >
                        Ver proyecto <ExternalLink size={14} />
                    </a>
                )}

                {project.links && (
                    <div className="pcard__links">
                        {project.links.map(({ label, url }) => (
                            <a
                                key={url}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pcard__link"
                            >
                                {label} <ExternalLink size={14} />
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </div>

        <div className="pcard__body">
            <p className="pcard__desc">
                {Array.isArray(project.description)
                    ? project.description.join(' ')
                    : project.description}
            </p>

            {project.contributions && (
                <div className="pcard__section">
                    <h3 className="pcard__section-title">Contribuciones</h3>
                    <ul className="pcard__list">
                        {project.contributions.map((c, i) => (
                            <li key={i}>
                                <ArrowRight size={14} />
                                <span>{c}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {project.works && (
                <div className="pcard__section">
                    <h3 className="pcard__section-title">Proyectos asociados</h3>
                    <ul className="pcard__list">
                        {project.works.map((w, i) => (
                            <li key={i}>
                                <ArrowRight size={14} />
                                <span>{w}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {project.quote && (
                <figure className="pcard__quote">
                    <blockquote>{project.quote.text}</blockquote>
                    <figcaption>{project.quote.author}</figcaption>
                </figure>
            )}

            {project.technologies && (
                <div className="pcard__section">
                    <h3 className="pcard__section-title">Tecnologías</h3>
                    <div className="pcard__tags">
                        {project.technologies.map((t, i) => (
                            <span key={i} className="pcard__tag">{t}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    </article>
    );
};

const keepScroll = { keepScroll: true };

export const Portfolio = ({ sector: activeSector }) => {
    useMeta(activeSector ? sectorPath(activeSector) : '/portfolio');

    const activeTag = activeSector?.tag;
    const [activeCategory, setActiveCategory] = useState(null);

    const projects = [
        {
            title: 'Qatium',
            category: 'experience',
            tags: ['agua'],
            team: ['Edgar', 'Elena', 'Néstor', 'Vicente'],
            role: 'Producto, desarrollo e investigación',
            description: 'Plataforma de gestión inteligente del agua. Contribuimos con modelación hidráulica, gemelos digitales, sensórica y desarrollo de plugins para clientes.',
            contributions: [
                'Modelación hidráulica con Epanet, EpanetJS y TypeScript',
                'Gemelos digitales y sinópticos personalizados',
                'Gestión de sensórica y telelectura',
                'Calibración, inferencia y validación de modelos',
                'Conectores GIS y generación automática de modelos',
                'Sistemas de alerta temprana y plugins a medida'
            ],
            technologies: [
                'Docker', 'React', 'TypeScript', 'Jest', 'Python', 'Node.js',
                'Mapbox', 'Elastic', 'Mixpanel', 'Honeycomb', 'Jira', 'Trello',
                'Miro', 'Tinybird'
            ],
            link: 'https://qatium.com',
            image: `/assets/qatium.webp`
        },
        {
            title: 'Depuradora Quart Benàger',
            category: 'experience',
            tags: ['agua'],
            team: ['Elena'],
            role: 'Desarrollo de software de monitorización',
            description: 'Gemelo digital de los tanques de la depuradora para optimizar el consumo de biogás autoproducido en sus propios procesos. Desarrollamos el frontend y el backend completo, incluyendo el ajuste del modelo de ecuaciones en Scilab y la integración con sensores de la planta a través de Nexus para monitorización y control en tiempo real.',
            contributions: [
                'Desarrollo del frontend de monitorización en Angular',
                'API REST en Node.js para la gestión de datos de sensores',
                'Ajuste y calibración del modelo de ecuaciones en Scilab',
                'Integración con sensores de la planta vía Nexus'
            ],
            technologies: [
                'Angular', 'Node.js', 'Nexus', 'Scilab', 'MongoDB'
            ],
            image: `/assets/depuradora.webp`
        },
        {
            title: 'QGISRed',
            category: 'portfolio',
            tags: ['agua', 'open source'],
            team: ['Edgar', 'Elena', 'Néstor'],
            role: 'Desarrollo y liderazgo técnico del plugin',
            description: 'Plugin de QGIS para modelar, analizar y planificar redes de abastecimiento urbano. Digitalización de redes, simulación de escenarios y cálculo de presiones en puntos críticos.',
            contributions: [
                'Digitalización y edición gráfica de redes de abastecimiento',
                'Simulación hidráulica con motor Epanet integrado',
                'Herramientas de verificación y corrección topológica de redes',
                'Generación de informes y exportación de resultados'
            ],
            technologies: [
                'C#', 'XAML', 'Python', 'QGIS'
            ],
            link: 'https://qgisred.upv.es',
            image: `/assets/qgisred.webp`
        },
        {
            title: 'Water4Cast',
            category: 'portfolio',
            tags: ['agua', 'open source'],
            team: ['Edgar', 'Néstor'],
            role: 'Desarrollo fullstack',
            description: 'Plataforma de predicción hídrica que integra datos meteorológicos, ecohidrológicos y agronómicos. Diseñada para anticipar sequías, inundaciones y optimizar el riego.',
            contributions: [
                'Visor GIS interactivo sobre OpenStreetMaps',
                'Sistema de autenticación y perfiles de usuario',
                'Consulta de datos por punto geográfico y filtros temporales',
                'Paneles personalizables por cuenca, parcela o punto de control'
            ],
            technologies: [
                'HTML', 'CSS', 'TypeScript', 'OpenStreetMaps'
            ],
            link: 'https://water4cast.webs.upv.es',
            image: `/assets/water4cast.webp`
        },
        {
            title: 'Flywire',
            category: 'experience',
            tags: ['fintech'],
            team: ['Vicente'],
            role: 'Desarrollo de producto de la plataforma de pagos',
            description: 'Plataforma global de pagos internacionales para educación, salud y viajes. Escalado para picos de tráfico en admisiones universitarias, automatización de operaciones financieras e integración técnica de empresas adquiridas.',
            contributions: [
                'Escalado de plataforma para picos de miles de pagos en horas',
                'Automatización de operaciones bancarias y gestión de pagos internacionales',
                'Integración técnica de empresas adquiridas (M&A)',
                'Plataforma IaaS interna para mejorar la experiencia de desarrollo'
            ],
            technologies: [
                'Ruby', 'Rails', 'Sinatra', 'React', 'RabbitMQ', 'Elasticsearch',
                'AWS', 'Docker', 'Terraform', 'PostgreSQL'
            ],
            link: 'https://www.flywire.com',
            image: `/assets/flywire.webp`
        },
        {
            title: 'Nextail',
            category: 'experience',
            tags: ['retail'],
            team: ['Vicente'],
            role: 'Desarrollo de plataforma y datos',
            description: 'SaaS de retail analytics para optimizar stock y operaciones en moda. Arquitectura event-driven con Kafka para hacer accesibles los datos de negocio a toda la organización.',
            contributions: [
                'Arquitectura event-driven con Kafka y eventos de dominio',
                'Algoritmos de optimización de stock con el equipo de data science',
                'Pipelines de datos para analytics de negocio'
            ],
            technologies: [
                'Ruby', 'Java', 'Python', 'Kafka', 'Kubernetes', 'AWS',
                'Terraform', 'React', 'PostgreSQL'
            ],
            link: 'https://nextail.co',
            image: `/assets/nextail.webp`
        },
        {
            title: 'Fundación Valenciaport',
            category: 'experience',
            tags: ['logística'],
            team: ['Elena'],
            role: 'Desarrollo de la plataforma',
            description: 'Middleware en Node para alimentar una base de datos a partir de CSVs de stock de contenedores que llegaban por mar y tierra al Puerto de Valencia. Los datos alimentaban un motor de predicción en Python que generaba estimaciones de disponibilidad de contenedores a 1-7 días vista, visualizadas en un dashboard con gráficas.',
            contributions: [
                'Middleware en Node.js para ingesta de datos CSV de contenedores',
                'Integración con motor de predicción en Python',
                'Dashboard de visualización de predicciones a 1-7 días',
                'Modelado de base de datos SQL para stock portuario'
            ],
            technologies: [
                'Node.js', 'SQL', 'Python', 'Angular', 'Docker'
            ],
            link: 'https://www.fundacion.valenciaport.com/proyecto/e2rm-empty-equipment-repository-management/',
            image: `/assets/valenciaport.webp`
        },
        {
            title: 'Loginser',
            category: 'portfolio',
            tags: ['logística'],
            team: ['Elena', 'Néstor', 'Vicente'],
            role: 'Desarrollo y mantenimiento de la plataforma logística',
            description: 'Operador logístico integral para empresas y ecommerce, con más de 25 años de experiencia: almacén, preparación de pedidos y envíos nacionales e internacionales. Desarrollamos su plataforma web, integrada con agencias y tiendas online y desplegada en la nube y en sus propias máquinas.',
            contributions: [
                'Seguimiento automático de envíos y pruebas de entrega con cada agencia, incluidos lockers y puntos de recogida',
                'Plugins multiplataforma para que las tiendas online envíen sus pedidos sin salir de su tienda',
                'Portal de pedidos de material para clientes corporativos, con consumo por oficina, inventarios e informes',
                'Dashboards de nivel de servicio, consumo y stock, y alertas de las integraciones en producción',
                'Despliegues automatizados tanto en la nube como en sus propias máquinas'
            ],
            technologies: [
                'Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL',
                'PHP', 'Symfony', 'Docker', 'GitHub Actions', 'AWS', 'OpenAPI',
                'Grafana', 'Shopify', 'PrestaShop'
            ],
            link: 'https://loginser.es',
            logo: `/assets/loginser-logo.svg`
        },
        {
            title: 'InnoQuotient',
            category: 'portfolio',
            tags: ['consultoría'],
            team: ['Edgar', 'Elena', 'Vicente'],
            role: 'Desarrollo y mantenimiento de la plataforma',
            description: 'InnoQuotient es el diagnóstico de cultura de innovación creado por Fran Chuan y Jay Rao (Babson College), con base académica publicada en MIT Sloan Management Review. Se han realizado más de 660 diagnósticos en organizaciones de 34 países, con más de 157.000 personas participantes. Los equipos responden el cuestionario, la plataforma calcula su índice y genera los informes, y Vera, su IA, permite a la dirección interrogar los resultados, compararlos entre ediciones y cruzarlos con su plan estratégico para decidir qué cambiar en la cultura. Mantenemos y evolucionamos la aplicación web, su integración con Vera y su infraestructura Cloud.',
            contributions: [
                'Integración continua y despliegues automatizados en pruebas y producción',
                'Integración de Vera con acceso seguro a los datos, activa solo en los diagnósticos en los que el cliente lo autoriza',
                'Seguridad de la plataforma y protección de los datos de sus clientes',
                'Infraestructura Cloud ajustada a su uso real, con una reducción de la factura del 50 %',
                'Documentación de la arquitectura y del coste de la infraestructura'
            ],
            quote: {
                text: 'Fluit nos ha permitido pasar de una herramienta de diagnóstico a una plataforma con IA que nuestros clientes usan para decidir qué cambiar en su cultura, con la tranquilidad de que sus datos están protegidos.',
                author: 'Fran Chuan, socio director de InnoQuotient'
            },
            technologies: [
                'Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker',
                'GitHub Actions', 'AWS'
            ],
            links: [
                { label: 'Conocer InnoQuotient', url: 'https://www.innoquotient.com/es/?utm_source=fluit&utm_medium=referral&utm_campaign=portfolio' },
                { label: 'Probar la demo de Vera', url: 'https://innoquotient.com/vera-demo?utm_source=fluit&utm_medium=referral&utm_campaign=portfolio' }
            ],
            logo: `/assets/logo-innoquotient.png`
        },
        {
            title: 'Cooltra',
            category: 'portfolio',
            tags: ['movilidad'],
            team: ['Elena', 'Vicente'],
            role: 'Refuerzo del equipo técnico',
            description: 'Motosharing y alquiler de motos en varias ciudades europeas. Damos a su equipo técnico el margen que necesita: resolvemos lo que no puede esperar para que ellos se dediquen a hacer crecer el producto.',
            contributions: [
                'Monitorización unificada de todos sus servicios, con alertas que avisan solo cuando hay algo que revisar',
                'Acceso más seguro a su infraestructura en la nube',
                'Facturación electrónica más fiable y con seguimiento de cada factura',
                'Mejoras en la gestión de contratos y en las integraciones con otros servicios',
                'Plataforma actualizada y servicios críticos más estables'
            ],
            technologies: [
                'Kotlin', 'Ratpack', 'Gradle', 'PostgreSQL', 'RabbitMQ',
                'OpenTelemetry', 'Datadog', 'AWS', 'Terraform', 'GitHub Actions'
            ],
            link: 'https://cooltra.com/es/',
            logo: `/assets/logo-cooltra.svg`
        },
        {
            title: 'Aquatool',
            category: 'portfolio',
            tags: ['agua'],
            team: ['Edgar', 'Néstor'],
            role: 'Desarrollo de módulos y formación internacional',
            description: 'Plataforma de simulación y gestión de recursos hídricos. Colaboramos en los módulos de cálculo y en cursos especializados para ingenieros y gestores.',
            contributions: [
                'Desarrollo de módulos: EvalHid, Caudeco, AqtPlayer, RREA, Mashwin',
                'Cursos internacionales sobre SIMGES, GESCAL y gestión integrada de recursos hídricos'
            ],
            works: [
                'Alto Vinalopó: modelación de alternativas de suministro (Plan Hidrológico del Júcar)',
                'Ministerio del Medio Ambiente de El Salvador: formación online',
                'TYPSA: calibración de modelos de calidad'
            ],
            technologies: [
                'C#', 'VB.NET', 'Windows Forms', 'XAML', 'VBA', 'DotSpatial'
            ],
            link: 'https://aquatool.webs.upv.es',
            image: `/assets/aquatool.webp`
        },
        {
            title: 'Aquarius',
            category: 'portfolio',
            tags: ['agua'],
            team: ['Edgar', 'Néstor'],
            role: 'Desarrollo de herramientas de integración de datos',
            description: 'Suite de herramientas para integrar, limpiar y exportar datos en AQUARIUS. Automatización de flujos de campo y control de calidad con trazabilidad completa.',
            contributions: [
                'Importadores y parsers para archivos Kisters y CSV',
                'Gestión de visitas e inspecciones en lote',
                'Modificación en lote de series temporales con rollback',
                'Exportación a CSV/Excel e informes automáticos en PDF/HTML'
            ],
            technologies: [
                'C#', '.NET', 'CSV Parsing', 'AQUARIUS API/SDK', 'HTML/PDF Generation',
                'Excel Export', 'CLI Tools', 'Logging & Auditing'
            ],
            link: 'https://aquaticinformatics.com/products/aquarius-environmental-water-data-management/',
            image: `/assets/aquarius.webp`
        },
        {
            title: 'DIGINET',
            category: 'product',
            tags: ['agua'],
            team: ['Néstor'],
            role: 'Producto propio',
            description: 'Digitaliza automáticamente planos de redes de agua y saneamiento en formato PDF, transformándolos en capas vectoriales para su procesamiento y generación de un modelo EPANET/SWMM listo para su análisis.',
            technologies: [
                'Python', 'FastAPI', 'GDAL', 'GeoPandas', 'Shapely', 'Rasterio',
                'OpenCV', 'scikit-image', 'PyMuPDF', 'EPANET', 'SWMM',
                'React', 'TypeScript', 'MapLibre'
            ],
            compositeImages: [
                `/assets/diginet-modal.webp`,
                `/assets/diginet-job.webp`,
                `/assets/diginet-result.webp`,
            ],
        },
        {
            title: 'LICITADOR',
            category: 'product',
            tags: ['agua'],
            team: ['Edgar'],
            role: 'Producto propio',
            description: 'App para buscar y monitorizar licitaciones. Centraliza oportunidades, permite filtrar por palabras clave y criterios, y ayuda a hacer seguimiento del proceso desde el hallazgo hasta la presentación.',
            technologies: [
                'Node.js', 'JavaScript', 'Google Apps Script', 'Google Drive', 'PDF.js'
            ],
            image: `/assets/licitador.webp`
        },
        {
            title: 'Margaret',
            category: 'product',
            tags: ['salud'],
            team: [],
            role: 'Producto propio',
            description: 'Margaret conecta a entrenadores y hospital alrededor de cada paciente: planifica y registra el entrenamiento, mide su evolución y mantiene a los dos equipos en contacto.',
            technologies: [
                'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'Recharts',
                'Docker', 'Kamal', 'OpenTelemetry', 'Grafana', 'GitHub Actions'
            ],
            page: '/productos/margaret',
            image: `/assets/margaret-portada.webp`
        }
    ];

    const filtered = projects
        .filter(p => !activeTag || p.tags.includes(activeTag))
        .filter(p => !activeCategory || p.category === activeCategory);

    const hasResultsForTag = (tag) =>
        projects.some(p => p.tags.includes(tag) && (!activeCategory || p.category === activeCategory));

    const hasResultsForCategory = (category) =>
        projects.some(p => p.category === category && (!activeTag || p.tags.includes(activeTag)));

    return (
        <>
            <PortfolioHero />
            <section className="section portfolio-grid-section">
                <div className="container">
                    <div className="pfilter-bar">
                        {portfolioSectors.map(sector => {
                            const isActive = sector === activeSector;

                            if (!isActive && !hasResultsForTag(sector.tag)) {
                                return (
                                    <button key={sector.slug} className="pfilter-chip pfilter-chip--disabled" disabled>
                                        {sector.label}
                                    </button>
                                );
                            }

                            return (
                                <Link
                                    key={sector.slug}
                                    to={isActive ? '/portfolio' : sectorPath(sector)}
                                    state={keepScroll}
                                    className={`pfilter-chip${isActive ? ' pfilter-chip--active' : ''}`}
                                >
                                    {sector.label}
                                    {isActive && <X size={14} />}
                                </Link>
                            );
                        })}
                        <span className="pfilter-separator" />
                        <button
                            className={`pfilter-chip${activeCategory === 'portfolio' ? ' pfilter-chip--active' : ''}${!hasResultsForCategory('portfolio') && activeCategory !== 'portfolio' ? ' pfilter-chip--disabled' : ''}`}
                            onClick={() => hasResultsForCategory('portfolio') && setActiveCategory(activeCategory === 'portfolio' ? null : 'portfolio')}
                            disabled={!hasResultsForCategory('portfolio') && activeCategory !== 'portfolio'}
                        >
                            <Rocket size={14} /> Cliente
                            {activeCategory === 'portfolio' && <X size={14} />}
                        </button>
                        <button
                            className={`pfilter-chip${activeCategory === 'experience' ? ' pfilter-chip--active' : ''}${!hasResultsForCategory('experience') && activeCategory !== 'experience' ? ' pfilter-chip--disabled' : ''}`}
                            onClick={() => hasResultsForCategory('experience') && setActiveCategory(activeCategory === 'experience' ? null : 'experience')}
                            disabled={!hasResultsForCategory('experience') && activeCategory !== 'experience'}
                        >
                            <Briefcase size={14} /> Experiencia laboral
                            {activeCategory === 'experience' && <X size={14} />}
                        </button>
                        <button
                            className={`pfilter-chip${activeCategory === 'product' ? ' pfilter-chip--active' : ''}${!hasResultsForCategory('product') && activeCategory !== 'product' ? ' pfilter-chip--disabled' : ''}`}
                            onClick={() => hasResultsForCategory('product') && setActiveCategory(activeCategory === 'product' ? null : 'product')}
                            disabled={!hasResultsForCategory('product') && activeCategory !== 'product'}
                        >
                            <Box size={14} /> Productos propios
                            {activeCategory === 'product' && <X size={14} />}
                        </button>
                    </div>
                    <div className="pcard-list">
                        {filtered.map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
