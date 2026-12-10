import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Dumbbell,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import "./App.css";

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
  },
];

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

function App() {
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
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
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
              Sua jornada de evolução física e bem-estar em um só lugar.
              Tecnologia, acompanhamento e ferramentas para construir uma rotina
              que faça sentido para você.
            </p>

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
          </div>
        </div>
      </section>

      <section className="final-cta" id="comece">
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
