import Resume from './pages/Resume.jsx';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  ExternalLink,
} from 'lucide-react';

import './styles.css';

// ==================================================
// SITE CONFIGURATION
// ==================================================

const SITE = {
  name: 'Abigail Bravo',
  location: 'Houston, Texas',
  university: 'University of Houston',

  logo: '/images/ab-logo.png',
  headshot: '/images/headshot.jpg',
  resume: '/Abigail-Bravo-Resume.pdf',

  email: 'YOUR-EMAIL-HERE',
  linkedin: 'YOUR-LINKEDIN-URL',
  github: 'https://github.com/abbybravo',
  tiktok: 'YOUR-TIKTOK-URL',
};

// ==================================================
// INTRO CONVERSATION
// ==================================================

const conversation = [
  {
    from: 'them',
    text: 'So, who is Abigail Bravo?',
  },
  {
    from: 'me',
    text: 'I’m an engineer by education, a builder by nature, and someone who loves bringing people together.',
  },
  {
    from: 'me',
    image: true,
    caption: 'And that’s me! 👋',
  },
  {
    from: 'them',
    text: 'What kind of things do you work on?',
  },
  {
    from: 'me',
    text: 'Hardware, product, program coordination, and communities that help people grow.',
  },
  {
    from: 'them',
    text: 'What connects all of that?',
  },
  {
    from: 'me',
    text: 'I love turning good ideas into real progress — especially when people from different backgrounds build together.',
  },
];

// ==================================================
// EXPERIENCE & LEADERSHIP
// ==================================================

const experience = [
  {
    date: 'MAY 2025 — AUG 2025',
    title: 'Photomask Fab Support Engineering Intern',
    company: 'Micron Technology',
    category: 'MANUFACTURING / PROGRAM EXECUTION',
    description:
      'Evaluated reticle carrier performance through a six-trial study, coordinating work across 20+ engineering partners and contributing to future carrier recommendations.',
  },
  {
    date: 'JUN 2024 — AUG 2024',
    title: 'Mechanical / Pipe Field Engineering Intern',
    company: 'Bechtel',
    category: 'ENGINEERING / PROJECT EXECUTION',
    description:
      'Supported field engineering on a large-scale DOE project, developed equipment tracking tools, and coordinated stakeholder engagement.',
  },
  {
    date: '2024 — PRESENT',
    title: 'Secretary · Mentor',
    company: 'SHPE — University of Houston',
    category: 'LEADERSHIP / COMMUNITY',
    description:
      'Helped strengthen chapter operations through communication systems, automation, mentorship, and corporate engagement.',
  },
  {
    date: '2026 — PRESENT',
    title: 'Corporate Relations',
    company: 'ColorStack — University of Houston',
    category: 'TECHNOLOGY / INDUSTRY RELATIONS',
    description:
      'Building relationships with technology companies and creating opportunities for students to connect with industry.',
  },
  {
    date: '2026 — PRESENT',
    title: 'Professional Development / Corporate Relations',
    company: 'IEEE Women in Engineering — University of Houston',
    category: 'ENGINEERING / COMMUNITY',
    description:
      'Developing professional development experiences and corporate partnerships for women in engineering.',
  },
];

// ==================================================
// SELECTED WORK
// ==================================================

