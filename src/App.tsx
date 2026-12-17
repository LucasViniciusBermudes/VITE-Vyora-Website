import { useEffect, useState } from "react";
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

const highlights = [
  {
    icon: Dumbbell,
    title: "Treinos com propósito",
    description: "Uma rotina organizada para transformar intenção em constância.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Evolução visível",
    description: "Uma visão mais clara da sua jornada e de cada etapa do progresso.",
  },
  {
    icon: Users,
    title: "Acompanhamento próximo",
    description: "Mais conexão entre alunos e profissionais ao longo do caminho.",
  },
];

const features = [
  {
    icon: Dumbbell,
    number: "01",
    title: "Treinos",
    description: "Organização da rotina de exercícios para manter o foco e a consistência.",
  },
  {
    icon: ChartNoAxesCombined,
    number: "02",
    title: "Evolução",
    description: "Acompanhe sua jornada e tenha uma visão mais clara do seu progresso.",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "Inteligência",
    description: "Tecnologia pensada para apoiar decisões e simplificar sua experiência.",
  },
  {
    icon: Users,
    number: "04",
    title: "Acompanhamento",
    description: "Uma experiência que aproxima alunos e profissionais.",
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
            <a href="#experiencia">Experiência</a>
            <a href="#vyora-ai">VYORA AI</a>
            <a href="#filosofia">Filosofia</a>
          </nav>
          <a className="nav-cta" href="#comece">
            Conheça a VYORA <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div
          className="hero-background"
          style={{ opacity: heroOpacity }}
          aria-hidden="true"
        />
        <div
          className="hero-overlay"
          style={{ opacity: heroOpacity }}
          aria-hidden="true"
        />

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span /> EVOLUÇÃO EM MOVIMENTO</div>
            <h1>
              Your evolution.
              <span>Your way.</span>
            </h1>
            <p>
              Sua jornada de evolução física e bem-estar em um só lugar.
              Tecnologia, acompanhamento e ferramentas para construir uma rotina
              que faça sentido para você.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#sobre">
                Descubra a VYORA <ArrowRight size={18} />
              </a>
              <a className="button-text" href="#vyora-ai">
                Explore nossa tecnologia <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="hero-note">
              <ShieldCheck size={16} />
              <span>Uma jornada construída no seu ritmo.</span>
            </div>
          </div>

          <div className="hero-mark" aria-label="Símbolo VYORA">
            <div className="hero-mark-ring hero-mark-ring-outer" />
            <div className="hero-mark-ring hero-mark-ring-inner" />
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

      <section className="about-section section-space" id="sobre">
        <div className="container about-layout">
          <div className="about-photo-wrap">
            <img
              src="/images/about-training.png"
              alt="Treino em um ambiente de academia"
            />
            <span className="photo-index">VYORA / 001</span>
          </div>

          <div className="about-copy">
            <div className="section-label"><span>01</span> SOBRE A VYORA</div>
            <p className="kicker">MORE THAN FITNESS. A NEW WAY TO EVOLVE.</p>
            <h2>
              Evoluir não é sobre chegar primeiro.
              <span>É sobre continuar avançando.</span>
            </h2>
            <p>
              A VYORA nasceu da ideia de que cada pessoa possui uma jornada única.
              Reunimos tecnologia, inteligência e acompanhamento para tornar sua
              evolução mais consciente, organizada e conectada aos seus objetivos.
            </p>
            <p>
              Mais do que acompanhar resultados, queremos ajudar você a construir
              uma relação consistente com sua própria evolução.
            </p>
            <a className="inline-link" href="#experiencia">
              Conheça nossa proposta <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="container highlight-grid">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <article className="highlight" key={title}>
              <div className="highlight-top">
                <span>0{index + 1}</span>
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profiles-section section-space" id="experiencia">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>02</span> UMA EXPERIÊNCIA CONECTADA</div>
              <h2>
                Cada jornada é única.
                <span>A evolução é compartilhada.</span>
              </h2>
            </div>
            <p>
              A VYORA aproxima quem busca evoluir de quem acompanha essa jornada,
              respeitando objetivos, necessidades e ritmos diferentes.
            </p>
          </div>

          <div className="profile-grid">
            <article className="profile-card profile-student">
              <div className="profile-card-icon"><Activity size={24} /></div>
              <span className="profile-overline">PARA QUEM TREINA</span>
              <h3>Seu ritmo.<span>Sua evolução.</span></h3>
              <p>
                Uma experiência para organizar sua rotina, acompanhar seu caminho
                e manter seus objetivos sempre em perspectiva.
              </p>
              <a href="#recursos" className="inline-link">
                Explore a experiência <ArrowUpRight size={17} />
              </a>
            </article>

            <article className="profile-card profile-coach">
              <div className="profile-card-icon"><Users size={24} /></div>
              <span className="profile-overline">PARA PERSONAL TRAINERS</span>
              <h3>Seu conhecimento.<span>Mais conexão.</span></h3>
              <p>
                Um espaço pensado para apoiar o acompanhamento dos alunos e
                aproximar o planejamento da prática.
              </p>
              <a href="#recursos" className="inline-link">
                Conheça a proposta <ArrowUpRight size={17} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="features-section section-space" id="recursos">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>03</span> A PLATAFORMA</div>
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
            {features.map(({ icon: Icon, number, title, description }) => (
              <article className="feature-card" key={number}>
                <div className="feature-card-top">
                  <span>{number}</span>
                  <Icon size={23} strokeWidth={1.6} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="feature-card-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section section-space" id="vyora-ai">
        <div className="ai-background" aria-hidden="true" />
        <div className="ai-shade" aria-hidden="true" />
        <div className="container ai-content">
          <div className="ai-visual" aria-label="Símbolo da VYORA Intelligence">
            <div className="ai-ring ring-one" />
            <div className="ai-ring ring-two" />
            <div className="ai-ring ring-three" />
            <div className="ai-icon">
              <Sparkles size={36} strokeWidth={1.4} />
            </div>
            <span className="ai-orbit-label">VYORA / INTELLIGENCE</span>
          </div>

          <div className="ai-copy">
            <div className="section-label"><span>04</span> TECNOLOGIA COM PROPÓSITO</div>
            <p className="kicker">INTELLIGENCE THAT MOVES WITH YOU.</p>
            <h2>Conheça a <span>VYORA AI.</span></h2>
            <p>
              Uma inteligência artificial pensada para apoiar sua experiência,
              organizar informações e tornar a plataforma ainda mais útil no seu
              dia a dia — sempre com a evolução humana no centro.
            </p>
            <div className="ai-principle">
              <BrainCircuit size={20} />
              <span>Tecnologia como apoio. Pessoas no centro da evolução.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="philosophy-section section-space" id="filosofia">
        <div className="container philosophy-content">
          <div className="section-label"><span>05</span> NOSSA FILOSOFIA</div>
          <h2>
            Não existe uma fórmula única.
            <span>Existe o seu próximo passo.</span>
          </h2>
          <p>
            Acreditamos em uma evolução construída com consistência, informação
            e acompanhamento. A tecnologia deve facilitar o caminho — nunca
            substituir o valor das pessoas que fazem parte dele.
          </p>
        </div>
      </section>

      <section className="final-cta" id="comece">
        <div className="cta-background" aria-hidden="true" />
        <div className="cta-shade" aria-hidden="true" />
        <div className="container final-cta-content">
          <div className="section-label"><span>06</span> SUA PRÓXIMA ETAPA</div>
          <h2>O próximo passo<span>começa com você.</span></h2>
          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>
          <a className="button-primary" href="#inicio">
            Vamos evoluir <ArrowUpRight size={18} />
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
