import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Dumbbell,
  Sparkles,
  Users,
} from "lucide-react";
import "./App.css";

const highlights = [
  {
    icon: Dumbbell,
    title: "Treinos com propósito",
    description: "Uma rotina organizada para transformar intenção em constância.",
  },
  {
    icon: Activity,
    title: "Evolução visível",
    description: "Acompanhe sua jornada e reconheça cada etapa do seu progresso.",
  },
  {
    icon: Users,
    title: "Acompanhamento próximo",
    description: "Mais conexão entre alunos e profissionais em cada fase.",
  },
];

function Brand() {
  return (
    <a href="#inicio" className="brand" aria-label="VYORA — início">
      <img src="/vyora-logo-original-traced.svg" alt="" />
      <span>VYORA</span>
    </a>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [heroOpacity, setHeroOpacity] = useState(1);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const fadeDistance = Math.max(window.innerHeight * 0.82, 1);
        setHeroOpacity(Math.max(0, 1 - y / fadeDistance));
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <main>
      <header className={`navbar${scrolled ? " navbar-scrolled" : ""}`}>
        <div className="container navbar-content">
          <Brand />
          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#tecnologia">Tecnologia</a>
          </nav>
          <a className="nav-cta" href="#comece">
            Conheça a VYORA <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-background" style={{ opacity: heroOpacity }} aria-hidden="true" />
        <div className="hero-overlay" style={{ opacity: heroOpacity }} aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span /> EVOLUÇÃO EM MOVIMENTO</div>
            <h1>Your evolution.<span>Your way.</span></h1>
            <p>
              Sua jornada de evolução física e bem-estar em um só lugar.
              Tecnologia, acompanhamento e ferramentas para construir uma rotina
              que faça sentido para você.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#sobre">Descubra a VYORA <ArrowRight size={18} /></a>
              <a className="button-text" href="#tecnologia">Explore nossa tecnologia <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-note"><Check size={16} /> Uma jornada construída no seu ritmo.</div>
          </div>
          <div className="hero-mark" aria-label="Símbolo VYORA">
            <div className="hero-mark-ring ring-a" />
            <div className="hero-mark-ring ring-b" />
            <div className="hero-mark-core">
              <img src="/vyora-logo-original-traced.svg" alt="" />
            </div>
            <span className="hero-mark-caption">VYORA / EVOLVE WITH INTENTION</span>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>01 — UMA NOVA FORMA DE EVOLUIR</span>
          <a href="#sobre">ROLE PARA DESCOBRIR ↓</a>
        </div>
      </section>

      <section className="about-section" id="sobre">
        <div className="container about-layout">
          <div className="about-photo-wrap">
            <img src="/images/about-training.png" alt="Pessoa treinando em um ambiente de academia" />
            <span className="photo-index">VYORA / 001</span>
          </div>
          <div className="about-copy">
            <div className="section-label"><span>01</span> SOBRE A VYORA</div>
            <p className="kicker">MORE THAN FITNESS. A NEW WAY TO EVOLVE.</p>
            <h2>Evoluir não é sobre chegar primeiro.<span>É sobre continuar avançando.</span></h2>
            <p>
              A VYORA nasceu da ideia de que cada pessoa possui uma jornada única.
              Reunimos tecnologia, inteligência e acompanhamento para tornar sua
              evolução mais consciente, organizada e conectada aos seus objetivos.
            </p>
            <p>
              Mais do que acompanhar resultados, queremos ajudar você a construir
              uma relação consistente com sua própria evolução.
            </p>
            <a className="inline-link" href="#tecnologia">Conheça nossa proposta <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="container highlight-grid">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <article className="highlight" key={title}>
              <div className="highlight-top"><span>0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="technology-section" id="tecnologia">
        <div className="container technology-layout">
          <div className="technology-copy">
            <div className="section-label"><span>02</span> TECNOLOGIA COM PROPÓSITO</div>
            <p className="kicker">INTELLIGENCE THAT MOVES WITH YOU.</p>
            <h2>Conheça a <span>VYORA AI.</span></h2>
            <p>
              Uma inteligência artificial pensada para apoiar sua experiência,
              organizar informações e tornar a plataforma ainda mais útil no seu
              dia a dia — sempre com a evolução humana no centro.
            </p>
            <div className="technology-principle"><BrainCircuit size={20} /><span>Tecnologia como apoio. Pessoas no centro da evolução.</span></div>
          </div>
          <div className="technology-visual" aria-label="VYORA Intelligence">
            <div className="ai-orbit orbit-outer" />
            <div className="ai-orbit orbit-inner" />
            <div className="ai-orbit orbit-dashed" />
            <div className="ai-core">
              <Sparkles size={38} strokeWidth={1.35} aria-hidden="true" />
            </div>
            <span className="ai-visual-caption">VYORA / INTELLIGENCE</span>
          </div>
        </div>
      </section>

      <section className="final-cta" id="comece">
        <div className="cta-background" aria-hidden="true" />
        <div className="cta-shade" aria-hidden="true" />
        <div className="container final-cta-content">
          <div className="section-label"><span>03</span> SUA PRÓXIMA ETAPA</div>
          <h2>O próximo passo<span>começa com você.</span></h2>
          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>
          <a className="button-primary" href="#inicio">Vamos evoluir <ArrowUpRight size={18} /></a>
          <span className="cta-disclaimer">Plataforma em desenvolvimento.</span>
        </div>
      </section>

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
