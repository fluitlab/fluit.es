import { Download } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';
import { company } from '../company';
import { projects } from '../portfolioProjects';
import {
    founders,
    identityCards,
    softwareClientLogos,
    techServices,
    waterClientLogos,
    waterServices,
} from '../siteContent';
import './Folleto.css';

const site = 'https://fluit.es';
const linkedin = 'https://www.linkedin.com/company/fluitcoop/';

const clientLogos = [...waterClientLogos, ...softwareClientLogos].filter(({ alt }) => alt !== 'Qatium');

const projectImage = (project) => project.image ?? project.compositeImages?.[2];
const projectLink = (project) => project.link ?? (project.page && `${site}${project.page}`);
const projectPastel = (project) => (project.tags.includes('agua') ? 'sky' : 'lilac');

const brochureProjects = projects.filter((project) => project.brochure);
const clientWork = brochureProjects.filter((project) => project.category !== 'product');
const ownProducts = brochureProjects.filter((project) => project.category === 'product');

const Sheet = ({ className = '', children }) => (
    <section className={`brochure-sheet ${className}`}>{children}</section>
);

const Cover = () => (
    <Sheet className="brochure-cover">
        <img className="brochure-cover__ribbons" src="/assets/folleto-cintas.webp" alt="" />
        <img className="brochure-cover__logo" src="/assets/fluit-negro.svg" alt="Fluit" />
        <div className="brochure-cover__claim">
            <p className="brochure-cover__eyebrow">Ingeniería del agua, software e IA · Valencia</p>
            <h1 className="brochure-cover__title">Ingeniería que <em>fluye</em></h1>
            <p className="brochure-cover__intro">
                Somos ingenieros hidráulicos, desarrolladores de software y especialistas en IA. Resolvemos problemas complejos combinando lo mejor de cada mundo.
            </p>
        </div>
        <p className="brochure-cover__contact">
            <a href={site}>fluit.es</a> · <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
    </Sheet>
);

const ServiceBand = ({ label, title, services, pastel }) => (
    <article className="brochure-band" style={{ '--band-pastel': `var(--pastel-${pastel})` }}>
        <header className="brochure-band__header">
            <h3>{title}</h3>
            <p className="brochure-band__label">{label}</p>
        </header>
        <ul className="brochure-band__services">
            {services.map(({ icon, title: service, desc }) => (
                <li key={service}>
                    <span className="brochure-icon">{icon}</span>
                    <span>
                        <strong>{service}</strong>
                        {desc}
                    </span>
                </li>
            ))}
        </ul>
    </article>
);

const WhoWeAre = () => (
    <Sheet>
        <h2>Qué nos hace diferentes</h2>
        <p className="brochure-lead">
            Combinamos disciplinas que rara vez van juntas. Esto nos permite abordar problemas desde ángulos distintos y combinarlos para conseguir mejores resultados.
        </p>
        <div className="brochure-identity">
            {identityCards.map(({ icon, title, desc }) => (
                <article key={title} className="brochure-identity__card">
                    <span className="brochure-icon">{icon}</span>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                </article>
            ))}
        </div>
        <h2>Qué hacemos</h2>
        <p className="brochure-lead">Agua, software e IA. Equipo híbrido y directo a resultados.</p>
        <div className="brochure-bands">
            <ServiceBand label="Agua" title="Ingeniería hídrica aplicada" services={waterServices} pastel="sky" />
            <ServiceBand label="Tecnología" title="Producto, software e IA" services={techServices} pastel="lilac" />
        </div>
    </Sheet>
);

const ProjectCard = ({ project, className = '' }) => {
    const image = projectImage(project);
    const link = projectLink(project);

    return (
        <article className={`brochure-project ${className}`} style={{ '--project-pastel': `var(--pastel-${projectPastel(project)})` }}>
            <div className="brochure-project__media">
                {image
                    ? <img src={image} alt={project.title} />
                    : <img className="brochure-project__logo" src={project.logo} alt={project.title} />}
            </div>
            <div className="brochure-project__body">
                <h3>{link ? <a href={link}>{project.title}</a> : project.title}</h3>
                <p className="brochure-project__role">{project.role}</p>
                <p>{project.summary ?? project.description}</p>
            </div>
        </article>
    );
};

const Work = () => (
    <Sheet>
        <h2>Proyectos</h2>
        <p className="brochure-lead">Una selección. Todos los casos están en <a href={`${site}/portfolio`}>fluit.es/portfolio</a>.</p>
        <div className="brochure-projects">
            {clientWork.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
    </Sheet>
);

const TeamAndContact = () => (
    <Sheet className="brochure-closing">
        <h2>Quiénes somos</h2>
        <p className="brochure-lead">Cuatro perfiles híbridos. Dos vienen del agua, dos del software. En Qatium nos encontramos.</p>
        <div className="brochure-team">
            {founders.map(({ name, photo, role, linkedin: profile }) => (
                <a key={profile} className="brochure-team__member" href={`https://www.linkedin.com/in/${profile}/`}>
                    <img src={`/assets/${photo}`} alt={name} />
                    <strong>{name}</strong>
                    <span>{role}</span>
                </a>
            ))}
        </div>
        <p className="brochure-clients__label">Hemos colaborado con</p>
        <div className="brochure-clients">
            {clientLogos.map(({ src, alt }) => (
                <img key={src} src={`/assets/${src}`} alt={alt} />
            ))}
        </div>
        <h2>Producto propio</h2>
        <div className="brochure-products">
            {ownProducts.map((project) => (
                <ProjectCard key={project.title} project={project} className="brochure-project--wide" />
            ))}
        </div>
        <div className="brochure-contact">
            <div>
                <h2>¿Hablamos?</h2>
                <p className="brochure-lead">Cuéntanos qué necesitas y te respondemos rápido.</p>
                <ul className="brochure-contact__links">
                    <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
                    <li><a href={site}>fluit.es</a></li>
                    <li><a href={linkedin}>linkedin.com/company/fluitcoop</a></li>
                </ul>
            </div>
            <img className="brochure-contact__qr" src="/assets/qr-fluit.svg" alt="Código QR a fluit.es" />
        </div>
        <p className="brochure-legal">
            {company.name} · Cooperativa de Trabajo Asociado · NIF {company.taxId} · {company.address}
        </p>
    </Sheet>
);

export const Folleto = () => {
    useMeta('/folleto');

    return (
        <div className="brochure">
            <div className="brochure-toolbar">
                <p>Folleto de Fluit · 4 páginas A4</p>
                <a className="btn btn-dark" href="/folleto-fluit.pdf" download>
                    <Download size={18} /> Descargar PDF
                </a>
            </div>
            <Cover />
            <WhoWeAre />
            <Work />
            <TeamAndContact />
        </div>
    );
};