const projects = [
  {
    number: '01',
    name: 'PM Recruiting Hub',
    type: 'PRODUCT · AUTOMATION · COMMUNITY',
    description:
      'A resource hub helping students discover product management opportunities, organize recruiting efforts, and navigate the path into tech.',
    impact: '40+ opportunities · 30+ GitHub stars',
    tag: 'Product / Technology',
    visual: 'hub',
    href: 'https://github.com/abbybravo/PM-Recruiting-Hub',
    linkText: 'EXPLORE PROJECT',
  },
  {
    number: '02',
    name: 'Micron Reticle Carrier Evaluation',
    type: 'HARDWARE · MANUFACTURING · OPERATIONS',
    description:
      'A six-trial evaluation studying carrier performance across pre-shipment, post-transfer, and return conditions.',
    impact: '20+ engineering partners · Near-zero defectivity observed',
    tag: 'Hardware / Operations',
    visual: 'wafer',
  },
  {
    number: '03',
    name: 'SHPE Chapter Operations',
    type: 'LEADERSHIP · SYSTEMS · COMMUNITY',
    description:
      'Improved chapter operations through communication systems, calendar automation, mentorship, and a growing web presence.',
    impact: '500+ member community · 4,000+ newsletter recipients',
    tag: 'People / Leadership',
    visual: 'community',
  },
  {
    number: '04',
    name: 'Automated Object Sorter',
    type: 'ENGINEERING · PROTOTYPING · TEAMWORK',
    description:
      'Collaborated on a multidisciplinary engineering project to design, prototype, and test an automated object-sorting system.',
    impact: 'Top-3 team project · 433% Figure of Merit improvement',
    tag: 'Engineering / Design',
    visual: 'prototype',
  },
];

// ==================================================
// HONORS & AWARDS
// ==================================================

const awards = [
  {
    year: '2025',
    title: 'SHPE National Legacy Scholarship',
    detail: 'One of five recipients nationwide · $10,000 scholarship',
  },
  {
    year: '2026',
    title: 'Invited Speaker — SHPE National Convention',
    detail: 'Featured speaker at the STEM Luncheon, addressing 500+ attendees.',
  },
  {
    year: '2025',
    title: 'Hispanic Scholarship Fund STEM Summit',
    detail: 'Selected as one of 126 scholars.',
  },
  {
    year: '2025',
    title: 'SHPE Region 5 Elevator Pitch Competition',
    detail: 'First place.',
  },
];

// ==================================================
// BEYOND THE RÉSUMÉ — PHOTO GALLERY
// ==================================================

const gallery = [
  {
    src: '/images/gallery/shpe.jpg',
    caption: 'Building community through SHPE.',
    category: 'COMMUNITY',
  },
  {
    src: '/images/gallery/micron.jpg',
    caption: 'A summer learning about semiconductor manufacturing.',
    category: 'BEHIND THE SCENES',
  },
  {
    src: '/images/gallery/convention.jpg',
    caption: 'A moment from the SHPE National Convention.',
    category: 'MILESTONES',
  },
  {
    src: '/images/gallery/friends.jpg',
    caption: 'The people who make the journey meaningful.',
    category: 'LIFE',
  },
];

// ==================================================
// REUSABLE COMPONENTS
// ==================================================

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-kicker">
          {number} / {label}
        </div>

        <h2>{title}</h2>
      </div>

      {description && <p>{description}</p>}
    </div>
  );
}

function Logo({ className = '' }) {
  return (
    <a
      className={`site-logo ${className}`}
      href="#home"
      aria-label={`${SITE.name} home`}
    >
      <img src={SITE.logo} alt={SITE.name} />
    </a>
  );
}

// ==================================================
// PORTRAIT
// ==================================================

function Portrait({ className = 'portrait' }) {
  return (
    <div className={className} aria-hidden="true">
      <img
        src={SITE.headshot}
        alt=""
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />

      <span>AB</span>
    </div>
  );
}

// ==================================================
// INTRO PHONE
// ==================================================

