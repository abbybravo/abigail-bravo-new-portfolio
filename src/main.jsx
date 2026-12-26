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

  logoLight: '/images/light-mode-no-bg.png',
  logoDark: '/images/dark-mode-no-bg.png',

  headshot: '/images/headshot.jpg',
  resume: '/Abigail-Bravo-Resume.pdf',

  email: 'add formspree later',
  linkedin: 'https://www.linkedin.com/in/abigailbravo/',
  github: 'https://github.com/abbybravo',
  tiktok: 'https://www.tiktok.com/@theone6372_',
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
    text: 'I LOVE turning good ideas into real progress, especially when people from different backgrounds build together!',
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
    /* category: 'MANUFACTURING / PROGRAM EXECUTION', */
    description:
      'Evaluated reticle carrier performance through a six-trial study, coordinating work across 20+ engineering partners and contributing to future carrier recommendations.',
  },
  {
    date: 'JUN 2024 — AUG 2024',
    title: 'Mechanical/Pipe Field Engineering Intern',
    company: 'Bechtel Corporation',
    /* category: 'ENGINEERING / PROJECT EXECUTION', */
    description:
      'Supported field engineering on a large-scale DOE project, developed equipment tracking tools, and coordinated stakeholder engagement.',
  },
    {
    date: 'JAN 2019 — PRESENT',
    title: 'Project Engineer',
    company: "Squirrel's Remodeling",
    /* category: 'ENGINEERING / PROJECT EXECUTION', */
    description:
      '$100K+'
  },
  {
    date: '2024 — PRESENT',
    title: 'Secretary, Mentor',
    company: 'SHPE - University of Houston',
    /* category: 'LEADERSHIP / COMMUNITY', */
    description:
      'Helped strengthen chapter operations through communication systems, automation, mentorship, and corporate engagement.',
  },
  {
    date: '2026 — PRESENT',
    title: 'Corporate Relations',
    company: 'ColorStack - University of Houston',
    /* category: 'TECHNOLOGY / INDUSTRY RELATIONS', */
    description:
      'Building relationships with technology companies and creating opportunities for students to connect with industry.',
  },
  {
    date: '2026 — PRESENT',
    title: 'Corporate Relations',
    company: 'IEEE Women in Engineering - University of Houston',
    /* category: 'ENGINEERING / COMMUNITY', */
    description:
      'Developing professional development experiences and corporate partnerships for women in engineering.',
  },
];

// ==================================================
// projects - SELECTED WORK
// ==================================================

