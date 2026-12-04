import { useEffect, useRef, useState } from 'react';
import { useMeta } from '../hooks/useMeta';
import { Link } from 'react-router-dom';
import {
    Droplets,
    Code2,
    Activity,
    Mail,
    ArrowRight,
    Users,
    Target,
    BrainCircuit,
    Cpu
} from 'lucide-react';

const LinkedinIcon = ({ size = 20 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const waterServices = [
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

const techServices = [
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

const waterClientLogos = [
    { src: "logo-aquatic-informatics.png", alt: "Aquatic Informatics", url: "https://aquaticinformatics.com" },
    { src: "logo-iiama.png", alt: "IIAMA", url: "https://iiama.upv.es" },
    { src: "logo-qatium.svg", alt: "Qatium", url: "https://qatium.com" },
    { src: "logo-upv.png", alt: "Universitat Politècnica de València", url: "https://www.upv.es" }
];

const softwareClientLogos = [
    { src: "logo-cooltra.svg", alt: "Cooltra", url: "https://cooltra.com/es/" },
    { src: "logo-innoquotient.png", alt: "InnoQuotient", url: "https://www.innoquotient.com/es/?utm_source=fluit&utm_medium=referral&utm_campaign=portfolio" },
    { src: "loginser-logo.svg", alt: "Loginser", url: "https://loginser.es" }
];

const ClientLogoRow = ({ label, logos }) => (
    <div className="client-logos">
        <p className="client-logos__label">{label}</p>
        <div className="client-logos__row">
            {logos.map((client) => (
                <a key={client.src} href={client.url} target="_blank" rel="noopener noreferrer" className="client-logos__item" title={client.alt}>
                    <img src={`/assets/${client.src}`} alt={client.alt} className="client-logos__img" loading="lazy" decoding="async" />
                </a>
            ))}
        </div>
    </div>
);

const useBackgroundVideo = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
        });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return videoRef;
};

const Hero = () => {
    const videoRef = useBackgroundVideo();

    return (
        <header id="home" className="hero">
            <video
                ref={videoRef}
                className="hero-video-bg"
                src="/assets/background.mp4"
                poster="/assets/background-poster.webp"
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
            />
            <div className="hero-overlay" aria-hidden="true" />
            <div className="container">
                <div className="hero-inner">
                    <h1 className="hero-title">
                        <span className="hero-eyebrow">Ingeniería del agua, software e IA · Valencia</span>
                        <span className="hero-title__claim">Ingeniería que <em>fluye</em></span>
                    </h1>
                    <p className="hero-p" style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Somos ingenieros hidráulicos, desarrolladores de software y especialistas en IA. Resolvemos problemas complejos combinando lo mejor de cada mundo.
                    </p>
                    <div className="btn-group">
                        <a href="#identity" className="btn btn-primary">
                            Conócenos <ArrowRight size={16} style={{ marginLeft: '0.25rem' }} />
                        </a>
                        <a href="#contact" className="btn btn-dark">
                            Hablemos
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

const identityCards = [
    { icon: <Droplets size={28} />, title: 'Ingeniería Hidráulica',  desc: 'Tu consultora de recursos hídricos. Modelación, planificación y conexión directa con centros de investigación de referencia.' },
    { icon: <Code2 size={28} />,    title: 'Desarrollo de Software', desc: 'Tu equipo de desarrollo externo. Creamos herramientas a medida que resuelven problemas reales.' },
    { icon: <BrainCircuit size={28} />, title: 'IA & Datos',         desc: 'Especialistas en integrar inteligencia artificial y análisis de datos en tus procesos y productos.' },
    { icon: <Users size={28} />,    title: 'Cooperativa Social',     desc: 'Personas antes que beneficios. Priorizamos la calidad, el compromiso y las relaciones a largo plazo.' },
];

const Identity = () => (
    <section id="identity" className="section section--dark section-identity">
        <div className="container benefits-layout">
            <h2 className="section-title section-title--light">Qué nos hace diferentes</h2>
            <p className="section-intro section-intro--light">Combinamos disciplinas que rara vez van juntas. Esto nos permite abordar problemas desde ángulos distintos y combinarlos para conseguir mejores resultados.</p>
            <div className="identity-cards">
                {identityCards.map(({ icon, title, desc }) => (
                    <div key={title} className="identity-card">
                        <div className="identity-card__icon">{icon}</div>
                        <h3>{title}</h3>
                        <p>{desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const founders = [
    { name: 'Edgar Belda',      photo: 'edgar.webp',   role: 'Full-stack · Hidráulica',      linkedin: 'edgarbelda' },
    { name: 'Elena Melchor',    photo: 'elena.webp',   role: 'Full-stack · Backend · GIS',   linkedin: 'emelgil' },
    { name: 'Néstor Lerma',     photo: 'nestor.webp',  role: 'Full-stack · Hidráulica',      linkedin: 'neslerel' },
    { name: 'Vicente Baixauli', photo: 'vicente.webp', role: 'Full-stack · Plataforma · IA', linkedin: 'vibaiher' },
];

const TeamSection = () => (
    <section id="team" className="section section-founders">
        <div className="container benefits-layout">
            <h2 className="section-title section-title--light">Quiénes somos</h2>
            <p className="section-intro section-intro--light">Cuatro perfiles híbridos. Dos vienen del agua, dos del software. En Qatium nos encontramos.</p>
            <div className="founders-grid">
                {founders.map(({ name, photo, role, linkedin }) => (
                    <a key={linkedin} href={`https://www.linkedin.com/in/${linkedin}/`} target="_blank" rel="noopener noreferrer" className="founder">
                        <div className="founder-photo">
                            <img src={`/assets/${photo}`} alt={name} loading="lazy" decoding="async" />
                        </div>
                        <h3>{name}</h3>
                        <p className="founder-role">{role}</p>
                        <span className="founder-linkedin-badge"><LinkedinIcon size={13} /> LinkedIn</span>
                    </a>
                ))}
            </div>
        </div>
    </section>
);

const ServicesGrid = () => (
    <section id="services" className="section section-benefits section-services section--white">
        <div className="container benefits-layout">
            <h2 className="section-title">Qué hacemos</h2>
            <p className="benefits-intro">
                Agua, software e IA. Equipo híbrido y directo a resultados.
            </p>

            <div className="services-bands">
                <article className="services-band">
                    <header className="services-band__meta">
                        <span className="services-band__eyebrow">Agua</span>
                        <h3>Ingeniería hídrica aplicada</h3>
                        <p>Planificación y modelos para decisiones claras.</p>
                    </header>
                    <div className="services-band__grid">
                        {waterServices.map((s, i) => (
                            <div key={i} className="services-chip">
                                <div className="services-chip__icon">{s.icon}</div>
                                <div>
                                    <h4>{s.title}</h4>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article className="services-band services-band--alt">
                    <header className="services-band__meta">
                        <span className="services-band__eyebrow">Tecnología</span>
                        <h3>Producto, software e IA</h3>
                        <p>Producto y datos listos para escalar.</p>
                    </header>
                    <div className="services-band__grid">
                        {techServices.map((s, i) => (
                            <div key={i} className="services-chip">
                                <div className="services-chip__icon">{s.icon}</div>
                                <div>
                                    <h4>{s.title}</h4>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>
            </div>

            <div className="services-clients">
                <ClientLogoRow label="Hemos colaborado con" logos={waterClientLogos} />
                <ClientLogoRow label="No solo agua: también desarrollamos software para" logos={softwareClientLogos} />
                <div className="portfolio-cta">
                    <Link to="/portfolio" className="btn btn-dark portfolio-cta__btn">
                        Ver Portfolio Completo <ArrowRight size={18} aria-hidden />
                    </Link>
                </div>
            </div>
        </div>
    </section>
);

const Contact = () => {
    const formRef = useRef(null);
    const [status, setStatus] = useState({ state: 'idle', message: '' }); // idle | sending | success | error

    const onSubmit = async (e) => {
        e.preventDefault();

        const honey = formRef.current?.querySelector('input[name="website"]')?.value;
        if (honey) return;

        try {
            setStatus({ state: 'sending', message: '' });
            const res = await fetch('/api/contact', {
                method: 'POST',
                body: new FormData(formRef.current)
            });
            if (!res.ok) throw new Error(`Contact form failed: ${res.status}`);
            formRef.current?.reset();
            setStatus({ state: 'success', message: '¡Gracias! Te escribimos en breve.' });
        } catch  {
            setStatus({
                state: 'error',
                message: 'No se pudo enviar. Prueba de nuevo o escríbenos a info@fluit.es.'
            });
        }
    };

    return (
        <section id="contact" className="section section-cta section-contact">
            <div className="container">
                <div className="cta-layout contact-layout">
                    <div className="cta-content contact-intro">
                        <h2>¿Hablamos?</h2>
                        <p>Cuéntanos qué necesitas y te respondemos rápido,</p>
                        <a href="mailto:info@fluit.es" className="contact-form__fallback">
                                    o escríbenos a <strong>info@fluit.es</strong>
                                </a>
                    </div>
                    <div className="contact-form-wrap">
                        <form ref={formRef} className="contact-form" onSubmit={onSubmit}>
                            <div className="contact-form__grid">
                                <label className="contact-field">
                                    <span className="contact-field__label">Nombre</span>
                                    <input
                                        name="from_name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        maxLength={80}
                                        placeholder="Tu nombre"
                                    />
                                </label>

                                <label className="contact-field">
                                    <span className="contact-field__label">Email</span>
                                    <input
                                        name="_replyto"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        maxLength={120}
                                        placeholder="tu@email.com"
                                    />
                                </label>

                                <label className="contact-field contact-field--full">
                                    <span className="contact-field__label">Mensaje</span>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        required
                                        maxLength={1200}
                                        placeholder="En qué podemos ayudarte…"
                                    />
                                </label>

                                <input className="contact-form__hp" type="text" name="website" tabIndex={-1} autoComplete="off" />
                            </div>

                            <div className="contact-form__actions">
                                <button className="btn btn-dark" type="submit" disabled={status.state === 'sending'}>
                                    <Mail size={20} />
                                    {status.state === 'sending' ? 'Enviando…' : 'Enviar'}
                                </button>
                            </div>

                            <p className="contact-form__privacy">
                                <strong>Responsable:</strong> FLUIT, COOP. V. ·{' '}
                                <strong>Finalidad:</strong> responder a tu consulta ·{' '}
                                <strong>Derechos:</strong> acceso, rectificación, supresión y otros en
                                info@fluit.es · <a href="/legal#privacidad">Más información</a>
                            </p>

                            {status.state !== 'idle' && (
                                <p
                                    className={`contact-form__notice ${
                                        status.state === 'success' ? 'contact-form__notice--ok' : ''
                                    } ${status.state === 'error' ? 'contact-form__notice--err' : ''}`}
                                    role={status.state === 'error' ? 'alert' : 'status'}
                                >
                                    {status.message}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const Home = () => {
    useMeta('/');

    return (
        <>
            <Hero />
            <Identity />
            <ServicesGrid />
            <TeamSection />
            <Contact />
        </>
    );
};
