export const Footer = () => (
    <footer className="footer">
        <div className="container footer-grid">
            <div className="footer-col">
                <img src="/assets/fluit-blanco.svg" alt="Fluit" className="footer-logo" loading="lazy" decoding="async" />
                <p className="footer-tagline">Ingeniería que fluye</p>
                <p className="footer-subtag">Hidráulica · Software · IA</p>
                <p className="footer-location">Valencia, España</p>
            </div>
            <div className="footer-col">
                <p className="footer-col__heading">Contacto</p>
                <a href="mailto:info@fluit.es">info@fluit.es</a>
                <a href="https://www.linkedin.com/company/fluitcoop/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="/folleto-fluit.pdf">Folleto (PDF)</a>
            </div>
            <div className="footer-col">
                <p className="footer-col__heading">Legal</p>
                <p>© {new Date().getFullYear()} Fluit Coop. V.</p>
                <p>Cooperativa de Trabajo Asociado</p>
                <a href="/legal">Aviso legal y privacidad</a>
            </div>
        </div>
    </footer>
);