const projects = [
  {
    number: '01',
    name: 'Mechanical Design Automated Object Sorter',
    description:
      'Collaborated on a multidisciplinary engineering project to design, prototype, and test an automated object-sorting system.',
    impact: 'Top-3 team project · 433% Figure of Merit improvement',
    report: {
      href:"/reports/Final-Report.pdf",
      label: 'READ THE FULL REPORT',
    },
    visual: 'prototype',
    gallery: [
      {
        src: '/images/projects/object sorter/DBT_funnel_labeled.png',
        caption: 'Funnel',
      },
      {
        src: '/images/projects/object sorter/DBT_sorter_labeled.png',
        caption: 'Sorter',
      },
      {
        src: '/images/projects/object sorter/DBT_bracket_labeled.png',
        caption: 'Bracket',
      },
      {
        src: '/images/projects/object sorter/DBT_support_labeled.png',
        caption: 'Support',
      },
      {
        src: '/images/projects/object sorter/object-sorter.png',
        caption: 'final prototype assembly',
      },
    ],
  },

  {
    number: '02',
    name: 'PM Recruiting Hub',
    description:
      'A resource hub helping students discover product management opportunities, organize recruiting efforts, and navigate the path into tech.',
    impact: '40+ opportunities · 30+ GitHub stars',
    visual: 'hub',
    href: 'https://github.com/abbybravo/PM-Recruiting-Hub',
    linkText: 'EXPLORE PROJECT',
    gallery: [],
  },

  {
    number: '03',
    name: 'ESP32 Camera',
    description:
      'Designed, prototyped, and tested an ESP32-based camera system.',
    impact: 'lalalalala',
    visual: 'prototype',
    gallery: [
      {
        src: '/images/projects/camera/camera.png',
        caption: 'final prototype assembly',
      },
    ],
  },

  {
    number: '04',
    name: 'Lightsaber',
    description:
      'Constructed a custom lightsaber by assembling the hilt and blade, soldering and testing a microcontroller-based circuit with LEDs and sensors, and integrating all components into a fully functional, interactive device with final documentation.',
    impact: 'lalalalala',
    visual: 'prototype',
    gallery: [
      {
        src: '/images/projects/lightsaber/lightsaber.png',
        caption: 'final prototype assembly',
      },
    ],
  },

    {
    number: '05',
    name: '4-Cylinder Engine Simulation',
    description:
      'Built a parametric 4-cylinder piston-crankshaft mechanism using revolute, slider, and motion-linked joints to simulate accurate mechanical motion in Fusion 360.',
    impact: 'lalalalala',
    visual: 'prototype',
    gallery: [
      {
        src: '/images/projects/4-cylinder/4-cylinder.png',
        caption: 'final prototype assembly',
      },
    ],
    href: 'https://cougarnet1140.autodesk360.com/g/shares/SH28cd1QT2badd0ea72bedb823af72d1f1f1',
    linkText: 'EXPLORE PROJECT',
  },

  {
    number: '06',
    name: 'Bull Shark Dashboard',
    description:
      'This interactive Power BI dashboard visualizes global bull shark sightings from 2021-2026 using the GBIF Shark Sightings Dataset. It highlights regional hotspots, year-over-year trends, and the most recent recorded sighting. The project focuses on data cleaning, geographic mapping, and visual storytelling through custom design elements, summary metrics, and filter-driven exploration.',
    impact: '40+ opportunities · 30+ GitHub stars',
    visual: 'hub',
    href: 'https://app.powerbi.com/view?r=eyJrIjoiYWYwNGI4OTUtNzQwMS00ZDBiLWE2ZTQtMWQ5M2MxZjU0ZWYxIiwidCI6IjE3MGJiYWJkLWEyZjAtNGM5MC1hZDRiLTBlOGYwZjBjNDI1OSIsImMiOjN9',
    linkText: 'EXPLORE PROJECT',
    gallery: [],
  },

  {
    number: '07',
    name: 'Micron Reticle Carrier Evaluation',
    description:
      'A six-trial evaluation studying carrier performance across pre-shipment, post-transfer, and return conditions.',
    impact: '20+ engineering partners · Near-zero defectivity observed',
    visual: 'wafer',
    gallery: [],
  },
  {
    number: '08',
    name: 'S.A.A.W.',
    description: 'roblox game',
    impact: 'Potential Invite to Roblox Learning Hub',
    visual: 'S.A.A.W',
    href: 'https://devpost.com/software/s-a-a-w',
    linkText: 'EXPLORE PROJECT',
    gallery: [],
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
// BEYOND THE RÉSUMÉ — PHOTO GALLERY albums
// ==================================================


const albums = [
  {
    slug: 'hikes',
    title: 'hikes',
    number: '01',
    /* description: 'Trails, views & little adventures.', */
    photos: [
      {
        src: '/images/albums/hikes/sf-hike.jpeg',
        caption: 'sf bridge hike!',
      },
      
      {
        src: '/images/albums/hikes/cervidae.png',
        caption: 'cervidae peak!',
      },

      {
        src: '/images/albums/hikes/horseshoe.png',
        caption: 'horseshoe creek trail!',
      },

    ],
  },
  {
    slug: 'sports',
    title: 'sports',
    number: '02',
    /* description: 'Games, matches & experiences.', */
    photos: [
      {
        src: '/images/albums/sports/wc1.png',
        caption: 'wc 2026',
      },
      
      {
        src: '/images/albums/sports/wc2.png',
        caption: 'wc 2026 - memo 💔',
      },

      {
        src: '/images/albums/sports/shpe-flag-football.png',
        caption: 'shpe flag football 2026 champs',
      },

      {
        src: '/images/albums/sports/dempsey.png',
        caption: 'met clint dempsey during 2026 wc fest in houston!!',
      },

    ],
  },
  {
    slug: 'travel',
    title: 'travel',
    number: '03',
    /* description: 'Places, people & memories.', */
    photos: [
      {
        src: '/images/albums/travel/mexico-flag.png',
        caption: '1st time in mexico + world cup!!!',
      },

      {
        src: '/images/albums/travel/mexico-flight.png',
        caption: 'flying into mexico city!!!',
      },

      {
        src: '/images/albums/travel/travel1.png',
        caption: 'driving downtown',
      },
      
      {
        src: '/images/albums/travel/oregon-coast.jpg',
        caption: 'oregon coast',
      },

      {
        src: '/images/albums/travel/sf-return-2026.jpg',
        caption: 'plane ride back from sf',
      },
    ],
  },
  {
    slug: 'life',
    title: 'life',
    number: '04',
    /* description: 'Everything in between.', */
    photos: [
      {
        src: '/images/albums/life/life1.png',
        caption: 'houston symphony 2026 Christmas concert!',
      },

      {
        src: '/images/albums/life/me-speech.png',
        caption: 'me giving a speech at SHPE 2026',
      },

      {
        src: '/images/albums/life/talarico.png',
        caption: 'met talarico at school',
      },
      
    ],
  },
];


 // ==================================================
 // BEYOND THE RÉSUMÉ — INDIVIDUAL ALBUM PAGE
 // ==================================================

function AlbumPage({ album, onBack }) {
  return (
    <main className="album-page">
      <div className="wrap">
        <a
          className="album-back"
          href="/#beyond"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          ← BACK TO BEYOND THE RÉSUMÉ
        </a>

        <header className="album-page-header">
          <span>{album.number} / PHOTO ALBUM</span>
          <h1>{album.title}</h1>
          <p>{album.description}</p>
          <span className="album-photo-count">
            {album.photos.length} PHOTOS
          </span>
        </header>

        <div className="masonry-gallery">
          {album.photos.map((photo) => (
            <figure className="masonry-photo" key={photo.src}>
              <a
                href={photo.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open full-size photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                />
              </a>

              {photo.caption && (
                <figcaption>{photo.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>

        <a
          className="album-back"
          href="/#beyond"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          ← BACK TO BEYOND THE RÉSUMÉ
        </a>
      </div>
    </main>
  );
}


// ==================================================
// REUSABLE COMPONENTS
// ==================================================


function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading">
      <div>
        {(number || label) && (
          <div className="section-kicker">
            {number && <span>{number}</span>}
            {label && <span>{label}</span>}
          </div>
        )}

        <h2>{title}</h2>
      </div>

      {description && <p>{description}</p>}
    </div>
  );
}


function Logo({ theme }) {
  return (
    <a href="#top" className="site-logo">
      <img
        src={
          theme === 'light'
            ? SITE.logoLight
            : SITE.logoDark
        }
        alt={SITE.name}
      />
    </a>
  );
}

// ==================================================
// PORTRAIT
// ==================================================

function Portrait({ className = 'portrait' }) {
  return (
    <div className={className} aria-hidden="true">
      {/*
      <img
        src={SITE.headshot}
        alt=""
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      /> 
    */
      }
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
            <span>1:02</span>
            <span className="status-icons">●●●　▰</span>
          </div>

          <div className="chat-header">
            <Portrait className="avatar" />

            <div>
              <strong>Abigail</strong>
              <small>Houston, Texas</small>
            </div>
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
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ['ABOUT', '#about'],
    ['EXPERIENCE', '#experience'],
    ['WORK', '#work'],
    ['HONORS', '#honors'],
    ['BEYOND', '#beyond'],
    ['CONTACT', '#contact'],
  ];

  return (
    <header className="nav">
      <Logo theme={theme} />

      {/* Desktop navigation */}
      <nav aria-label="Main navigation">
        {navLinks.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <a className="resume-link" href="/resume">
          RESUME <ArrowUpRight size={13} />
        </a>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        {/* Mobile and tablet menu button */}
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Dropdown navigation */}
      {menuOpen && (
        <div className="mobile-nav">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}


// ==================================================
// ABOUT
// ==================================================

function About() {
  return (
    <section className="about-section wrap section-pad" id="about">
      <div className="about-grid">
        <div className="about-story">
          <h2>
            About Me
          </h2>

          <p>
            I’m Abby Bravo, a first-generation Mechanical Engineering student
            at the University of Houston with a minor in Business
            Administration. I’m interested in the intersection
            of technology, people, and execution, especially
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

          <p>
            Outside of the professional and academic world, I've been playing the violin for 12+ years and love running.
            Wherever I end up full-time, I hope to audition for their city's symphony. Once I have enough funds, I want to start with
            an IronMan 70.3, then a full iron-man and a national park marathon at some point too.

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
          title={
          <h2>
            Experience 
          </h2> /* issue w ith font, not changing to what about me has */ /* 12-23-26 fixed it */
          }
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
  const [activeGallery, setActiveGallery] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const closeGallery = () => {
    setActiveGallery(null);
    setActivePhotoIndex(0);
  };

  const nextPhoto = () => {
    setActivePhotoIndex((current) =>
      (current + 1) % activeGallery.gallery.length
    );
  };

  const previousPhoto = () => {
    setActivePhotoIndex((current) =>
      (current - 1 + activeGallery.gallery.length) %
      activeGallery.gallery.length
    );
  };

  useEffect(() => {
    if (!activeGallery) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeGallery();
      if (event.key === 'ArrowRight') nextPhoto();
      if (event.key === 'ArrowLeft') previousPhoto();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeGallery]);

  return (
    <section className="work-section section-pad" id="work">
      <div className="wrap">
        <SectionHeading
          title={<h2>Projects</h2>}
        />

        <div className="project-list">
          {projects.map((project) => (
            <article
              className="project-row"
              key={project.number}
            >
              <div className="project-number">
                {project.number}
              </div>

              <div className="project-main">
                <div className="project-type">
                  {project.type}
                </div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-impact">
                  ↳ {project.impact}
                </div>

                

                {project.tag && (
                  <span className="project-tag">
                    {project.tag}
                  </span>
                )}

                <div className="project-actions">
                  {project.report && (
                  <a
                    href={project.report.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-report-link"
                  >
                    <span>{project.report.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                  {project.href && (
                    <a
                      className="project-link"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.linkText || 'EXPLORE PROJECT'}
                      <ArrowUpRight size={14} />
                    </a>
                  )}

                  {project.gallery?.length > 0 && (
                    <button
                      className="project-link gallery-trigger" /* controls the view in gallery button */
                      type="button"
                      onClick={() => {
                        setActiveGallery(project);
                        setActivePhotoIndex(0);
                      }}
                    >
                      VIEW IN GALLERY
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </div>

              <ProjectVisual type={project.visual} />
            </article>
          ))}
        </div>
      </div>

      {activeGallery && (
        <div
          className="gallery-overlay"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeGallery.name} photo gallery`}
        >
          <button
            className="gallery-close"
            onClick={closeGallery}
            aria-label="Close gallery"
          >
            ×
          </button>

          <div
  className="gallery-viewer"
  onClick={(event) => event.stopPropagation()}
>
  <div className="gallery-stage">
    {activeGallery.gallery.length > 1 && (
      <button
        className="gallery-arrow"
        onClick={previousPhoto}
        aria-label="Previous photo"
      >
        <span> ← </span> 
      </button>
    )}

    <img
      className="gallery-modal-image"
      src={activeGallery.gallery[activePhotoIndex].src}
      alt={activeGallery.gallery[activePhotoIndex].caption}
    />

    {activeGallery.gallery.length > 1 && (
      <button
        className="gallery-arrow"
        onClick={nextPhoto}
        aria-label="Next photo"
      >
        <span> → </span>
      </button>
    )}
  </div>

  <div className="gallery-caption">
    <p>{activeGallery.gallery[activePhotoIndex].caption}</p>
    <span>
      {activePhotoIndex + 1} / {activeGallery.gallery.length}
    </span>
  </div>
</div>
              
          
        </div>
      )}
    </section>
  );
}


// ==================================================
// HONORS & AWARDS
// ==================================================

function Honors() {
  return (
    <section
      className="honors-section section-pad"
      id="honors"
    >
      <div className="wrap">
        <SectionHeading
          title={
            <h2>
              Honors & Awards
            </h2>
          }
        />

        <div className="awards-list">
          {awards.map((award) => (
            <article className="award-row" key={award.title}>
              <span>{award.year}</span>

              <div>
                <h3>{award.title}</h3>
                <p>{award.detail}</p>
              </div>

            </article>
          ))}
        </div>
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
          title={
            <h2>Beyond the Resume!</h2>
          }
        />

        <div className="album-grid">
          {albums.map((album) => (
            <a
              className="album-card"
              href={`/beyond/${album.slug}`}
              key={album.slug}
            >
              <div className="album-cover">
                <img
                  src={album.photos[0].src}
                  alt={album.title}
                  loading="lazy"
                />
              </div>

              <div className="album-info">
                <div>
                  <span className="album-number">{album.number}</span>
                  <h3>{album.title}</h3>
                  <p>{album.description}</p>
                </div>

                <span className="album-arrow">↗</span>
              </div>
            </a>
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
      <div className="section-kicker"></div>

      <div className="footer-grid">
        <h2>
          Let's connect!
        </h2>

        <div className="footer-contact">
          <p>
            Looking for Spring + Summer 2027 internship opportunities!
            <br />
            Always down to chat about tech, soccer, sharks, and anything in between.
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

        <span></span>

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
  const goBackToAlbums = () => {
  window.location.href = '/#beyond';
};
  const currentAlbum = albums.find(
  (album) => window.location.pathname === `/beyond/${album.slug}`
);
if (currentAlbum) {
  return (
    <div className="site-shell">
      <Navigation
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <AlbumPage
        album={currentAlbum}
        onBack={goBackToAlbums}
      />
    </div>
  );
}

  useEffect(() => {
  if (window.location.hash === '#beyond') {
    requestAnimationFrame(() => {
      document.getElementById('beyond')?.scrollIntoView();
    });
  }
}, []);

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