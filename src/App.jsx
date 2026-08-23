import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import "./App.css";
import pixelCharacter from "./assets/keerthana-pixel.png";

const worlds = [
  {
    number: "01",
    title: "ROAM",
    subtitle: "PLACES I'VE BEEN",
    description:
      "Mountains, roads, cities, trails and everywhere that leaves something behind.",
    items: [
      "Ladakh",
      "Har Ki Dun",
      "Sandakphu",
      "Gujarat",
      "Friendship Peak",
    ],
  },
  {
    number: "02",
    title: "FRAME",
    subtitle: "PHOTOGRAPHY",
    description:
      "Images, experiments and visual fragments collected through the camera.",
    items: [
      "Travel photography",
      "Visual stories",
      "Photo essays",
      "Experiments",
    ],
  },
  {
    number: "03",
    title: "PEOPLE",
    subtitle: "PORTRAITS",
    description:
      "Faces, personalities and small moments I've had the chance to photograph.",
    items: [
      "Portraits",
      "Candid",
      "Editorial",
      "People",
    ],
  },
  {
    number: "04",
    title: "TASTE",
    subtitle: "CAFÉS + FOOD",
    description:
      "Places I've stopped, things I've eaten and details worth remembering.",
    items: [
      "Cafés",
      "Food",
      "Restaurants",
      "City finds",
    ],
  },
  {
    number: "05",
    title: "MAKE",
    subtitle: "PERSONAL PROJECTS",
    description:
      "Things I've built, designed, photographed, experimented with and imagined.",
    items: [
      "Creative projects",
      "Experiments",
      "Design",
      "Ideas",
    ],
  },
];

