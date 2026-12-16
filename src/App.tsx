<<<<<<< HEAD
import { useEffect, useState } from "react";
=======
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
<<<<<<< HEAD
  Check,
  Dumbbell,
=======
  ChartNoAxesCombined,
  Dumbbell,
  ShieldCheck,
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
  Sparkles,
  Users,
} from "lucide-react";
import "./App.css";

<<<<<<< HEAD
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
=======
const features = [
  {
    icon: Dumbbell,
    number: "01",
    title: "Treinos",
    description:
      "Organize sua rotina, acompanhe seus exercícios e mantenha o foco na sua evolução.",
  },
  {
    icon: ChartNoAxesCombined,
    number: "02",
    title: "Evolução",
    description:
      "Acompanhe seu histórico e visualize seu progresso ao longo da jornada.",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "Inteligência",
    description:
      "Conte com tecnologia inteligente para apoiar sua organização e aprendizado.",
  },
  {
    icon: Users,
    number: "04",
    title: "Acompanhamento",
    description:
      "Conecte-se a profissionais e tenha uma jornada mais próxima e organizada.",
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
  },
];

function Brand() {
  return (
<<<<<<< HEAD
    <a href="#inicio" className="brand" aria-label="VYORA — início">
      <img src="/vyora-logo-original-traced.svg" alt="" />
=======
    <a href="#inicio" className="brand">
      <img
        src="/vyora-logo-original-traced.svg"
        alt="VYORA"
        className="brand-symbol"
      />
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
      <span>VYORA</span>
    </a>
  );
}

function App() {
<<<<<<< HEAD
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
=======
  return (
    <main>
      <header className="navbar">
        <div className="container navbar-content">
          <Brand />

          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#recursos">Plataforma</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#vyora-ai">VYORA AI</a>
          </nav>

          <a className="nav-cta" href="#comece">
            Acessar plataforma
            <ArrowUpRight size={16} />
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
<<<<<<< HEAD
        <div className="hero-background" style={{ opacity: heroOpacity }} aria-hidden="true" />
        <div className="hero-overlay" style={{ opacity: heroOpacity }} aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span /> EVOLUÇÃO EM MOVIMENTO</div>
            <h1>Your evolution.<span>Your way.</span></h1>
            <p>
=======
        <div className="hero-grid" aria-hidden="true" />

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
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
              Sua jornada de evolução física e bem-estar em um só lugar.
              Tecnologia, acompanhamento e ferramentas para construir uma rotina
              que faça sentido para você.
            </p>
<<<<<<< HEAD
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
=======

            <div className="hero-actions">
              <a className="button-primary" href="#comece">
                Conheça a VYORA
                <ArrowRight size={18} />
              </a>
              <a className="button-primary" href="#recursos">
                Explorar a plataforma
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="hero-note">
              <ShieldCheck size={17} />
              <span>Uma jornada construída no seu ritmo.</span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Composição abstrata da identidade VYORA"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-orbit orbit-three" />

            <div className="visual-cross cross-one" />
            <div className="visual-cross cross-two" />

            <div className="visual-core">
              <img
                src="/vyora-logo-original-traced.svg"
                alt="Símbolo VYORA"
                className="hero-logo"
              />
            </div>

            <span className="visual-dot dot-one" />
            <span className="visual-dot dot-two" />
            <span className="visual-dot dot-three" />

            <div className="visual-caption">
              <span>VYORA / 001</span>
              <span>EVOLVE WITH INTENTION</span>
            </div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>01 — UMA NOVA FORMA DE EVOLUIR</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro-section" id="como-funciona">
        <div className="container intro-content">
          <div className="section-label">
            <span>01</span>
            <span>O CONCEITO</span>
          </div>

          <div className="intro-copy">
            <h2>
              Evoluir não é sobre chegar primeiro.
              <span>É sobre continuar avançando.</span>
            </h2>

            <p>
              Cada pessoa tem objetivos, desafios e um ritmo próprio. A VYORA
              nasce para reunir ferramentas, informação e acompanhamento em uma
              experiência que respeita essa individualidade.
            </p>
          </div>
        </div>
      </section>

      <section className="features-section" id="recursos">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <span>02</span>
                <span>A PLATAFORMA</span>
              </div>
              <h2>
                Tudo conectado.
                <span>Uma jornada só sua.</span>
              </h2>
            </div>

            <p>
              Recursos pensados para acompanhar diferentes etapas da sua
              evolução, em uma experiência integrada.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-card-top">
                    <span>{feature.number}</span>
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>

                  <div className="feature-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ai-section" id="vyora-ai">
        <div className="container ai-content">
          <div className="ai-visual">
            <div className="ai-ring ring-one" />
            <div className="ai-ring ring-two" />
            <div className="ai-icon">
              <Sparkles size={35} strokeWidth={1.3} />
            </div>
            <span className="ai-orbit-label">VYORA INTELLIGENCE</span>
          </div>

          <div className="ai-copy">
            <div className="section-label">
              <span>03</span>
              <span>TECNOLOGIA COM PROPÓSITO</span>
            </div>

            <h2>
              Conheça a<span>VYORA AI.</span>
            </h2>

            <p>
              Uma inteligência artificial desenvolvida para apoiar sua
              experiência, interpretar informações e tornar a plataforma ainda
              mais útil no seu dia a dia.
            </p>

            <div className="ai-principle">
              <Activity size={19} />
              <span>Tecnologia como apoio. Pessoas no centro da evolução.</span>
            </div>
>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
          </div>
        </div>
      </section>

      <section className="final-cta" id="comece">
<<<<<<< HEAD
        <div className="cta-background" aria-hidden="true" />
        <div className="cta-shade" aria-hidden="true" />
        <div className="container final-cta-content">
          <div className="section-label"><span>03</span> SUA PRÓXIMA ETAPA</div>
          <h2>O próximo passo<span>começa com você.</span></h2>
          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>
          <a className="button-primary" href="#inicio">Vamos evoluir <ArrowUpRight size={18} /></a>
=======
        <div className="container final-cta-content">
          <div className="section-label">
            <span>04</span>
            <span>SUA PRÓXIMA ETAPA</span>
          </div>

          <h2>
            O próximo passo
            <span>começa com você.</span>
          </h2>

          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>

          <a className="button-primary" href="mailto:contato@vyora.app">
            Fale com a VYORA
            <ArrowUpRight size={18} />
          </a>

>>>>>>> 19d43744c04d6f88ca4ec8114bb07db7925c9d7e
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
