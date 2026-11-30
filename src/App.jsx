
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Volume2,
  VolumeX,
  Menu,
  X,
  Sparkles,
  Code2,
  Globe2,
  MoveUpRight,
} from "lucide-react";

import CosmicScene from "./CosmicScene";

const translations = {
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Contact"],
    status: "OPEN TO NEW OPPORTUNITIES",
    greeting: "HELLO, I'M MAHDI",
    title: "I BUILD",
    titleAccent: "DIGITAL WORLDS.",
    description:
      "Frontend Developer crafting immersive digital experiences through creative code, modern design and interactive technology.",
    primary: "Explore my universe",
    secondary: "Let's connect",
    scroll: "SCROLL TO EXPLORE",
    aboutLabel: "BEHIND THE SCREEN",
    aboutTitle: "A developer with a creative mind.",
    aboutText:
      "I am Mahdi, a frontend developer passionate about building interactive experiences. I enjoy transforming ideas into digital products that feel alive.",
    skillsLabel: "MY TECHNOLOGIES",
    skillsTitle: "Tools of my universe.",
    projectsLabel: "TRANSMISSIONS FROM MY WORLD",
    projectsTitle: "Selected projects.",
    projectsText:
      "Ideas transformed into interfaces. More experiments coming soon.",
    contactLabel: "READY FOR TAKEOFF?",
    contactTitle: "LET'S CREATE",
    contactAccent: "THE NEXT BIG THING.",
    contactText:
      "Have a project, an idea or an interesting challenge? Let's make something unforgettable.",
    contactButton: "Start a conversation",
    footer: "Crafted with curiosity by Mahdi.",
    projects: [
      {
        title: "Personal Universe",
        type: "PORTFOLIO / CREATIVE DEVELOPMENT",
        desc: "An immersive personal portfolio featuring a 3D cosmic world and interactive motion.",
        tags: ["React", "Three.js", "GSAP"],
        number: "01",
      },
      {
        title: "Digital Dashboard",
        type: "FRONTEND / UI DEVELOPMENT",
        desc: "A modern dashboard concept with responsive layouts and thoughtful interactions.",
        tags: ["React", "JavaScript", "CSS"],
        number: "02",
      },
      {
        title: "Creative Experience",
        type: "WEB DESIGN / INTERACTION",
        desc: "An experimental digital experience exploring motion, typography and visual storytelling.",
        tags: ["HTML", "CSS", "Motion"],
        number: "03",
      },
    ],
  },

  fa: {
    nav: ["خانه", "درباره من", "مهارت‌ها", "پروژه‌ها", "ارتباط"],
    status: "آماده همکاری در پروژه‌های جدید",
    greeting: "سلام، من مهدی هستم",
    title: "من دنیاهای",
    titleAccent: "دیجیتال می‌سازم.",
    description:
      "توسعه‌دهنده فرانت‌اند با علاقه به خلق تجربه‌های دیجیتال تعاملی، طراحی مدرن و کدنویسی خلاقانه.",
    primary: "ورود به دنیای من",
    secondary: "ارتباط با من",
    scroll: "برای کشف بیشتر اسکرول کنید",
    aboutLabel: "پشت این صفحه",
    aboutTitle: "توسعه‌دهنده‌ای با ذهنی خلاق.",
    aboutText:
      "من مهدی هستم؛ توسعه‌دهنده فرانت‌اند که از ساخت تجربه‌های تعاملی لذت می‌برد. تبدیل ایده‌ها به محصولات دیجیتال زنده و جذاب، چیزی است که به آن علاقه دارم.",
    skillsLabel: "تکنولوژی‌های من",
    skillsTitle: "ابزارهای دنیای من.",
    projectsLabel: "فرستاده‌هایی از دنیای من",
    projectsTitle: "پروژه‌های منتخب.",
    projectsText:
      "ایده‌هایی که به رابط‌های دیجیتال تبدیل شده‌اند. تجربه‌های بیشتری در راه است.",
    contactLabel: "آماده شروع هستی؟",
    contactTitle: "بیایید چیزی",
    contactAccent: "فراموش‌نشدنی بسازیم.",
    contactText:
      "پروژه، ایده یا چالش جالبی داری؟ بیایید با هم چیزی متفاوت خلق کنیم.",
    contactButton: "شروع گفتگو",
    footer: "با کنجکاوی ساخته شده توسط مهدی.",
    projects: [
      {
        title: "جهان شخصی من",
        type: "پورتفولیو / توسعه خلاقانه",
        desc: "پورتفولیوی سه‌بعدی با فضای کیهانی و تعاملات متحرک.",
        tags: ["React", "Three.js", "GSAP"],
        number: "01",
      },
      {
        title: "داشبورد دیجیتال",
        type: "فرانت‌اند / طراحی رابط",
        desc: "مفهوم داشبورد مدرن با چیدمان واکنش‌گرا و تعاملات دقیق.",
        tags: ["React", "JavaScript", "CSS"],
        number: "02",
      },
      {
        title: "تجربه خلاقانه",
        type: "طراحی وب / تعامل",
        desc: "تجربه‌ای آزمایشی با تمرکز بر حرکت، تایپوگرافی و روایت بصری.",
        tags: ["HTML", "CSS", "Motion"],
        number: "03",
      },
    ],
  },
};

