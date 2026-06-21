import { useState, useEffect, useRef } from "react";
import "./styles/global.css";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Sobre", "Skills", "Projetos", "Contato"];

const EDUCATION = [
  {
    label: "Graduação",
    title: "Gestão da Segurança da Informação",
    institution: " Unifavip · 2023",
  },
  {
    label: "Pós-Graduação",
    title: "Cloud Computing & Banco de Dados",
    institution: " Faculdade Iguaçu · 2023",
  },
  {
    label: "Pós-Graduação",
    title: "Big Data & Inteligência Artificial",
    institution: " Faculvale · 2024",
  },
  {
    label: "Bootcamp",
    title: "Desenvolvimento Fullstack Intensivo",
    institution: "Certificação Profissional DevClub · 2026",
  },
  {
    label: "Bacharelado",
    title: "Engenharia de Software",
    institution: "Wyden FBV · 2024",
  },
];

const SKILLS = [
  {
    icon: "🎨",
    title: "Frontend",
    tags: [
      "React",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind",
      "JavaScript",
      "Vite",
    ],
  },
  {
    icon: "⚙️",
    title: "Backend",
    tags: [
      "Node.js",
      "Express",
      "REST API",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    icon: "☁️",
    title: "Cloud & IA",
    tags: [
      "AWS",
      "Docker",
      "CI/CD",
      "Git",
      "Linux",
      "Firebase",
      "BigQuery",
    ],
  },
];

const PROJECTS = [
  {
    emoji: "🔐",
    color: "linear-gradient(135deg,#ede9f7,#c8b5f0)",
    title: "SecureAuth Dashboard",
    description:
      "Plataforma de autenticação com 2FA, controle de sessões e auditoria de acessos em tempo real.",
    tech: ["React", "Node.js", "PostgreSQL", "JWT"],
    link: "https://github.com",
  },
  {
    emoji: "📊",
    color: "linear-gradient(135deg,#e0e9fd,#a8c3f7)",
    title: "DataViz Analytics",
    description:
      "Dashboard de visualização de dados com integração a BigQuery e geração de relatórios automáticos.",
    tech: ["Next.js", "Python", "BigQuery", "AWS"],
    link: "https://github.com",
  },
  {
    emoji: "🤖",
    color: "linear-gradient(135deg,#e0f4ee,#9fdbc5)",
    title: "AI Task Manager",
    description:
      "Gerenciador de tarefas com IA para sugestão de prioridades e análise de produtividade pessoal.",
    tech: ["React", "FastAPI", "OpenAI", "MongoDB"],
    link: "https://github.com",
  },
  {
    emoji: "🛒",
    color: "linear-gradient(135deg,#fae8db,#f4c2a0)",
    title: "E-Commerce Platform",
    description:
      "Plataforma de e-commerce fullstack com painel admin, pagamentos e gestão de estoque.",
    tech: ["Next.js", "Node.js", "Stripe", "Docker"],
    link: "https://github.com",
  },
];

const CONTACT = [
  {
    label: "rainergomes.rgs@gmail.com",
    href: "mailto:rainergomes.rgs@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        width={18}
        height={18}
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="2,4 12,13 22,4" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rainergsilva",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        width={18}
        height={18}
      >
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/DevRainer",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        width={18}
        height={18}
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
      </svg>
    ),
  },
  {
    label: "Whatsapp",
    href: "https://wa.me/5562995263609",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        width={18}
        height={18}
      >
        <path d="M21.75 9.75c0 5.385-4.365 9.75-9.75 9.75-.956 0-1.88-.135-2.76-.401L3 21l2.896-8.64C3.384 11.63 3 10.93 3 10.13 3 4.745 7.365.38 12.75.38c5.385 0 9.75 4.365 9.75 9.75z" />
      </svg>
    ),
  },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────

/** Detects when an element enters the viewport for scroll animations */
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

