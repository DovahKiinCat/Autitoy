"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const ModelViewer = dynamic(() => import("./components/ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="canvas-loading" style={{ background: "#0a0a14" }}>
      <span className="icon">🧊</span>
      <p>Carregando modelo 3D...</p>
    </div>
  ),
});

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Seleciona todos os elementos com a classe 'hidden-section'
    const hiddenElements = document.querySelectorAll(".hidden-section");

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
          }
        });
      },
      { threshold: 0.1 }
    );

    hiddenElements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <>
      {/* ==========================================
          MENU DE NAVEGAÇÃO
          ========================================== */}
      <nav className="navbar">
        <div className="nav-content">
          {/* [EDITÁVEL]: Nome ou logo do Projeto */}
          <a
            href="#tema"
            className="logo"
            onClick={() => setMobileMenuOpen(false)}
          >
            Autitoy
          </a>

          {/* Links Desktop */}
          <ul className="nav-links">
            <li>
              <a href="#tema">O Projeto</a>
            </li>
            <li>
              <a href="#prototipo">Protótipo</a>
            </li>
            <li>
              <a href="#diario-de-bordo">Diário de Bordo</a>
            </li>
            <li>
              <a href="#quem-somos">Quem Somos</a>
            </li>
            <li>
              <a href="#participantes">Participantes</a>
            </li>
          </ul>

          {/* Botão Hamburger Mobile */}
          <button
            className={`mobile-menu-btn ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Alternar menu de navegação"
            aria-expanded={mobileMenuOpen}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>

        {/* Gaveta de Navegação Mobile */}
        <div className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}>
          <ul className="mobile-nav-links">
            <li>
              <a href="#tema" onClick={() => setMobileMenuOpen(false)}>
                O Projeto
              </a>
            </li>
            <li>
              <a href="#prototipo" onClick={() => setMobileMenuOpen(false)}>
                Protótipo
              </a>
            </li>
            <li>
              <a href="#diario-de-bordo" onClick={() => setMobileMenuOpen(false)}>
                Diário de Bordo
              </a>
            </li>
            <li>
              <a href="#quem-somos" onClick={() => setMobileMenuOpen(false)}>
                Quem Somos
              </a>
            </li>
            <li>
              <a href="#participantes" onClick={() => setMobileMenuOpen(false)}>
                Participantes
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main>
        {/* ==========================================
             1. SEÇÃO: TEMA DO PROJETO (HERO & OBJETIVO)
             ========================================== */}
        <section id="tema" className="section hero-section">
          <div className="container">
            <div className="hero-content">
              {/* [EDITÁVEL]: Título Principal do Projeto */}
              <h1 className="gradient-text">Autitoy: Brinquedo Educacional Inclusivo</h1>

              {/* [EDITÁVEL]: Subtítulo ou breve resumo */}
              <p className="subtitle">
                Protótipo sensorial interativo de baixo custo desenvolvido na Engenharia de Computação da USF.
              </p>

              <div className="card glass-panel">
                {/* [EDITÁVEL]: Objetivo do projeto */}
                <h2>Nosso Objetivo</h2>
                <p>
                  O <strong>Autitoy</strong> é um protótipo de brinquedo sensorial interativo desenvolvido para crianças com Transtorno do Espectro Autista (TEA).
                </p>
                <p style={{ marginTop: "0.75rem" }}>
                  Frente aos altos custos de recursos comerciais adaptados, utilizamos microcontrolador e impressão 3D para criar uma alternativa acessível com estímulos visuais, sonoros e táteis, unindo engenharia e inclusão ao <strong>ODS 9</strong> (Indústria, Inovação e Infraestrutura).
                </p>
              </div>

              {/* ── CARROSSEL DE MATERIAIS & COMPONENTES ── */}
              <div className="components-carousel-section">
                <h3>Materiais & Componentes</h3>
                <div className="carousel-wrapper">
                  <div className="carousel-track">
                    <div className="component-card" data-accent="purple">
                      <img src="/images/3d_printing.jpg" alt="Impressão 3D" />
                      <div className="component-card-info">
                        <h4>Impressão 3D</h4>
                        <p>Estrutura do protótipo</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="blue">
                      <img src="/images/raspberry_pi_pico.jpg" alt="Raspberry PI Pico" />
                      <div className="component-card-info">
                        <h4>Raspberry PI Pico RP2040</h4>
                        <p>Microcontrolador principal</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="green">
                      <img src="/images/led_matrix.jpg" alt="Matriz de LED" />
                      <div className="component-card-info">
                        <h4>Matriz de LED 8 BITS</h4>
                        <p>Estímulos visuais</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="yellow">
                      <img src="/images/speaker.jpg" alt="Alto-falante" />
                      <div className="component-card-info">
                        <h4>Alto-falante</h4>
                        <p>Estímulos sonoros</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="coral">
                      <img src="/images/dfplayer_mini.jpg" alt="DF Player Mini" />
                      <div className="component-card-info">
                        <h4>DF Player Mini</h4>
                        <p>Reprodutor de áudio com SD</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="purple">
                      <img src="/images/buttons.jpg" alt="Botões" />
                      <div className="component-card-info">
                        <h4>Botões</h4>
                        <p>Interação tátil</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="blue">
                      <img src="/images/jumper_wires.jpg" alt="Fios Jumper" />
                      <div className="component-card-info">
                        <h4>Fios (Jumpers)</h4>
                        <p>Conexões do circuito</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="green">
                      <img src="/images/protoboard.jpg" alt="Protoboard" />
                      <div className="component-card-info">
                        <h4>Protoboard</h4>
                        <p>Base de prototipagem</p>
                      </div>
                    </div>
                    <div className="component-card" data-accent="yellow">
                      <img src="/images/battery_module.jpg" alt="Bateria" />
                      <div className="component-card-info">
                        <h4>Bateria e Carregamento</h4>
                        <p>Alimentação portátil</p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="carousel-hint">Deslize para ver todos</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
             2. SEÇÃO: PROTÓTIPO (SCROLLYTELLING 3D)
             ========================================== */}
        <section id="prototipo" className="prototype-section-3d">
          <div className="section-header" style={{ padding: "2rem 1.25rem 0" }}>
            <h2>O Protótipo</h2>
            <p>Role para explorar o modelo 3D interativo.</p>
          </div>

          <div id="scroll-3d-container" className="scroll-3d-container">
            {/* Canvas sticky que fica fixo enquanto o usuário rola */}
            <div className="sticky-canvas" style={{ background: "#0a0a14" }}>
              <ModelViewer />
              {/* Indicadores de progresso de scroll (laterais) */}
              <div className="scroll-progress-hints">
                <div className="hint-item" data-label="Botões" />
                <div className="hint-item" data-label="Tela" />
                <div className="hint-item" data-label="Som" />
                <div className="hint-item" data-label="Ergonomia" />
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
             3. SEÇÃO: DIÁRIO DE BORDO
             ========================================== */}
        <section id="diario-de-bordo" className="section logbook-section hidden-section">
          <div className="container">
            <div className="section-header">
              <h2>Diário de Bordo - Projeto Auti-Toy</h2>
              <p className="logbook-intro">
                Este diário de bordo constitui-se no registro formal de nossas reuniões e tomadas de decisão e levantamento de requisitos para o desenvolvimento do projeto Auti-Toy.
              </p>
            </div>

            <div className="logbook-wrapper">
              <h3 className="logbook-subtitle">Registros de Reunião</h3>

              <div className="logbook-timeline">
                {/* SESSÃO 01 */}
                <article className="logbook-card glass-panel" data-accent="blue">
                  <div className="logbook-badge">Sessão 01</div>
                  <h4 className="logbook-title">
                    Sessão 01: Definição do Tema e Ideação do Projeto
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> Início do semestre letivo | Biblioteca e Laboratórios da USF — Câmpus Itatiba.
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Todos os integrantes
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Objetivos:</h5>
                    <p>
                      Sessão de brainstorming para a definição de projeto e público alvo para a disciplina.
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões</h5>
                    <p>
                      Durante a ideação, foram mapeados diversos projetos como: medição de nível de atenção de alunos em palestras, organizador de estoque para campanhas de doações e o brinquedo assistivo para crianças caracterizadas no TEA.
                    </p>
                    <p>
                      Ao analisar o Transtorno do Espectro Autista (TEA), foi constatado em pesquisa preliminar que os dispositivos comerciais de Comunicação Aumentativa e Alternativa (CAA) apresentavam valores altos para a maioria das famílias de baixa renda e instituições públicas localizadas no município.
                    </p>
                    <p>
                      Assim foi decidido projetar e construir uma solução de tecnologia assistiva de baixo custo, integrando circuitos eletrônicos, impressão 3D e programação embarcada, tendo sob ponto de vista a sustentabilidade e responsabilidade, alinhando-se assim a ODS 09 (indústria, inovação e infraestrutura)
                    </p>
                  </div>
                </article>

                {/* SESSÃO 02 */}
                <article className="logbook-card glass-panel" data-accent="green">
                  <div className="logbook-badge">Sessão 02</div>
                  <h4 className="logbook-title">
                    Sessão 02: 1ª Visita ao CAI – Alinhamento Institucional e Diagnóstico de Necessidades
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 06 de abril, às 16h00 | Sede do Centro de Referência do Autismo de Itatiba (CAI).
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Guilherme, Luis e Lucas e Coordenação Multidisciplinar do CAI.
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Objetivos:</h5>
                    <p>
                      Apresentação formal da proposta da disciplina de extensão da USF para a direção do CAI, solicitação de cooperação acadêmica
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões:</h5>
                    <p>
                      A direção e a equipe pedagógica do CAI acolheram o grupo e validaram formalmente a parceria. Durante a reunião, foi autorizada a cooperação para o levantamento de dados e testes futuros.
                    </p>
                    <p>
                      A partir da conversa com os profissionais do CAI, foi montada a base do que seria o protótipo e foi obtido o conhecimento maior sobre o que é o TEA (Transtorno do Espectro Autista) e seu funcionamento em diversos indivíduos.
                    </p>
                    <p>
                      Com base nesse diagnóstico, decidimos direcionar o foco do dispositivo para o campo da Comunicação Aumentativa e Alternativa (CAA).
                    </p>
                  </div>
                </article>

                {/* SESSÃO 03 */}
                <article className="logbook-card glass-panel" data-accent="yellow">
                  <div className="logbook-badge">Sessão 03</div>
                  <h4 className="logbook-title">
                    Sessão 03: 2ª Visita ao CAI – Levantamento de Requisitos e Apresentação das Tabelas de Comunicação
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 22 de julho, às 16h00 | Sala de Coordenação do CAI — Itatiba.
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Guilherme; Gabriel (Diretor / Gerente Geral do CAI).
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Pauta e Objetivos:</h5>
                    <p>
                      Análise detalhada de instrumentos físicos de comunicação alternativa empregados no tratamento diário das crianças e definição dos módulos de acionamento.
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões:</h5>
                    <p>
                      A direção do CAI disponibilizou os acervos reais de tabelas pedagógicas já utilizadas pelas crianças não falantes.
                    </p>
                    <p>Sendo constituida 2 tabelas principais:</p>
                    <ul className="logbook-list">
                      <li>
                        <strong>Emoções:</strong> Focada na criança conseguir transmitir melhor o que esta sentido seja felicidade, tristeza, medo e assim em diante
                      </li>
                      <li>
                        <strong>Ações:</strong> Focada em ações e praticas do dia a dia, como sede, fome, pegar, levantar e assim em diante.
                      </li>
                    </ul>
                    <p>
                      Além da atualização da diretoria em relação ao andamento do projeto e o reforço de medidas como cores mais neutras para a carcaça e certas prevenções para não desapontar as crianças que forem testarem.
                    </p>
                  </div>
                  <div className="logbook-photo-note">
                    <span>📸 Registro Fotográfico da Sessão</span>
                  </div>
                </article>

                {/* SESSÃO 04 */}
                <article className="logbook-card glass-panel" data-accent="coral">
                  <div className="logbook-badge">Sessão 04</div>
                  <h4 className="logbook-title">
                    Sessão 04: Reunião Técnica
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 3 de Outubro, às 09h00 | Laboratório da USF.
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Todos os integrantes
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Pauta e Objetivos</h5>
                    <p>
                      Concepção da ideia do molde da carcaça que seria feito em solidworks.
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões</h5>
                    <p>
                      Após a chegada dos componentes foi feita a medição dos componentes e junto disso a concepção do que viria a ser o primeiro molde de carcaça.
                    </p>
                  </div>
                </article>

                {/* SESSÃO 05 */}
                <article className="logbook-card glass-panel" data-accent="purple">
                  <div className="logbook-badge">Sessão 05</div>
                  <h4 className="logbook-title">
                    Sessão 05: criação dos moldes da parte superior e inferior da carcaça
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 13 de Outubro até 26 de Outubro | Hobbytoys
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Luis, Guilherme e Luis Alberto(dono da hobbytoys)
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Pauta e Objetivos</h5>
                    <p>
                      Com a ajuda do Luis Alberto da Hobbytoys, tivemos construimos o projeto da carcaça do projeto auti-toy, concepção de onde ia encaixar de verdade cada componente e o que ainda faltava comprar.
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões</h5>
                    <p>
                      Foram feitas alterações e melhorias na concepção do protótipo para que melhor se encaixassem, sendo diversas sessões de 2h nas quais fomos modificando e projetando a carcaça
                    </p>
                  </div>
                </article>

                {/* SESSÃO 06 */}
                <article className="logbook-card glass-panel" data-accent="blue">
                  <div className="logbook-badge">Sessão 06</div>
                  <h4 className="logbook-title">
                    Sessão 06: montagem da carcaça
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 20 de Outubro, às 16h00 | Hobbytoys
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Luis e Guilherme
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Pauta e Objetivos</h5>
                    <p>
                      Chegada da nova matriz led e teste dela com a bateria
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões</h5>
                    <p>
                      Primeiros testes de como ficaria a montagem final do projeto com a matriz pronta.
                    </p>
                  </div>
                </article>

                {/* SESSÃO 07 */}
                <article className="logbook-card glass-panel" data-accent="green">
                  <div className="logbook-badge">Sessão 07</div>
                  <h4 className="logbook-title">
                    Sessão 07: Reunião Técnica
                  </h4>
                  <div className="logbook-meta">
                    <div className="meta-item">
                      <strong>Data e Local:</strong> 4 de Novembro, às 16h00 | Laboratório da USF.
                    </div>
                    <div className="meta-item">
                      <strong>Participantes:</strong> Todos os integrantes
                    </div>
                  </div>
                  <div className="logbook-block">
                    <h5>Pauta e Objetivos</h5>
                    <p>
                      Soldagem do projeto.
                    </p>
                  </div>
                  <div className="logbook-block">
                    <h5>Discussões e Decisões</h5>
                    <p>
                      Soldagem dos componentes na carcaça.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
             4. SEÇÃO: QUEM SOMOS
             ========================================== */}
        <section id="quem-somos" className="section about-section hidden-section">
          <div className="container">
            <div className="section-header">
              <h2>Quem Somos</h2>
              <p>Conheça a equipe e a motivação por trás do projeto.</p>
            </div>

            <div className="about-content card glass-panel">
              {/* [EDITÁVEL]: História do grupo / organização */}
              <h3>Nossa Proposta</h3>
              <p>
                Projeto desenvolvido em 2026 por estudantes de Engenharia de Computação da Universidade São Francisco (USF). Integramos programação, eletrônica embarcada e modelagem 3D para demonstrar na prática como a engenharia pode criar tecnologias assistivas acessíveis e de impacto real.
              </p>

              <div className="mission-vision">
                <div className="mv-box">
                  <h4>Foco Prático</h4>
                  <p>Desenvolver um protótipo sensorial funcional com componentes de hardware aberto e baixo custo.</p>
                </div>
                <div className="mv-box">
                  <h4>Compromisso Social</h4>
                  <p>Promover acessibilidade e inclusão através da engenharia, alinhados ao ODS 9 da ONU.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
             4. SEÇÃO: PARTICIPANTES
             ========================================== */}
        <section id="participantes" className="section team-section hidden-section">
          <div className="container">
            <div className="section-header">
              <h2>Participantes</h2>
              <p>Estudantes de Engenharia de Computação da Universidade São Francisco (USF).</p>
            </div>

            <div className="team-carousel-wrapper">
              <div className="team-carousel">

                {/* PARTICIPANTE 2 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">GA</div>
                  <h3>Guilherme Fernando Alves Adão</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 3 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">JB</div>
                  <h3>José Victor Pereira Barbosa</h3>
                  <span className="role">Engenharia Elétrica</span>
                </div>

                {/* PARTICIPANTE 4 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">LA</div>
                  <h3>Luis Henrique Correa Assis</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 5 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">LL</div>
                  <h3>Lucas Pereira Santos de Lima</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 6 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">MC</div>
                  <h3>Marcos Paulo da Conceição</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 7 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">NG</div>
                  <h3>Nicolas Fagundes Generoso</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 8 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">OF</div>
                  <h3>Octavio Bernardes de Oliveira Floriano</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 1 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">CO</div>
                  <h3>Rafael Silva Matos</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 9 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">RM</div>
                  <h3>Raissa Oliveira Menezes</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 10 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">VC</div>
                  <h3>Victoria Gabriela Bazetto Correa</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>

                {/* PARTICIPANTE 11 */}
                <div className="team-card glass-panel">
                  <div className="avatar-placeholder">WP</div>
                  <h3>Welder Beltrão Paixão</h3>
                  <span className="role">Engenharia de Computação</span>
                </div>
              </div>
            </div>
            <p className="carousel-hint" style={{ marginTop: '0.5rem' }}>Deslize para ver todos</p>
          </div>
        </section>
      </main>

      {/* ==========================================
          RODAPÉ
          ========================================== */}
      <footer>
        <div className="container">
          {/* [EDITÁVEL]: Copyright ou informações extras */}
          <p>&copy; 2026 - Projeto Acadêmico Autitoy • Universidade São Francisco (USF).</p>
        </div>
      </footer>
    </>
  );
}
