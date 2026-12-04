import { useState } from 'react';
import { useMeta } from '../hooks/useMeta';
import { useInView } from '../hooks/useInView';
import { Link } from 'react-router-dom';
import { portfolioSectors, sectorPath } from '../portfolioSectors';
import { projects } from '../portfolioProjects';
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

const cardPastel = (project) => (project.tags?.includes('agua') ? 'sky' : 'lilac');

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
