import { useEffect, useState } from "react";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit,
  ChartNoAxesCombined, Dumbbell, Menu, ShieldCheck, Sparkles, Users, X,
} from "lucide-react";
import "./App.css";

const highlights = [
  { icon: Dumbbell, title: "Treinos com propósito", description: "Uma rotina organizada para transformar intenção em constância." },
  { icon: ChartNoAxesCombined, title: "Evolução visível", description: "Uma visão mais clara da sua jornada e de cada etapa do progresso." },
  { icon: Users, title: "Acompanhamento próximo", description: "Mais conexão entre alunos e profissionais ao longo do caminho." },
];

const features = [
  { icon: Dumbbell, number: "01", title: "Treinos", description: "Organize sua rotina e mantenha o foco no que realmente importa." },
  { icon: ChartNoAxesCombined, number: "02", title: "Evolução", description: "Enxergue seu progresso e reconheça cada etapa conquistada." },
  { icon: BrainCircuit, number: "03", title: "Inteligência", description: "Tecnologia que simplifica informações e apoia sua jornada." },
  { icon: Users, number: "04", title: "Acompanhamento", description: "Mais proximidade entre alunos e profissionais." },
];

function Brand() {
  return <a href="#inicio" className="brand" aria-label="VYORA — início"><img src="/vyora-logo-original-traced.svg" alt="" /><span>VYORA</span></a>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState<"student" | "coach">("student");
  const [activeScene, setActiveScene] = useState("inicio");
  const [activeFeature, setActiveFeature] = useState(0);
  const [aiFocus, setAiFocus] = useState("Treinos");

  useEffect(() => {
    let scrollFrame = 0;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    const updateScrollScenes = () => {
      scrollFrame = 0;
      const viewport = window.innerHeight || 1;
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (viewport - bounds.top) / (viewport + bounds.height)));
        const depth = (progress - 0.5) * 2;
        section.style.setProperty("--scene-progress", progress.toFixed(3));
        section.style.setProperty("--scene-scale", (1.055 - progress * 0.025).toFixed(3));
        section.style.setProperty("--scene-shift", (depth * -30).toFixed(2) + "px");
      });
      setScrolled(window.scrollY > 32);
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollScenes);
    };
    updateScrollScenes();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          setActiveScene(entry.target.id);
        }
      });
    }, { threshold: 0.28 });
    sections.forEach((section) => observer.observe(section));

    // Subtle pointer depth: limited to the hero and AI scene, never the whole page.
    const pointerScenes = document.querySelectorAll<HTMLElement>(".hero, .ai-section");
    const handlePointer = (event: PointerEvent) => {
      const scene = (event.target as HTMLElement).closest<HTMLElement>(".hero, .ai-section");
      if (!scene || event.pointerType === "touch") return;
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      scene.style.setProperty("--pointer-x", x.toFixed(3));
      scene.style.setProperty("--pointer-y", y.toFixed(3));
    };
    const resetPointer = (event: PointerEvent) => {
      const scene = (event.target as HTMLElement).closest<HTMLElement>(".hero, .ai-section");
      scene?.style.setProperty("--pointer-x", "0");
      scene?.style.setProperty("--pointer-y", "0");
    };
    pointerScenes.forEach((scene) => {
      scene.addEventListener("pointermove", handlePointer);
      scene.addEventListener("pointerleave", resetPointer);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      observer.disconnect();
      pointerScenes.forEach((scene) => {
        scene.removeEventListener("pointermove", handlePointer);
        scene.removeEventListener("pointerleave", resetPointer);
      });
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ["Início", "inicio"], ["Sobre", "sobre"], ["Experiência", "experiencia"],
    ["Plataforma", "plataforma"], ["VYORA AI", "vyora-ai"], ["Filosofia", "filosofia"],
  ];

  return (
    <main>
      <div className="reading-progress" aria-hidden="true" />
      <nav className="scene-rail" aria-label="Navegação por seções">
        {navItems.map(([label, id], index) => (
          <a key={id} href={`#${id}`} className={activeScene === id ? "active" : ""} aria-label={`Ir para ${label}`} aria-current={activeScene === id ? "location" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span><i />
          </a>
        ))}
      </nav>
      <header className={`navbar${scrolled ? " navbar-scrolled" : ""}`}>
        <div className="container navbar-content">
          <Brand />
          <nav className={`nav-links${menuOpen ? " nav-links-open" : ""}`} aria-label="Navegação principal">
            {navItems.map(([label, id]) => <a key={id} className={activeScene === id ? "active" : ""} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="nav-cta" href="#comece" onClick={closeMenu}>Conheça a VYORA <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="scene hero" id="inicio" data-scene>
        <div className="scene-image hero-background" />
        <div className="scene-shade hero-overlay" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span /> EVOLUÇÃO EM MOVIMENTO</div>
            <h1>Your evolution.<br /><em>Your way.</em></h1>
            <p>Sua jornada de evolução física e bem-estar em um só lugar. Tecnologia, acompanhamento e ferramentas para construir uma rotina que faça sentido para você.</p>
            <div className="hero-actions">
              <a className="button-primary magnetic" href="#sobre">Descubra a VYORA <ArrowRight size={18} /></a>
              <a className="button-text" href="#vyora-ai">Explore nossa tecnologia <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-note"><ShieldCheck size={16} /><span>Uma jornada construída no seu ritmo.</span></div>
          </div>
          <div className="hero-mark reveal" aria-label="Símbolo VYORA">
            <div className="hero-mark-ring hero-mark-ring-outer" /><div className="hero-mark-ring hero-mark-ring-inner" />
            <div className="hero-mark-core"><img src="/vyora-logo-original-traced.svg" alt="" /></div>
            <span className="hero-mark-caption">VYORA / EVOLVE WITH INTENTION</span>
          </div>
        </div>
        <div className="container hero-bottom"><span>01 — UMA NOVA FORMA DE EVOLUIR</span><a href="#sobre">DESLIZE PARA DESCOBRIR <ArrowDown size={13} /></a></div>
        <span className="scene-number">01 <i /> 06</span>
      </section>

      <section className="scene about-section" id="sobre" data-scene>
        <div className="scene-image about-image" /><div className="scene-shade about-shade" />
        <div className="container about-layout">
          <div className="about-photo-wrap reveal"><img src="/images/about-training.png" alt="Treino em um ambiente de academia" /><span className="photo-index">VYORA / 002</span></div>
          <div className="about-copy reveal">
            <div className="section-label"><span>01</span> SOBRE A VYORA</div>
            <p className="kicker">MORE THAN FITNESS. A NEW WAY TO EVOLVE.</p>
            <h2>Evoluir não é sobre chegar primeiro.<br /><em>É sobre continuar avançando.</em></h2>
            <p>A VYORA nasceu da ideia de que cada pessoa possui uma jornada única. Reunimos tecnologia, inteligência e acompanhamento para tornar sua evolução mais consciente, organizada e conectada aos seus objetivos.</p>
            <a className="inline-link" href="#experiencia">Conheça nossa proposta <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="container highlight-strip reveal">
          {highlights.map(({ icon: Icon, title, description }, index) => <article className="highlight" key={title}><div className="highlight-top"><span>0{index + 1}</span><Icon size={21} /></div><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <span className="scene-number">02 <i /> 06</span>
      </section>

      <section className="scene experience-section" id="experiencia" data-scene>
        <div className="experience-backdrop" />
        <div className="container experience-content">
          <div className="section-heading reveal">
            <div><div className="section-label"><span>02</span> UMA EXPERIÊNCIA CONECTADA</div><h2>Dois lados.<br /><em>Uma evolução compartilhada.</em></h2></div>
            <p>A VYORA aproxima quem busca evoluir de quem acompanha essa jornada. Escolha uma perspectiva e descubra.</p>
          </div>
          <div className="role-switch reveal" role="tablist" aria-label="Escolha uma experiência">
            <button type="button" role="tab" aria-selected={role === "student"} className={role === "student" ? "selected" : ""} onClick={() => setRole("student")}><Activity size={17} /> Para quem treina</button>
            <button type="button" role="tab" aria-selected={role === "coach"} className={role === "coach" ? "selected" : ""} onClick={() => setRole("coach")}><Users size={17} /> Para personal trainers</button>
          </div>
          <article className={`role-feature reveal ${role === "coach" ? "coach-mode" : ""}`}>
            <div className="role-feature-image" />
            <div className="role-feature-copy">
              <span className="profile-overline">{role === "student" ? "SUA JORNADA, NO SEU RITMO" : "SEU CONHECIMENTO, MAIS CONEXÃO"}</span>
              <h3>{role === "student" ? <>Seu ritmo.<br /><em>Sua evolução.</em></> : <>Seu método.<br /><em>Seus alunos.</em></>}</h3>
              <p>{role === "student" ? "Organize sua rotina, acompanhe seu caminho e mantenha seus objetivos sempre em perspectiva. Uma experiência feita para caminhar com você." : "Acompanhe seus alunos, organize planejamentos e aproxime sua orientação da rotina de cada pessoa. Mais clareza para cuidar de cada jornada."}</p>
              <a href="#plataforma" className="inline-link">Explore a experiência <ArrowUpRight size={17} /></a>
            </div>
            <span className="role-index">{role === "student" ? "01 / ALUNO" : "02 / PERSONAL"}</span>
          </article>
        </div>
        <span className="scene-number">03 <i /> 06</span>
      </section>

      <section className="scene platform-section" id="plataforma" data-scene>
        <div className="platform-glow" />
        <div className="container platform-content">
          <div className="section-heading reveal">
            <div><div className="section-label"><span>03</span> A PLATAFORMA</div><h2>Tudo conectado.<br /><em>Uma jornada só sua.</em></h2></div>
            <p>Uma experiência integrada para acompanhar diferentes etapas da sua evolução — sem perder de vista o que importa.</p>
          </div>
          <div className="feature-grid reveal" role="group" aria-label="Explore os recursos da plataforma">
            {features.map(({ icon: Icon, number, title, description }, index) => (
              <button type="button" className={`feature-card${activeFeature === index ? " feature-active" : ""}`} key={number} aria-pressed={activeFeature === index} onClick={() => setActiveFeature(index)}>
                <div className="feature-card-top"><span>{number}</span><Icon size={25} strokeWidth={1.5} /></div>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowUpRight className="feature-arrow" size={19} />
              </button>
            ))}
          </div>
          <div className="feature-detail reveal" aria-live="polite">
            <span>VYORA / {features[activeFeature].number}</span>
            <div><strong>{features[activeFeature].title}</strong><p>{[
              "Planeje sessões, organize exercícios e tenha clareza sobre o que vem a seguir.",
              "Acompanhe marcos, perceba padrões e transforme pequenas conquistas em motivação.",
              "Informações organizadas para apoiar decisões melhores, sem tirar o protagonismo de você.",
              "Uma conexão mais próxima entre orientação profissional e rotina de cada aluno.",
            ][activeFeature]}</p></div>
            <span className="feature-detail-status"><i /> RECURSO EM DESTAQUE</span>
          </div>
          <div className="product-showcase reveal" aria-label="Prévia da plataforma VYORA">
            <div className="product-window">
              <aside className="product-sidebar">
                <div className="product-brand"><img src="/vyora-logo-original-traced.svg" alt="" /><span>VYORA</span></div>
                <span className="product-side-label">WORKSPACE</span>
                <div className="product-side-item active"><Activity size={15} /> Visão geral</div>
                <div className="product-side-item"><Dumbbell size={15} /> Meus treinos</div>
                <div className="product-side-item"><ChartNoAxesCombined size={15} /> Progresso</div>
                <div className="product-side-item"><Users size={15} /> Acompanhamento</div>
                <div className="product-profile"><span className="profile-avatar">L</span><span><strong>Lucas Mendes</strong><small>Plano pessoal</small></span><span className="profile-dots">···</span></div>
              </aside>
              <div className="product-main">
                <div className="product-topbar"><div><span>QUARTA-FEIRA, 17 DE DEZEMBRO</span><strong>Bom dia, Lucas <em>↗</em></strong></div><div className="product-top-actions"><span className="product-status"><i /> Tudo em dia</span><span className="product-notification">⌁</span></div></div>
                <div className="product-welcome"><div><span>SEU ESPAÇO DE EVOLUÇÃO</span><h3>{["Sua semana em movimento","O progresso ganha forma","Inteligência a seu favor","Evolução compartilhada"][activeFeature]}</h3><p>Pequenos passos, construindo grandes mudanças.</p></div><span className="product-date">SEMANA 24 <b>↗</b></span></div>
                <div className="product-stats">
                  <article><span>SESSÕES CONCLUÍDAS</span><strong>04 <small>/ 05</small></strong><div className="product-mini-track"><i style={{width:"80%"}} /></div><small>+1 nesta semana</small></article>
                  <article><span>CONSISTÊNCIA</span><strong>86<small>%</small></strong><div className="product-stat-trend">↗ 12% <small>vs. semana anterior</small></div></article>
                  <article><span>TEMPO EM MOVIMENTO</span><strong>3h 40<small>min</small></strong><small>Distribuído em 4 sessões</small></article>
                </div>
                <div className="product-lower">
                  <article className="product-chart"><div className="product-card-heading"><span>SEU RITMO</span><small>ÚLTIMOS 7 DIAS⌄</small></div><div className="chart-area"><div className="chart-guides"><i /><i /><i /></div><div className="chart-bars">{[38,62,46,82,55,94,72].map((height,index)=><div className={index===5?"chart-bar current":"chart-bar"} key={index}><i style={{height:String(height)+"%"}} /><small>{["S","T","Q","Q","S","S","D"][index]}</small></div>)}</div></div></article>
                  <article className="product-next"><div className="product-card-heading"><span>PRÓXIMA ATIVIDADE</span><small>VER PLANO ↗</small></div><div className="next-workout"><span className="next-workout-icon"><Dumbbell size={18}/></span><div><strong>Treino de membros superiores</strong><small>Hoje · 18:30 · 45 min</small></div></div><div className="next-progress"><span>PREPARAÇÃO</span><b>02 <small>/ 06 etapas</small></b></div></article>
                </div>
              </div>
            </div>
            <div className="showcase-caption"><span>01 — EXPERIÊNCIA VYORA</span><p>Uma visão clara do que importa. <em>Sem ruído, com intenção.</em></p><span>INTERFACE ILUSTRATIVA</span></div>
          </div>
          <div className="platform-foot reveal"><span>DESIGNADO PARA SUA ROTINA</span><span>VYORA SYSTEMS <i /> 2026</span></div>
        </div>
        <span className="scene-number">04 <i /> 06</span>
      </section>

      <section className="scene ai-section" id="vyora-ai" data-scene>
        <div className="scene-image ai-background" /><div className="scene-shade ai-shade" />
        <div className="container ai-content">
          <div className="ai-visual reveal" aria-label="Visualização abstrata da inteligência VYORA">
            <div className="ai-ring ring-one" /><div className="ai-ring ring-two" /><div className="ai-ring ring-three" />
            <span className="ai-node node-one" /><span className="ai-node node-two" /><span className="ai-node node-three" />
            <div className="ai-icon"><Sparkles size={38} strokeWidth={1.3} /></div><span className="ai-orbit-label">VYORA / INTELLIGENCE</span>
          </div>
          <div className="ai-copy reveal">
            <div className="section-label"><span>04</span> TECNOLOGIA COM PROPÓSITO</div><p className="kicker">INTELLIGENCE THAT MOVES WITH YOU.</p>
            <h2>Conheça a<br /><em>VYORA AI.</em></h2>
            <p>Uma inteligência artificial pensada para apoiar sua experiência, organizar informações e tornar a plataforma ainda mais útil no seu dia a dia — sempre com a evolução humana no centro.</p>
            <div className="ai-focus-switch" role="group" aria-label="Explore os usos da VYORA AI">
              {["Treinos", "Evolução", "Organização"].map((item) => <button type="button" key={item} className={aiFocus === item ? "selected" : ""} aria-pressed={aiFocus === item} onClick={() => setAiFocus(item)}>{item}</button>)}
            </div>
            <div className="ai-focus-panel" aria-live="polite">
              <span className="ai-focus-icon"><Sparkles size={17} /></span>
              <div><strong>{aiFocus}</strong><p>{aiFocus === "Treinos" ? "Apoio para estruturar informações de treino de forma clara e organizada." : aiFocus === "Evolução" ? "Uma leitura mais simples dos registros para acompanhar cada etapa da jornada." : "Menos tempo procurando informações, mais clareza para cuidar da rotina."}</p></div>
            </div>
            <div className="ai-principle"><BrainCircuit size={20} /><span>Tecnologia como apoio. Pessoas no centro da evolução.</span></div>
          </div>
        </div>
        <span className="scene-number">05 <i /> 06</span>
      </section>

      <section className="scene philosophy-section" id="filosofia" data-scene>
        <div className="philosophy-orbit orbit-a" /><div className="philosophy-orbit orbit-b" />
        <div className="container philosophy-content reveal">
          <div className="section-label"><span>05</span> NOSSA FILOSOFIA</div>
          <span className="philosophy-mark">V.</span>
          <h2>Não existe uma fórmula única.<br /><em>Existe o seu próximo passo.</em></h2>
          <p>Acreditamos em uma evolução construída com consistência, informação e acompanhamento. A tecnologia deve facilitar o caminho — nunca substituir o valor das pessoas que fazem parte dele.</p>
          <a className="inline-link" href="#comece">Continue sua jornada <ArrowDown size={16} /></a>
        </div>
        <span className="scene-number">06 <i /> 06</span>
      </section>

      <section className="scene final-cta" id="comece" data-scene>
        <div className="scene-image cta-background" /><div className="scene-shade cta-shade" />
        <div className="container final-cta-content reveal">
          <div className="section-label"><span>06</span> SUA PRÓXIMA ETAPA</div>
          <h2>O próximo passo<br /><em>começa com você.</em></h2>
          <p>Descubra uma nova forma de organizar sua jornada de evolução.</p>
          <a className="button-primary magnetic" href="#inicio">Vamos evoluir <ArrowUpRight size={18} /></a>
          <span className="cta-disclaimer">Plataforma em desenvolvimento.</span>
        </div>
      </section>

      <footer className="footer"><div className="container footer-content"><Brand /><span>Your evolution. Your way.</span><span>© {new Date().getFullYear()} VYORA.</span></div></footer>
    </main>
  );
}

export default App;