function IntroConversation() {
  function getAlreadySeen() {
  return false;
}

  const [visible, setVisible] = useState(() =>
    getAlreadySeen() ? conversation.length : 0
  );

  const [typing, setTyping] = useState(!getAlreadySeen());
  const [dismissed, setDismissed] = useState(false);

  const messagesRef = useRef(null);

  useEffect(() => {
    const alreadySeen = getAlreadySeen();

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      setVisible(conversation.length);
      setTyping(false);
      return;
    }

    let timer;
    let index = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;

      if (index >= conversation.length) {
        setTyping(false);

        try {
          sessionStorage.setItem('abby-intro-seen', 'true');
        } catch {}

        return;
      }

      setTyping(true);

      timer = window.setTimeout(() => {
        if (cancelled) return;

        index += 1;
        setVisible(index);
        setTyping(index < conversation.length);

        timer = window.setTimeout(
          step,
          conversation[index - 1]?.from === 'me' ? 900 : 650
        );
      }, conversation[index]?.from === 'me' ? 1150 : 700);
    };

    const start = window.setTimeout(step, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(start);
      window.clearTimeout(timer);
    };
  }, []);

  // Scroll messages inside the phone, never resize the phone.
  useEffect(() => {
    const messages = messagesRef.current;
    if (!messages) return;

    requestAnimationFrame(() => {
      messages.scrollTo({
        top: messages.scrollHeight,
        behavior: 'smooth',
      });
    });
  }, [visible, typing]);

  const skipIntro = () => {
    setVisible(conversation.length);
    setTyping(false);
    setDismissed(true);

    try {
      sessionStorage.setItem('abby-intro-seen', 'true');
    } catch {}
  };

  const replayIntro = () => {
    setVisible(0);
    setTyping(true);
    setDismissed(false);

    try {
      sessionStorage.removeItem('abby-intro-seen');
    } catch {}
  };

  if (dismissed) {
    return (
      <div className="intro-dismissed">
        <span className="live-dot" />
        INTRO COMPLETE
        <button onClick={replayIntro}>Replay</button>
      </div>
    );
  }

  return (
    <section
      className="intro-wrap"
      aria-label="A quick introduction"
    >
      <div className="intro-topline">
      </div>

      <div className="phone-shell">
        <div className="phone-screen">
          <div className="phone-status">
            <span>9:41</span>
            <span className="status-icons">●●●　▰</span>
          </div>

          <div className="chat-header">
            <Portrait className="avatar" />

            <div>
              <strong>Abigail</strong>
              <small>Houston, Texas</small>
            </div>

            <span className="chat-header-mark">✳</span>
          </div>

          <div className="chat-date">TODAY</div>

          <div
            className="messages"
            ref={messagesRef}
            aria-live="polite"
          >
            {conversation.slice(0, visible).map((message, index) => (
              <div
                key={index}
                className={`message-row ${
                  message.from === 'me' ? 'outgoing' : 'incoming'
                }`}
              >
                {message.image ? (
                  <div className="photo-bubble">
                    <img
                      className="message-photo"
                      src={SITE.headshot}
                      alt="Abigail"
                    />
                    <span>{message.caption}</span>
                  </div>
                ) : (
                  <>
                
                    <div className="bubble">{message.text}</div>
                  </>
                )}
              </div>
            ))}

            {typing && (
              <div className="typing-indicator">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================================================
// PROJECT VISUALS
// ==================================================

function ProjectVisual({ type }) {
  if (type === 'wafer') {
    return (
      <div className="visual wafer-visual">
        <div className="wafer">
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>

        <span>PROCESS / MATERIALS</span>
      </div>
    );
  }

  if (type === 'hub') {
    return (
      <div className="visual hub-visual">
        <div className="mini-window">
          <div className="mini-bar">
            <i />
            <i />
            <i />
          </div>

          <div className="mini-title">PM opportunities</div>

          <div className="mini-lines">
            <i />
            <i />
            <i />
          </div>

          <div className="mini-pill">Explore roles ↗</div>
        </div>

        <span>PRODUCT / SYSTEMS</span>
      </div>
    );
  }

  if (type === 'community') {
    return (
      <div className="visual community-visual">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <b>
          500<span>+</span>
        </b>

        <small>PEOPLE · ONE COMMUNITY</small>

        <span className="visual-label">
          LEADERSHIP / IMPACT
        </span>
      </div>
    );
  }

  return (
    <div className="visual prototype-visual">
      <div className="conveyor">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="sorter-arm" />
      <div className="sorter-base" />

      <span>DESIGN / ITERATION</span>
    </div>
  );
}

// ==================================================
// NAVIGATION
// ==================================================

function Navigation({ theme, toggleTheme }) {
  return (
    <header className="nav wrap">
      <Logo />

      <nav aria-label="Main navigation">
        <a href="#about">ABOUT</a>
        <a href="#experience">EXPERIENCE</a>
        <a href="#work">WORK</a>
        <a href="#honors">HONORS</a>
        <a href="#beyond">BEYOND</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <div className="nav-actions">
        <a className="resume-link" href="/resume">
          RÉSUMÉ <ArrowUpRight size={13} />
        </a>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${
            theme === 'light' ? 'dark' : 'light'
          } mode`}
        >
          {theme === 'light' ? (
            <Moon size={17} />
          ) : (
            <Sun size={17} />
          )}
        </button>
      </div>
    </header>
  );
}

// ==================================================
// ABOUT
// ==================================================

function About() {
  return (
    <section className="about-section wrap section-pad" id="about">
      <div className="section-kicker">01 / ABOUT ME</div>

      <div className="about-grid">
        <div className="about-story">
          <h2>
            An engineer by education.
            <br />
            <em>A builder by nature.</em>
          </h2>

          <p>
            I’m Abigail Bravo, a Mechanical Engineering student
            at the University of Houston with a minor in Business
            Administration. I’m interested in the intersection
            of technology, people, and execution — especially
            the work that brings engineering, business, and
            cross-functional teams together.
          </p>

          <p>
            From semiconductor manufacturing to student
            communities, I’ve gravitated toward opportunities
            where I can bring structure to complex problems,
            connect people, and help move ideas forward.
          </p>

          <p>
            Long term, I’m working toward a career in technical
            program management and product leadership within
            technology and hardware.
          </p>
        </div>

        <aside className="about-details">
          <div>
            <strong>EDUCATION</strong>
            <p>
              B.S. Mechanical Engineering<br />
              University of Houston<br />
              Expected Graduation: December 2027
            </p>
          </div>

          <div>
            <strong><span>MINOR</span></strong>
            <p><span>Business Administration</span></p>
          </div>

          <div>
            <strong><span>CERTIFICATIONS</span></strong>
            <p>
              Google Project Management Certificate<br />
              General Motors Agile Project Management<br />
              C.T. Bauer Certificate in Corporate Entrepreneurship
            </p>
          </div>

          <div>
            <strong><span>BASED IN</span></strong>
            <p>Houston, Texas</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

// ==================================================
// EXPERIENCE
// ==================================================

function Experience() {
  return (
    <section
      className="experience-section section-pad"
      id="experience"
    >
      <div className="wrap">
        <SectionHeading
          number="02"
          label="EXPERIENCE & LEADERSHIP"
          title={
            <>
              Different rooms.
              <br />
              <em>Shared purpose.</em>
            </>
          }
          description="Experiences across engineering, technology, operations, and communities."
        />

        <div className="timeline">
          {experience.map((item, index) => (
            <article
              className="timeline-item"
              key={`${item.company}-${item.title}`}
            >
              <span className="timeline-date">{item.date}</span>

              <div className="timeline-content">
                <span className="project-type">{item.category}</span>
                <h3>{item.title}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>

              <span className="timeline-index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// SELECTED WORK
// ==================================================

function SelectedWork() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="wrap">
        <SectionHeading
          number="03"
          label="SELECTED WORK"
          title={
            <>
              Some things I’ve
              <br />
              <em>helped move forward.</em>
            </>
          }
          description="Projects that reflect how I approach problems: with curiosity, collaboration, and a focus on making something better."
        />

        <div className="project-list">
          {projects.map((project) => (
            <article
              className="project-row"
              key={project.number}
            >
              <div className="project-number">{project.number}</div>

              <div className="project-main">
                <div className="project-type">{project.type}</div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-impact">
                  ↳ {project.impact}
                </div>

                <span className="project-tag">{project.tag}</span>

                {project.href && (
                  <a
                    className="project-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkText} <ArrowUpRight size={14} />
                  </a>
                )}
              </div>

              <ProjectVisual type={project.visual} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// HONORS & AWARDS
// ==================================================

function Honors() {
  return (
    <section
      className="honors-section wrap section-pad"
      id="honors"
    >
      <SectionHeading
        number="04"
        label="HONORS & AWARDS"
        title={
          <>
            Milestones worth
            <br />
            <em>celebrating.</em>
          </>
        }
        description="Recognition made possible by the people, communities, and opportunities along the way."
      />

      <div className="awards-list">
        {awards.map((award) => (
          <article className="award-row" key={award.title}>
            <span>{award.year}</span>

            <div>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
            </div>

            <span className="award-mark">✳</span>
          </article>
        ))}
      </div>
    </section>
  );
}

// ==================================================
// BEYOND THE RÉSUMÉ
// ==================================================

function Beyond() {
  return (
    <section className="beyond-section section-pad" id="beyond">
      <div className="wrap">
        <SectionHeading
          number="05"
          label="BEYOND THE RÉSUMÉ"
          title={
            <>
              A little more
              <br />
              <em>of life in between.</em>
            </>
          }
          description="The people, places, experiences, and little moments that make the journey what it is."
        />

        <div className="gallery-grid">
          {gallery.map((photo) => (
            <figure className="gallery-item" key={photo.src}>
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
              />

              <figcaption>
                <span>{photo.category}</span>
                <p>{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// CONTACT / FOOTER
// ==================================================

function Contact() {
  return (
    <footer className="footer wrap section-pad" id="contact">
      <div className="section-kicker">06 / LET’S CONNECT</div>

      <div className="footer-grid">
        <h2>
          Have something
          <br />
          <em>good in mind?</em>
        </h2>

        <div className="footer-contact">
          <p>
            I’m always interested in thoughtful conversations,
            ambitious teams, and opportunities to build
            something meaningful.
          </p>

          <a href={`mailto:${SITE.email}`}>
            <Mail size={16} />
            EMAIL ME
            <ArrowUpRight size={14} />
          </a>

          <a href={SITE.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={16} />
            LINKEDIN
            <ArrowUpRight size={14} />
          </a>

          <a href={SITE.github} target="_blank" rel="noreferrer">
            <Github size={16} />
            GITHUB
            <ArrowUpRight size={14} />
          </a>

          <a href={SITE.tiktok} target="_blank" rel="noreferrer">
            <span className="social-text-icon">♪</span>
            TIKTOK
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <Logo className="footer-logo" />

        <span>MADE WITH INTENTION · HOUSTON, TX</span>

        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

// ==================================================
// MAIN APP
// ==================================================

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('abby-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('abby-theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <div className="site-shell">
      <Navigation
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow">
            </div>

            <h1>
              <em>Abigail</em>
              <br />
              <em>Bravo</em>
              <br />
            </h1>

            <p className="hero-lede">
              I’m Abigail — a senior at the University of Houston
              who's passionate about building things that bring people together. 
            </p>

            <div className="hero-tags">
              <span>PROGRAM MANAGEMENT</span>
              <span>PRODUCT</span>
              <span>HARDWARE</span>
            </div>

            <a className="text-link" href="#work">
              EXPLORE SELECTED WORK <ArrowDown size={14} />
            </a>
          </div>

          <div className="hero-aside">
            <IntroConversation />
          </div>
        </section>

        <About />
        <Experience />
        <SelectedWork />
        <Honors />
        <Beyond />
        <Contact />
      </main>
    </div>
  );
}

// ==================================================
// RENDER
// ==================================================

const isResumePage = window.location.pathname === '/resume';

createRoot(document.getElementById('root')).render(
  isResumePage ? <Resume /> : <App />
);