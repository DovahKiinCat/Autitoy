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
             3. SEÇÃO: QUEM SOMOS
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