function App() {
  const [activeWorld, setActiveWorld] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [contactProgress, setContactProgress] = useState(0);

  const characterRef = useRef(null);
  const ringRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x =
        (event.clientX / window.innerWidth - 0.5) * 2;

      const y =
        (event.clientY / window.innerHeight - 0.5) * 2;

      document.documentElement.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );

      if (characterRef.current) {
        characterRef.current.style.transform = `
          translate3d(
            calc(-50% + ${x * 14}px),
            calc(-50% + ${y * 10}px),
            0
          )
          rotateY(${x * 4}deg)
          rotateX(${-y * 2}deg)
        `;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `
          translate(-50%, -50%)
          rotate(${x * 8}deg)
          scale(${1 + Math.abs(x + y) * 0.025})
        `;
      }
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const globalProgress =
        documentHeight > 0
          ? scrollTop / documentHeight
          : 0;

      setScrollProgress(globalProgress);

      if (contactRef.current) {
        const rect =
          contactRef.current.getBoundingClientRect();

        const viewportHeight = window.innerHeight;

        const distance =
          viewportHeight - rect.top;

        const sectionHeight =
          rect.height + viewportHeight;

        const localProgress = Math.min(
          1,
          Math.max(
            0,
            distance / sectionHeight
          )
        );

        setContactProgress(localProgress);
      }
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  const scrollToWorlds = () => {
    document
      .getElementById("worlds")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <div className="site">

      {/* =====================================================
          CUSTOM CURSOR
      ===================================================== */}

      <div className="cursor-dot" />

      <div className="cursor-ring" />

      <div className="cursor-crosshair">
        +
      </div>


      {/* =====================================================
          SCROLL SENSOR
      ===================================================== */}

      <div className="scroll-sensor">

        <div className="scroll-sensor-label">
          SCROLL
        </div>

        <div className="scroll-track">

          <div
            className="scroll-fill"
            style={{
              height: `${scrollProgress * 100}%`,
            }}
          />

        </div>

        <div className="scroll-percent">
          {String(
            Math.round(scrollProgress * 100)
          ).padStart(2, "0")}
        </div>

      </div>


      {/* =====================================================
          SLIDE 01 — HERO
      ===================================================== */}

      <section className="hero">

        <div className="hero-grid" />

        <div className="hero-glow" />

        <div className="noise" />


        {/* TOP NAV */}

        <header className="topbar">

          <div className="top-left">
            KRS / 2026
          </div>

          <nav>

            <a href="#about">
              ABOUT
            </a>

            <a href="#worlds">
              INDEX
            </a>

            <a href="#contact">
              CONTACT
            </a>

          </nav>

        </header>


        {/* HERO COPY */}

        <div className="hero-copy">

          <div className="archive-label">
            DIGITAL ARCHIVE / 001
          </div>

          <h1>
            KEERTHANA
          </h1>

          <div className="hero-tags">

            <span>
              TRAVEL
            </span>

            <span>
              PHOTOGRAPHY
            </span>

            <span>
              CREATE
            </span>

            <span className="target-symbol">
              ◎
            </span>

          </div>

          <p className="hero-description">
            A digital archive of places
            <br />
            I've been, people I've met,
            <br />
            things I've seen and
            <br />
            things I make.
          </p>

          <button
            className="scroll-indicator"
            onClick={scrollToWorlds}
          >
            <span>
              SCROLL
            </span>

            <span>
              TO EXPLORE
            </span>

            <strong>
              ↓
            </strong>

          </button>

        </div>


        {/* =================================================
            PIXEL + ORBIT
        ================================================= */}

        <div className="character-stage">

          <div
            className="orbit-ring"
            ref={ringRef}
          />

          <div className="orbit-dot dot-one" />

          <div className="orbit-dot dot-two" />

          <div className="orbit-dot dot-three" />


          <img
            ref={characterRef}
            src={pixelCharacter}
            alt="Keerthana pixel character"
            className="pixel-character"
          />


          <div className="drag-label">
            MOVE / EXPLORE
          </div>


          {/* =================================================
              FIVE WORLD LABELS

              These are intentionally positioned by CSS
              around the SAME circular orbit.
          ================================================= */}

          {worlds.map((world, index) => (
            <button
              key={world.number}
              className={`world-label world-orbit-${index + 1}`}
              onClick={() =>
                setActiveWorld(index)
              }
            >

              <small>
                {world.number}
              </small>

              <strong>
                {world.title}
              </strong>

              <span>
                {world.subtitle}
              </span>

            </button>
          ))}

        </div>


        <div className="open-hint">
          CLICK TO OPEN
          <br />
          A WORLD
        </div>

      </section>


      {/* =====================================================
          SLIDE 02 — CHOOSE YOUR WORLD
      ===================================================== */}

      <section
        className="index-section"
        id="worlds"
      >

        <div className="index-intro">

          <span className="section-number">
            01
          </span>

          <h2>
            CHOOSE
            <br />
            YOUR
            <br />
            WORLD
          </h2>

          <div className="red-ellipse" />

          <p>
            SELECT A WORLD
            <br />
            TO STEP INSIDE →
          </p>

        </div>


        <div className="world-grid">

          {worlds.map(
            (world, index) => (

              <button
                key={world.number}
                className={`world-card card-${index + 1}`}
                onClick={() =>
                  setActiveWorld(index)
                }
              >

                <div className="card-number">
                  {world.number}
                </div>

                <div className="card-content">

                  <h3>
                    {world.title}
                  </h3>

                  <span>
                    {world.subtitle}
                  </span>

                </div>

                <div className="card-arrow">
                  ↗
                </div>

                <div
                  className={`card-shape shape-${
                    index + 1
                  }`}
                />

                <div className="card-texture" />

              </button>

            )
          )}

        </div>

      </section>


      {/* =====================================================
          SLIDE 03 — ABOUT ME
      ===================================================== */}

      <section
        className="about-section"
        id="about"
      >

        <div className="about-visual">

          <div className="about-grid" />

          <div className="about-shape shape-large" />

          <div className="about-shape shape-small" />


          <img
            src={pixelCharacter}
            alt="Keerthana pixel character"
            className="about-pixel"
          />


          <div className="vertical-title">
            ABOUT ME
          </div>


          <div className="about-coordinate">
            12°58' N
            <br />
            77°35' E
          </div>


          <div className="about-marker">
            +
          </div>

        </div>


        <div className="about-copy">

          <span className="section-number">
            02
          </span>

          <div className="small-line" />

          <h2>
            I'm drawn to places,
            <br />
            people and{" "}
            <em>
              stories.
            </em>
          </h2>


          <p>
            I like being somewhere unfamiliar,
            carrying a camera, meeting people,
            noticing details and turning those
            moments into something visual.
          </p>


          <p>
            This archive is a collection of the
            places I go, people I photograph,
            things I eat, ideas I build and
            stories I want to remember.
          </p>


          <div className="about-notes">

            <span>
              ALWAYS LEARNING.
            </span>

            <span>
              ALWAYS EXPLORING.
            </span>

            <span>
              ALWAYS CREATING.
            </span>

          </div>


          <button
            className="about-button"
            onClick={scrollToContact}
          >
            KEEP GOING →
          </button>

        </div>

      </section>


      {/* =====================================================
          SLIDE 04 — LET'S MAKE IT WORTH SEEING
      ===================================================== */}

      <section
        className="contact-section"
        id="contact"
        ref={contactRef}
      >

        <div className="contact-noise" />

        <div className="contact-grid" />

        <div className="contact-orbit orbit-a" />

        <div className="contact-orbit orbit-b" />


        <div className="contact-cross cross-one">
          +
        </div>

        <div className="contact-cross cross-two">
          +
        </div>


        <div className="contact-meta">
          KRS / 004
          <br />
          END OF ARCHIVE
        </div>


        {/* LEFT SIDE */}

        <div className="contact-copy">

          <span className="contact-kicker">
            GOT AN IDEA?
          </span>


          <h2>

            <span className="lets-make">
              LET'S MAKE
            </span>

            <span
              className="worth-seeing"
              style={{
                "--fill-progress":
                  contactProgress,
              }}
            >
              IT WORTH SEEING.
            </span>

          </h2>


          <p>
            Something worth photographing.
            <br />
            Something worth building.
            <br />
            Something worth remembering.
          </p>


          <div className="contact-cta">
            MAKE SOMETHING
            <br />
            PEOPLE WANT TO LOOK AT.

            <span>
              ↘
            </span>

          </div>

        </div>


        {/* RIGHT SIDE LINKS */}

        <div className="contact-links">

          <div className="links-label">
            FIND ME / SAY HELLO
          </div>


          <a
            href="#"
            className="contact-link"
          >
            <span>
              01
            </span>

            INSTAGRAM

            <b>
              ↗
            </b>
          </a>


          <a
            href="#"
            className="contact-link"
          >
            <span>
              02
            </span>

            LINKEDIN

            <b>
              ↗
            </b>
          </a>


          <a
            href="#"
            className="contact-link"
          >
            <span>
              03
            </span>

            EMAIL

            <b>
              ↗
            </b>
          </a>


          <a
            href="#"
            className="contact-link"
          >
            <span>
              04
            </span>

            PHOTOGRAPHY

            <b>
              ↗
            </b>
          </a>

        </div>


        <div className="contact-bottom">

          <span>
            TRAVEL / PHOTOGRAPHY / CREATE
          </span>

          <span>
            LET'S BUILD SOMETHING VISUAL.
          </span>

          <span>
            © 2026 KEERTHANA R.
          </span>

        </div>

      </section>


      {/* =====================================================
          WORLD OVERLAY
      ===================================================== */}

      {activeWorld !== null && (

        <div className="world-overlay">

          <button
            className="close-world"
            onClick={() =>
              setActiveWorld(null)
            }
            aria-label="Close"
          >
            ×
          </button>


          <div className="overlay-number">
            {worlds[activeWorld].number}
          </div>


          <div className="overlay-content">

            <span>
              DIGITAL ARCHIVE
            </span>


            <h2>
              {worlds[activeWorld].title}
            </h2>


            <h3>
              {worlds[activeWorld].subtitle}
            </h3>


            <p>
              {worlds[activeWorld].description}
            </p>


            <div className="overlay-items">

              {worlds[
                activeWorld
              ].items.map(
                (item, index) => (

                  <div key={item}>

                    <span>
                      0{index + 1}
                    </span>

                    {item}

                    <b>
                      ↗
                    </b>

                  </div>

                )
              )}

            </div>


            <div className="coming-soon">
              PHOTOGRAPHS / COMING SOON
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;