import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEFAULT_NEXT, DEFAULT_STORY } from "../OPENING AND LANDING PAGE/fresco-interview-template/components/fresco-interview-template/fresco-interview-template";
import FrescoInterviewTemplate from "../OPENING AND LANDING PAGE/fresco-interview-template/components/fresco-interview-template/fresco-interview-template";
import BiryaniLegendsTemplate from "../BODY/biryani-legends-template/components/biryani-legends-template/biryani-legends-template";
import Timeline from "./components/Timeline";
import { RIZAL_CHAPTERS } from "./data/rizal-life";
import rizalAiPortrait from "../ASSETS/images/rizal_ai_portrait.jpg";
import spoliariumImage from "../ASSETS/images/juan_luna_spoliarium.jpg";

type AppPhase = "opening" | "entering" | "entered";

const openingStory = {
  ...DEFAULT_STORY,
  kicker: "1861–1896",
  title: ["José", "Rizal"],
  subject: "A life that shaped a nation.",
  deck:
    "**From Calamba to Bagumbayan, enter the life and works of José Rizal.** _Portrait: an AI-generated illustration, not an archival photograph. Backdrop: Juan Luna’s public-domain painting Spoliarium (1884), shown as cultural context._",
  cta: null,
  backdrop: {
    src: spoliariumImage,
    alt: "Juan Luna’s Spoliarium, painted in 1884; used here as cultural context.",
    crop: [0, 0, 1, 1] as [number, number, number, number],
    focus: "50% 48%",
    mask: "hero" as const,
    keep: 0.58,
    gamma: 1.08,
    opacity: 0.84,
  },
  figures: [
    {
      src: rizalAiPortrait,
      alt: "AI-generated illustration of José Rizal; this is not a historical photograph.",
      key: "none" as const,
      x: 74,
      y: 39,
      w: 25,
      depth: 0.18,
      keep: 0.95,
      drift: 2,
    },
  ],
};

const nextSection = {
  ...DEFAULT_NEXT,
  label: "Begin",
  title: ["José Rizal"],
  blurb: "Open the notebook and follow the story from 1861 to 1896.",
  href: "#body-book",
  figure: null,
  backdrop: null,
};

function App() {
  const [phase, setPhase] = useState<AppPhase>("opening");
  const [timelineUnlocked, setTimelineUnlocked] = useState(false);
  const phaseRef = useRef<AppPhase>("opening");
  const openingShellRef = useRef<HTMLDivElement>(null);
  const timelineNavigationPendingRef = useRef(false);
  phaseRef.current = phase;

  useLayoutEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (phase === "opening") {
      window.scrollTo(0, 0);
      root.classList.add("rizal-pre-entry");
      body.classList.add("rizal-pre-entry");
    } else {
      root.classList.remove("rizal-pre-entry");
      body.classList.remove("rizal-pre-entry");
    }

    return () => {
      root.classList.remove("rizal-pre-entry");
      body.classList.remove("rizal-pre-entry");
    };
  }, [phase]);

  useLayoutEffect(() => {
    if (!timelineUnlocked || !timelineNavigationPendingRef.current) return;
    timelineNavigationPendingRef.current = false;
    const destination = document.getElementById("timeline");
    if (!destination) return;
    window.history.pushState(null, "", "#timeline");
    destination.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    destination.focus({ preventScroll: true });
  }, [timelineUnlocked]);

  const enterBook = () => {
    if (phaseRef.current !== "opening") {
      document.getElementById("body-book")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const shell = openingShellRef.current;
    const book = document.getElementById("body-book");
    const opening = shell?.querySelector<HTMLElement>(".fit-root");
    const bookStage = book?.querySelector<HTMLElement>(".bl-stage");
    if (!shell || !book || !opening || !bookStage) return;

    const bookTop = window.scrollY + book.getBoundingClientRect().top;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    phaseRef.current = "entering";
    setPhase("entering");

    requestAnimationFrame(() => {
      window.scrollTo(0, bookTop);
      gsap.set(bookStage, {
        transformOrigin: "center center",
        scale: reducedMotion ? 1 : 0.9,
        opacity: reducedMotion ? 1 : 0.72,
      });

      gsap.timeline({
        onComplete: () => {
          gsap.set([opening, bookStage], {
            clearProps: "transform,opacity,transformOrigin",
          });
          phaseRef.current = "entered";
          setPhase("entered");

          requestAnimationFrame(() => {
            book.scrollIntoView({ behavior: "auto", block: "start" });
            ScrollTrigger.refresh();
            book.focus({ preventScroll: true });
          });
        },
      })
        .to(
          opening,
          {
            scale: reducedMotion ? 1 : 1.12,
            opacity: 0,
            duration: reducedMotion ? 0.12 : 0.72,
            ease: reducedMotion ? "none" : "power2.in",
          },
          0,
        )
        .to(
          bookStage,
          {
            scale: 1,
            opacity: 1,
            duration: reducedMotion ? 0.12 : 0.78,
            ease: reducedMotion ? "none" : "power3.out",
          },
          0,
        );
    });
  };

  const handleAppNavigation = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return;
    if (phaseRef.current === "opening" && event.target.closest('a.fit-link[href="#body-book"]')) {
      event.preventDefault();
      enterBook();
      return;
    }

    if (
      !timelineUnlocked &&
      event.target.closest('#body-book a.bl-stamp[href="#timeline"]')
    ) {
      event.preventDefault();
      timelineNavigationPendingRef.current = true;
      setTimelineUnlocked(true);
    }
  };

  return (
    <div
      className="rizal-app"
      id="top"
      onClickCapture={handleAppNavigation}
    >
      {phase !== "entered" && (
        <div
          ref={openingShellRef}
          className={`rizal-opening-shell${phase === "entering" ? " rizal-opening-shell--entering" : ""}`}
        >
          <FrescoInterviewTemplate
            series={{ name: "Rizal", issue: "1861–1896", href: "#body-book" }}
            story={openingStory}
            sections={[]}
            quote={null}
            next={nextSection}
            social={[]}
            legal={[]}
            labels={{
              index: "Notebook",
              next: "Begin",
              scroll: "Tap to open the notebook",
              progress: "Reading progress",
              nextStory: "Open the notebook",
              menu: "Menu",
              top: "Top",
            }}
            palette="dusk"
            theme="dark"
            seed={4}
            heroOnly
            heroAction={
              phase === "opening"
                ? { label: "Open the José Rizal notebook", onActivate: () => enterBook() }
                : undefined
            }
            onNext={() => enterBook()}
          />
        </div>
      )}

      <section
        id="body-book"
        aria-label="Interactive notebook: José Rizal, 1861–1896"
        tabIndex={-1}
      >
        <BiryaniLegendsTemplate
          legends={RIZAL_CHAPTERS}
          title="José Rizal"
          subtitle="A life that shaped a nation"
          edition="1861–1896"
          publisher="Life and works of Rizal"
          epigraph="Across the page, classroom, clinic, and public square, learning and service became a language of nationhood."
          closing={{
            heading: "A life remembered",
            script: "The story continues",
            body: "Explore the dated events and source notes behind this working account of Rizal’s life.",
            primary: { label: "Explore the timeline", href: "#timeline" },
            secondary: { label: "Return to the notebook", href: "#body-book" },
            newsletter: "",
          }}
          columns={[]}
          socials={[]}
          colophon="A working narrative synthesized from the three supplied chronology PDFs. Historical claims remain subject to source-by-source review."
          copyright=""
          cta={null}
          preset="parchment"
        />
      </section>

      {timelineUnlocked && <Timeline />}
    </div>
  );
}

export default App;