const skills = [
  ["HTML5", "01"],
  ["CSS3", "02"],
  ["JavaScript", "03"],
  ["React", "04"],
  ["Three.js", "05"],
  ["Git & GitHub", "06"],
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [sound, setSound] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null);

  const audioRef = useRef(null);

  const fa = lang === "fa";
  const t = translations[lang];

  // باز و بسته کردن منوی بازی با ESC
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen((current) => !current);
        setActivePanel(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // پاک‌سازی صدای محیط هنگام خروج
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {}
        });

        audioRef.current.context.close();
      }
    };
  }, []);

  async function toggleSound() {
    if (sound && audioRef.current) {
      const { context, gain, oscillators } = audioRef.current;

      gain.gain.setTargetAtTime(0, context.currentTime, 0.5);

      window.setTimeout(() => {
        oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {}
        });

        context.close();
        audioRef.current = null;
      }, 900);

      setSound(false);
      return;
    }

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    await context.resume();

    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.value = 260;

    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.035, context.currentTime + 2);

    filter.connect(gain);
    gain.connect(context.destination);

    const oscillators = [55, 82.41, 110].map((frequency, index) => {
      const osc = context.createOscillator();
      const volume = context.createGain();

      osc.type = index === 1 ? "triangle" : "sine";
      osc.frequency.value = frequency;
      volume.gain.value = index === 0 ? 0.5 : 0.15;

      osc.connect(volume);
      volume.connect(filter);
      osc.start();

      return osc;
    });

    audioRef.current = { context, gain, oscillators };
    setSound(true);
  }

  const openPanel = (panel) => {
    setActivePanel(panel);
    setMenuOpen(false);
  };

  const closePanel = () => {
    setActivePanel(null);
  };

  const panelTitle = {
    about: fa ? "درباره من" : "ABOUT ME",
    skills: fa ? "مهارت‌های من" : "MY SKILLS",
    projects: fa ? "پروژه‌های من" : "MY PROJECTS",
    contact: fa ? "ارتباط با من" : "CONTACT",
  };

  return (
    <main className="game-shell" dir={fa ? "rtl" : "ltr"}>
      {/* دنیای سه‌بعدی */}
      <div className="game-world">
        <CosmicScene
          onSelectZone={openPanel}
          controlsEnabled={!menuOpen && !activePanel}
        />
      </div>

      {/* رابط کاربری بازی */}
      <div className="game-hud">

        {/* نوار بالایی */}
        <header className="game-topbar">
          <div className="game-brand">
            <span className="logo-mark">M</span>
            <div>
              <strong>MAHDI.DEV</strong>
              <small>BEYOND THE CODE</small>
            </div>
          </div>

          <div className="game-status">
            <span className="live-dot" />
            {fa ? "جهان آنلاین است" : "WORLD ONLINE"}
          </div>

          <div className="game-tools">
            <button
              className="game-icon-btn"
              onClick={toggleSound}
              title="Toggle sound"
              aria-label="Toggle sound"
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>

            <button
              className="game-language"
              onClick={() => setLang(fa ? "en" : "fa")}
            >
              <Globe2 size={16} />
              {fa ? "EN" : "FA"}
            </button>

            <button
              className="game-icon-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open game menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        {/* اطلاعات مأموریت */}
        <div className="mission-card">
          <span className="mission-label">
            {fa ? "مأموریت فعلی" : "CURRENT MISSION"}
          </span>

          <strong>
            {fa ? "جهان دیجیتال را کشف کن" : "EXPLORE THE DIGITAL WORLD"}
          </strong>

          <small>
            {fa
              ? "به درگاه‌ها نزدیک شو و تعامل کن"
              : "Explore portals and discover new zones"}
          </small>
        </div>

        {/* راهنمای کنترل */}
        <div className="game-controls-hint">
          <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
            <span>{fa ? "حرکت" : "MOVE"}</span>
          </div>
          <div><kbd>SPACE</kbd>
            <span>{fa ? "پرش" : "JUMP"}</span>
          </div>
          <div><kbd>ESC</kbd>
            <span>{fa ? "منو" : "MENU"}</span>
          </div>
        </div>

        {/* راهنمای پایین صفحه */}
        <div className="game-bottom">
          <span>MAHDI — DIGITAL EXPLORER</span>
          <span>{fa ? "نسخه آزمایشی جهان" : "WORLD BUILD 01.0"}</span>
        </div>

        {/* منوی بازی */}
        {menuOpen && (
          <div className="game-menu-overlay">
            <div className="game-menu">
              <span className="menu-eyebrow">
                {fa ? "منوی اصلی" : "MAIN MENU"}
              </span>

              <h1>
                {fa ? "جهان مهدی" : "MAHDI'S UNIVERSE"}
              </h1>

              <div className="game-menu-items">
                {[
                  ["about", fa ? "درباره من" : "ABOUT ME"],
                  ["skills", fa ? "مهارت‌ها" : "SKILLS"],
                  ["projects", fa ? "پروژه‌ها" : "PROJECTS"],
                  ["contact", fa ? "ارتباط" : "CONTACT"],
                ].map(([id, label], index) => (
                  <button
                    key={id}
                    onClick={() => openPanel(id)}
                  >
                    <span>0{index + 1}</span>
                    {label}
                    <ArrowUpRight size={18} />
                  </button>
                ))}
              </div>

              <button
                className="resume-game"
                onClick={() => setMenuOpen(false)}
              >
                {fa ? "ادامه بازی" : "RESUME GAME"}
              </button>

              <small>PRESS ESC TO CLOSE</small>
            </div>
          </div>
        )}

        {/* پنل‌های اطلاعاتی */}
        {activePanel && (
          <div className="game-panel-overlay">
            <section className="game-info-panel">
              <div className="panel-header">
                <div>
                  <span className="menu-eyebrow">
                    {fa ? "اطلاعات منطقه" : "ZONE INFORMATION"}
                  </span>
                  <h2>{panelTitle[activePanel]}</h2>
                </div>

                <button
                  className="game-icon-btn"
                  onClick={closePanel}
                  aria-label="Close panel"
                >
                  <X />
                </button>
              </div>

              {activePanel === "about" && (
                <div className="panel-content">
                  <h3>{t.aboutTitle}</h3>
                  <p>{t.aboutText}</p>
                  <div className="panel-tags">
                    <span>Frontend Developer</span>
                    <span>Creative Coding</span>
                    <span>React</span>
                  </div>
                </div>
              )}

              {activePanel === "skills" && (
                <div className="panel-content">
                  <p>{t.skillsTitle}</p>

                  <div className="panel-skills">
                    {skills.map(([name, number]) => (
                      <div className="panel-skill" key={name}>
                        <span>{number}</span>
                        <strong>{name}</strong>
                        <MoveUpRight size={17} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === "projects" && (
                <div className="panel-content">
                  <h3>{t.projectsTitle}</h3>
                  <p>{t.projectsText}</p>

                  <div className="panel-projects">
                    {t.projects.map((project) => (
                      <article key={project.number}>
                        <span>{project.number}</span>
                        <div>
                          <h3>{project.title}</h3>
                          <small>{project.type}</small>
                          <p>{project.desc}</p>
                          <div className="panel-tags">
                            {project.tags.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === "contact" && (
                <div className="panel-content">
                  <h3>{t.contactTitle} {t.contactAccent}</h3>
                  <p>{t.contactText}</p>

                  <a
                    href="mailto:hello@example.com"
                    className="game-contact-link"
                  >
                    <Mail size={18} />
                    {t.contactButton}
                    <ArrowUpRight size={18} />
                  </a>

                  <div className="panel-socials">
                    <a href="https://github.com/" target="_blank" rel="noreferrer">
                      <Github /> GitHub
                    </a>
                    <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                      <Linkedin /> LinkedIn
                    </a>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}