/** Animated section wrapper — fades + slides in on scroll */
function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`fade-in ${inView ? "fade-in--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Top sticky navigation bar */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <img src="./src/assets/fotoperfil.jpeg" alt="foto de perfil" />
        <span className="navbar__logo">Rainer Gomes</span>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              className="navbar__link"
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <a
          href="mailto:rainergomes.rgs@gmail.com"
          className="btn btn--primary btn--sm"
        >
          Contratar
        </a>

        {/* Mobile hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav className="navbar__mobile">
          {NAV_LINKS.map((item) => (
            <button
              key={item}
              className="navbar__mobile-link"
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

/** Hero section with name, title, CTA buttons and stats */
function Hero() {
  return (
    <section className="hero" id="início">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__content">
        <FadeIn>
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Disponível para oportunidades
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <h1 className="hero__name">Rainer Gomes</h1>
        </FadeIn>

        <FadeIn delay={160}>
          <p className="hero__title">
            Software Engineer · <span>Fullstack Developer</span>
          </p>
        </FadeIn>

        <FadeIn delay={240}>
          <p className="hero__desc">
            Desenvolvedor fullstack com sólida formação em Cloud, Segurança da
            Informação e IA. Apaixonado por criar soluções escaláveis e
            experiências digitais memoráveis.
          </p>
        </FadeIn>

        <FadeIn delay={320}>
          <div className="hero__actions">
            <a href="#projetos" className="btn btn--primary">
              Ver Projetos →
            </a>
            <a href="/cv.pdf" className="btn btn--outline" download>
              Baixar CV
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="hero__stats">
            {[
              { num: "1+", label: "ano de experiência" },
              { num: "6+", label: "projetos entregues" },
              { num: "4", label: "pós-graduações" },
            ].map(({ num, label }) => (
              <div className="stat" key={label}>
                <span className="stat__num">{num}</span>
                <span className="stat__label">{label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/** About section with bio and education cards */
function About() {
  return (
    <section className="about section--alt" id="sobre">
      <div className="container">
        <FadeIn>
          <span className="section-tag">Sobre mim</span>
          <h2 className="section-title">
            Tecnologia como vocação,
            <br />
            segurança como base
          </h2>
        </FadeIn>

        <div className="about__grid">
          <FadeIn delay={100}>
            <div className="about__text">
              <p>
                Sou desenvolvedor fullstack com formação sólida em tecnologia,
                atuando em projetos reais em produção há 1 ano. Minha
                experiência prática é complementada por conhecimentos em
                segurança da informação, cloud e inteligência artificial, o que
                me permite entregar soluções modernas com foco em qualidade de
                código e boas práticas.
              </p>
              <p>
                Trago também 14 anos de experiência em telecomunicações móveis,
                onde trabalhei em ambientes de alta complexidade e projetos de
                grande porte. Essa vivência me proporcionou maturidade técnica e
                estratégica, além de uma visão ampla sobre escalabilidade,
                performance e confiabilidade de sistemas críticos.
              </p>
              <p>
                Acredito que a melhor solução nasce da união entre engenharia
                sólida, segurança desde o design e uma experiência de usuário
                impecável. Estou em busca de oportunidades em equipes que
                valorizem inovação contínua e colaboração, para aplicar minha
                bagagem em telecomunicações junto ao entusiasmo em construir
                soluções digitais impactantes.
              </p>
            </div>
          </FadeIn>

          <div className="about__cards">
            {EDUCATION.map((edu, i) => (
              <FadeIn key={edu.title} delay={i * 80}>
                <div className="edu-card">
                  <span className="edu-card__label">{edu.label}</span>
                  <p className="edu-card__title">{edu.title}</p>
                  <p className="edu-card__inst">{edu.institution}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Skills section with technology tag groups */
function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <FadeIn>
          <span className="section-tag">Habilidades</span>
          <h2 className="section-title">Stack técnica</h2>
          <p className="section-sub">
            Tecnologias que uso no dia a dia para construir aplicações robustas
            de ponta a ponta.
          </p>
        </FadeIn>

        <div className="skills__grid">
          {SKILLS.map((group, i) => (
            <FadeIn key={group.title} delay={i * 100}>
              <div className="skill-group">
                <span className="skill-group__icon">{group.icon}</span>
                <h3 className="skill-group__title">{group.title}</h3>
                <div className="skill-tags">
                  {group.tags.map((tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Single project card */
function ProjectCard({ project, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`project-card ${inView ? "project-card--visible" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className="project-card__thumb"
        style={{ background: project.color }}
      >
        <span className="project-card__emoji">{project.emoji}</span>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>
        <a
          href={project.link}
          className="project-card__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver projeto →
        </a>
      </div>
    </div>
  );
}

/** Projects section with grid of cards */
function Projects() {
  return (
    <section className="projects section--alt" id="projetos">
      <div className="container">
        <FadeIn>
          <span className="section-tag">Projetos</span>
          <h2 className="section-title">Trabalhos recentes</h2>
          <p className="section-sub">
            Soluções desenvolvidas combinando frontend moderno, backend robusto
            e infraestrutura cloud.
          </p>
        </FadeIn>

        <div className="projects__grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Contact section */
function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="container container--narrow">
        <FadeIn>
          <span className="section-tag">Contato</span>
          <h2 className="section-title">
            Vamos construir algo
            <br />
            incrível juntos?
          </h2>
          <p className="section-sub">
            Estou aberto a oportunidades de trabalho, freelas e colaborações.
            Chame no canal de sua preferência.
          </p>

          <div className="contact__links">
            {CONTACT.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                className="contact-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
                {label}
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/** Footer */
function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo">Rainer Gomes</span>
      <span className="footer__copy">
        © 2025 Rainer Gomes · Feito com ☕ e React
      </span>
      <nav className="footer__nav" aria-label="Links do rodapé">
        {CONTACT.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
