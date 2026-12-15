
import { Code2, Users, Mail, ArrowUpRight } from "lucide-react";
function App() {
  return (
    <div className="portfolio">
      <header className="header">
        <a href="#inicio" className="logo">
          TM<span>.</span>
        </a>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="#contato" className="contact-button">
          Vamos conversar <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="availability">
              <span className="status-dot"></span>
              DISPONÍVEL PARA OPORTUNIDADES
            </span>

            <p className="greeting">Olá, eu sou</p>

            <h1>
              Tiago Madeira
              <br />
              <span>Silva.</span>
            </h1>

            <h2>Desenvolvedor de Software Júnior</h2>

            <p className="description">
              Sou formado em Análise e Desenvolvimento de Sistemas
              e gosto de transformar ideias em soluções digitais.
              Estou sempre aprendendo e desenvolvendo novos projetos.
            </p>

            <div className="hero-buttons">
              <a href="#projetos" className="primary-button">
                Conheça meus projetos <ArrowUpRight size={17} />
              </a>

              <a href="#contato" className="secondary-button">
                Entre em contato <Mail size={17} />
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Tiago-MdrS"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Users />
              </a>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="code-circle">
              <span>{"<"}</span> code <span>{"/>"}</span>
            </div>
            <div className="decoration-card">
              <small>TECNOLOGIAS</small>
              <strong>Java · Python</strong>
              <strong>React · C#</strong>
            </div>
          </div>

        </section>

        {/* SOBRE */}
        <section className="content-section" id="sobre">
          <span className="section-label">01 / SOBRE MIM</span>
          <h2>Conheça um pouco <span>sobre mim.</span></h2>

          <p>
            Sou formado em Análise e Desenvolvimento de Sistemas pela
            UniFacema e tenho interesse em desenvolvimento de software.
            Gosto de aprender novas tecnologias e transformar ideias
            em aplicações funcionais.
          </p>

          <p>
            Tenho desenvolvido projetos utilizando Java, Python,
            C#, React e outras tecnologias, buscando evoluir minhas
            habilidades técnicas e construir soluções cada vez melhores.
          </p>
        </section>

        {/* HABILIDADES */}
        <section className="content-section" id="habilidades">
          <span className="section-label">02 / HABILIDADES</span>
          <h2>Tecnologias que <span>utilizo.</span></h2>

          <div className="skills-list">
            <div className="skill-item">
              <h3>Linguagens</h3>
              <p>Java · Python · C# · JavaScript · TypeScript</p>
            </div>

            <div className="skill-item">
              <h3>Frontend</h3>
              <p>React.js · HTML · CSS · Vite</p>
            </div>

            <div className="skill-item">
              <h3>Backend e banco de dados</h3>
              <p>FastAPI · Node.js · REST APIs · SQL · PostgreSQL</p>
            </div>

            <div className="skill-item">
              <h3>Ferramentas</h3>
              <p>Git · GitHub · VS Code · IntelliJ IDEA</p>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section className="content-section" id="projetos">
          <span className="section-label">03 / PROJETOS</span>
          <h2>Projetos <span>em destaque.</span></h2>

          <div className="projects-list">
            <article className="project-item">
              <span className="project-number">01</span>
              <h3>Sistema de Gestão Escolar C.B.B.P.</h3>
              <p>
                Sistema full-stack para gestão escolar, com funcionalidades
                acadêmicas, autenticação e controle de permissões.
              </p>
              <div className="project-tags">
                Python · FastAPI · React · TypeScript · PostgreSQL
              </div>
              <a
                href="https://github.com/Tiago-MdrS/Gestao_Escolar"
                target="_blank"
                rel="noreferrer"
              >
                Ver projeto <ArrowUpRight size={15} />
              </a>
            </article>

            <article className="project-item">
              <span className="project-number">02</span>
              <h3>Finance Control</h3>
              <p>
                Aplicação em Java para controle de receitas, despesas,
                consulta de saldo e histórico de transações.
              </p>
              <div className="project-tags">
                Java · Programação Orientada a Objetos
              </div>
              <a
                href="https://github.com/Tiago-MdrS/Estudos_JAVA"
                target="_blank"
                rel="noreferrer"
              >
                Ver projeto <ArrowUpRight size={15} />
              </a>
            </article>
          </div>
        </section>

        {/* CONTATO */}
        <section className="content-section contact-section" id="contato">
          <span className="section-label">04 / CONTATO</span>
          <h2>Vamos conversar?</h2>
          <p>
            Estou aberto a oportunidades e novos desafios na área
            de desenvolvimento de software.
          </p>

          <a
            className="primary-button"
            href="mailto:tiagomadeira421@gmail.com"
          >
            Enviar e-mail <Mail size={17} />
          </a>
        </section>
      </main>

    </div>
  );
}

export default App;
