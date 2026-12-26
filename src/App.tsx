import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import {
  ArrowRight, ArrowUp, ArrowUpRight, AudioLines, CalendarDays, Captions,
  Check, Clapperboard, Menu, Play, Plus, ShieldCheck, X,
} from "lucide-react";
import Gallery from "./components/Gallery";
import Dialog from "./components/Dialog";
import SampleDownload from "./components/SampleDownload";
import { bonuses, faqs, steps } from "./data/content";

const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL?.trim();
const navLinks = [
  ["videos", "Vídeos"],
  ["como-funciona", "Como funciona"],
  ["bonus", "Bônus"],
  ["faq", "Dúvidas"],
];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#inicio" className="brand" aria-label="ViralIA.pack, início" onClick={onClick}>
      <img src="/play.svg" width="42" height="37" alt="" />
      <span>ViralIA<span className="text-lime">.pack</span></span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const links = navLinks.map(([id, name]) => (
    <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{name}</a>
  ));

  return (
    <header className="site-header">
      <div className="page-width header-row">
        <Brand onClick={() => setMenuOpen(false)} />
        <nav className="desktop-nav" aria-label="Principal">{links}</nav>
        <div className="header-actions flex items-center">
          <a href="#oferta" className="header-cta" onClick={() => setMenuOpen(false)}>
            <span className="max-[475px]:hidden">Garantir meu pack</span>
            <span className="min-[475px]:hidden">Ver oferta</span>
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <m.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="menu-shade" onClick={() => setMenuOpen(false)} />
            <nav aria-label="Menu para celular">{links}</nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero scene" aria-labelledby="hero-heading">
      <picture className="scene-art">
        <source srcSet="/images/viral-ia-sm.webp" media="(max-width: 740px)" />
        <img
          src="/images/viral-ia.webp" width="1536" height="1024" fetchPriority="high"
          alt="Garoto de camiseta azul com um celular nas mãos, em animação 3D, desenho, anime e filme realista"
        />
      </picture>
      <div className="page-width hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-heading">
            <span className="headline">120 vídeos</span>{" "}
            <span className="headline text-lime">virais com IA</span>
          </h1>
          <m.p
            className="hero-description"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12 }}
          >
            Prontos para postar no <strong>TikTok, Reels e Shorts.</strong><br />
            Sem gravar, sem editar e sem aparecer.
          </m.p>
          <m.div
            className="hero-actions flex items-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <a className="button-primary" href="#oferta">
              Quero o pack por R$ 19,90 <ArrowRight size={21} strokeWidth={2.5} />
            </a>
            <a className="preview-link" href="#videos">
              <span><Play size={14} strokeWidth={1.5} fill="currentColor" /></span>
              Ver prévias
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="how-section page-width" aria-labelledby="how-title">
      <div className="how-art">
        <img
          src="/images/estilos.webp" alt="A mesma pessoa ilustrada em anime e em animação 3D"
          loading="lazy" width="980" height="980"
        />
      </div>
      <div className="how-copy">
        <h2 className="section-title headline" id="how-title">Como <span className="text-lime">funciona</span></h2>
        <ol className="step-list">
          {steps.map((step, index) => (
            <m.li
              key={step.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "70px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <span className="headline text-lime" aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const bonusIcons = [CalendarDays, Captions, Clapperboard, AudioLines];

function Bonuses() {
  return (
    <section id="bonus" className="bonus-section page-width" aria-labelledby="bonus-heading">
      <div className="bonus-header">
        <h2 id="bonus-heading" className="section-title headline">4 bônus <span className="text-lime">inclusos</span></h2>
        <p>R$ 168 em materiais extras, sem custo adicional.</p>
      </div>
      <ul className="bonus-items">
        {bonuses.map((bonus, i) => {
          const Icon = bonusIcons[i];
          return (
            <li key={bonus.title}>
              <div className="flex items-center gap-3">
                <Icon size={26} strokeWidth={1.8} className="text-lime" />
                <span className="text-sm text-zinc-400 line-through">{bonus.value}</span>
              </div>
              <h3>{bonus.title}</h3>
              <p>{bonus.desc}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Offer() {
  const [showSamples, setShowSamples] = useState(false);
  const label = <>Quero o pack agora <ArrowUpRight size={21} strokeWidth={2.5} /></>;
  return (
    <section id="oferta" className="offer scene" aria-labelledby="offer-title">
      <picture className="scene-art">
        <source srcSet="/images/gato-estilos-sm.webp" media="(max-width: 740px)" />
        <img
          src="/images/gato-estilos.webp" alt="O gato CEO em 3D, quadrinhos, fotografia e anime"
          width="1440" height="960" loading="lazy"
        />
      </picture>
      <div className="page-width offer-inner">
        <div className="offer-copy">
          <h2 id="offer-title" className="headline section-title">Pack <span className="text-lime">ViralIA</span></h2>
          <ul className="my-7 grid gap-2.5">
            {["120 vídeos verticais prontos para postar", "Prompts, legendas e hashtags", "4 bônus e acesso vitalício"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-zinc-200">
                <Check size={19} strokeWidth={2.6} className="shrink-0 text-lime" />{item}
              </li>
            ))}
          </ul>
          <p className="mb-2 text-zinc-400"><s>De R$ 197,00</s></p>
          <div className="price-row">
            <p className="headline">R$ 19,90</p>
            <span>Pagamento único</span>
          </div>
          {CHECKOUT_URL ? (
            <a href={CHECKOUT_URL} className="button-primary">{label}</a>
          ) : (
            <button onClick={() => setShowSamples(true)} className="button-primary">{label}</button>
          )}
          <p className="mt-5 flex items-center gap-2 text-sm text-zinc-300">
            <ShieldCheck size={18} className="text-lime" /> Garantia de 7 dias
          </p>
        </div>
      </div>
      {showSamples && <SampleDownload onDismiss={() => setShowSamples(false)} />}
    </section>
  );
}

function Questions() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <section id="faq" className="faq page-width" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="headline section-title">Dúvidas <span className="text-lime">frequentes</span></h2>
      <div className="faq-list">
        {faqs.map((item, index) => {
          const isOpen = index === expanded;
          return (
            <div key={item.q}>
              <h3>
                <button
                  onClick={() => setExpanded(isOpen ? null : index)}
                  aria-expanded={isOpen} aria-controls={`answer-${index}`}
                >
                  {item.q}
                  <Plus className={`shrink-0 transition-transform ${isOpen ? "rotate-45 text-lime" : ""}`} size={21} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={`answer-${index}`}
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p>{item.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const info = {
  Termos: "Você pode usar as prévias em suas publicações nas redes sociais. Não revenda os arquivos nem os redistribua como um pacote. Respeite as regras da sua rede sobre conteúdo gerado com IA. Não há garantia de visualizações ou de resultados.",
  Privacidade: "Os favoritos ficam armazenados apenas neste navegador. Para removê-los, desmarque o coração de cada vídeo ou limpe os dados do site. O download das prévias não exige cadastro.",
};

function Footer() {
  const [page, setPage] = useState<keyof typeof info | null>(null);
  return (
    <footer className="site-footer">
      <div className="page-width footer-content">
        <Brand />
        <p>&copy; {new Date().getFullYear()} ViralIA.pack</p>
        <div className="footer-links">
          <button onClick={() => setPage("Termos")}>Termos</button>
          <button onClick={() => setPage("Privacidade")}>Privacidade</button>
          <a className="circle-button" href="#inicio" aria-label="Voltar ao topo"><ArrowUp size={18} /></a>
        </div>
      </div>
      {page && (
        <Dialog onDismiss={() => setPage(null)} labelledBy="info-heading">
          <div className="dialog-copy">
            <h2 id="info-heading" className="headline">{page}</h2>
            <p>{info[page]}</p>
          </div>
        </Dialog>
      )}
    </footer>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div id="inicio">
          <Header />
          <main>
            <Hero />
            <Gallery />
            <HowItWorks />
            <Bonuses />
            <Offer />
            <Questions />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}