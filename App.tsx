import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Dumbbell,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import "./src/App.css";

const images = {
  hero: "/images/hero-athlete.png",
  about: "/images/about-training.png",
  technology: "/images/about-training.png",
  final: "/images/cta-equipment.png",
};

function Brand() {
  return (
    <a href="#inicio" className="brand">
      <img
        src="/vyora-logo-original-traced.svg"
        alt="VYORA"
        className="brand-symbol"
      />
      <span>VYORA</span>
    </a>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function App() {
  return (
    <main className="vyora-site">
      {/* HEADER */}
      <header className="navbar navbar-overlay">
        <div className="container navbar-content">
          <Brand />

          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#tecnologia">Tecnologia</a>
          </nav>

          <a className="nav-cta" href="#comece">
            Conheça a VYORA
            <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* HERO — FULL SCREEN */}
      <section className="hero hero-fullscreen" id="inicio">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${images.hero})` }}
        />

        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              EVOLUÇÃO EM MOVIMENTO
            </div>

            <h1>
              Your evolution.
              <span>Your way.</span>
            </h1>

            <p className="hero-description">
              Sua jornada de evolução física e bem-estar em um só lugar.
              Tecnologia, acompanhamento e ferramentas para construir uma rotina
              que faça sentido para você.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#sobre">
                Descubra a VYORA
                <ArrowRight size={18} />
              </a>

              <a className="button-text" href="#tecnologia">
                Explore nossa tecnologia
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="hero-note">
              <ShieldCheck size={17} />
              <span>Uma jornada construída no seu ritmo.</span>
            </div>
          </div>

          <div className="hero-symbol">
            <img
              src="/vyora-logo-original-traced.svg"
              alt=""
              className="hero-logo"
              aria-hidden="true"
            />
            <span>EVOLVE WITH INTENTION</span>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>01 — UMA NOVA FORMA DE EVOLUIR</span>
          <a href="#sobre">
            SCROLL TO EXPLORE
            <ArrowDown size={15} />
          </a>
        </div>
      </section>

      {/* SOBRE */}
      <section className="about-section" id="sobre">
        <div className="container">
          <SectionLabel number="01">O CONCEITO VYORA</SectionLabel>

          <div className="about-layout">
            <div className="about-copy">
              <h2>
                Evoluir não é sobre chegar primeiro.
                <span>É sobre continuar avançando.</span>
              </h2>

              <p>
                Cada pessoa tem objetivos, desafios e um ritmo próprio. A VYORA
                nasce para reunir ferramentas, informação e acompanhamento em
                uma experiência que respeita essa individualidade.
              </p>

              <div className="about-highlights">
                <div>
                  <Dumbbell size={21} />
                  <span>Treinos personalizados</span>
                </div>
                <div>
                  <HeartPulse size={21} />
                  <span>Bem-estar e evolução</span>
                </div>
                <div>
                  <Users size={21} />
                  <span>Acompanhamento profissional</span>
                </div>
              </div>

              <a href="#tecnologia" className="button-text">
                Conheça nossa tecnologia
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="about-image-card">
              <img src={images.about} alt="Pessoa em treinamento físico" />
              <div className="image-card-overlay" />

              <div className="image-card-caption">
                <span>YOUR JOURNEY</span>
                <strong>Seu ritmo. Sua evolução.</strong>
              </div>

              <span className="image-card-number">01 / 03</span>
            </div>
          </div>
        </div>
      </section>

      {/* TECNOLOGIA */}
      <section className="technology-section" id="tecnologia">
        <div className="container">
          <SectionLabel number="02">TECNOLOGIA COM PROPÓSITO</SectionLabel>

          <div className="technology-card">
            <img
              src={images.technology}
              alt="Atleta realizando treinamento físico"
              className="technology-image"
            />

            <div className="technology-overlay" />

            <div className="technology-content">
              <div className="technology-icon">
                <BrainCircuit size={25} />
                <span>VYORA INTELLIGENCE</span>
              </div>

              <h2>
                Conheça a<span>VYORA AI.</span>
              </h2>

              <p>
                Inteligência artificial e tecnologia trabalhando juntas para
                tornar sua jornada mais organizada, inteligente e personalizada.
              </p>

              <div className="technology-features">
                <span>
                  <Sparkles size={16} />
                  Inteligência artificial
                </span>
                <span>
                  <Activity size={16} />
                  Evolução contínua
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="final-cta" id="comece">
        <div
          className="final-background"
          style={{ backgroundImage: `url(${images.final})` }}
        />
        <div className="final-overlay" />

        <div className="container final-cta-content">
          <SectionLabel number="03">SUA PRÓXIMA ETAPA</SectionLabel>

          <h2>
            O próximo passo
            <span>começa com você.</span>
          </h2>

          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>

          <a className="button-primary" href="mailto:contato@vyora.app">
            Fale com a VYORA
            <ArrowUpRight size={18} />
          </a>

          <span className="cta-disclaimer">Plataforma em desenvolvimento.</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <Brand />
          <span>Your evolution. Your way.</span>
          <span>© {new Date().getFullYear()} VYORA.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
