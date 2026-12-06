import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export default function StoryChapter({ products = [] }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  const artwork = [
    ...new Set(
      [...products]
        .sort((a, b) => Number(b.featured) - Number(a.featured))
        .map((product) => product.images?.[0])
        .filter(Boolean)
    ),
  ].slice(0, 2);

  if (!artwork.length) {
    artwork.push("/images/posters.png");
  }

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const header = document.querySelector(".sticky-shell");

    if (!track || !stage) return;

    const desktop = window.matchMedia("(min-width: 900px) and (min-height: 760px)");
    const compact = window.matchMedia("(max-width: 899px), (hover: none) and (pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (value) => Math.min(1, Math.max(0, value));
    let frame = 0;

    function update() {
      frame = 0;

      if (reduced.matches) {
        stage.style.setProperty("--p", "1");
        stage.classList.remove("is-in-view");
        return;
      }

      const viewportHeight = window.innerHeight;
      const headerHeight = Math.min(
        header?.getBoundingClientRect().height || 0,
        viewportHeight * 0.75
      );
      const rect = stage.getBoundingClientRect();
      let progress;

      if (track.classList.contains("is-directed")) {
        // Preserve the original desktop sticky choreography.
        const distance = Math.max(1, track.offsetHeight - stage.offsetHeight);
        progress = clamp((headerHeight - track.getBoundingClientRect().top) / distance);
      } else {
        // On phones, tablets and short windows, animate through normal scrolling.
        const visibleHeight = Math.max(1, viewportHeight - headerHeight);
        progress = clamp((viewportHeight - rect.top) / (visibleHeight + rect.height));
      }

      stage.style.setProperty("--p", progress.toFixed(4));

      // A short, one-shot entrance flourish also moves while scrolling is paused.
      // Replays only after the section leaves and re-enters the viewport.
      const artRect = stage.querySelector(".story-art")?.getBoundingClientRect() || rect;
      const visible = Math.max(0, Math.min(artRect.bottom, viewportHeight) - Math.max(artRect.top, headerHeight));
      const threshold = Math.min(80, artRect.height * 0.20);
      stage.classList.toggle("is-in-view", visible > threshold);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function configure() {
      const headerHeight = header?.getBoundingClientRect().height || 0;
      track.style.setProperty("--story-top", `${headerHeight}px`);
      track.classList.toggle(
        "is-directed",
        desktop.matches && !compact.matches && !reduced.matches &&
          window.innerHeight - headerHeight >= 520
      );
      schedule();
    }

    const observer = window.ResizeObserver ? new ResizeObserver(configure) : null;
    if (header) observer?.observe(header);
    observer?.observe(stage);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", configure);
    const mediaQueries = [desktop, compact, reduced];
    for (const media of mediaQueries) {
      if (media.addEventListener) media.addEventListener("change", configure);
      else media.addListener?.(configure);
    }
    configure();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", configure);
      for (const media of mediaQueries) {
        if (media.removeEventListener) media.removeEventListener("change", configure);
        else media.removeListener?.(configure);
      }
      track.classList.remove("is-directed");
      stage.classList.remove("is-in-view");
      track.style.removeProperty("--story-top");
      stage.style.removeProperty("--p");
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="nsm-story"
      aria-labelledby="story-heading"
    >
      <div ref={stageRef} className="story-stage">
        {/* MOVING GRAPHIC LAYERS */}
        <div className="story-orbit story-orbit-one" aria-hidden="true" />
        <div className="story-orbit story-orbit-two" aria-hidden="true" />
        <span className="story-star" aria-hidden="true">✳</span>

        {/* EDITORIAL TYPOGRAPHY */}
        <div className="story-copy">
          <span className="story-chapter">01 / OUR LITTLE UNIVERSE</span>
          <h2 id="story-heading">
            <span className="story-line-one">Small things.</span>
            <em className="story-line-two">Big feelings.</em>
          </h2>
          <p>
            Original art, everyday objects and little
            moments of joy. Made for people who like
            their world a little more colorful.
          </p>
          <a className="pill-button story-button" href="#/collections">
            Find your thing
            <ArrowUpRight size={21} />
          </a>
        </div>

        {/* ORIGINAL ARTWORK — NO NEW IMAGES */}
        <div
          className={`story-art ${artwork.length === 1 ? "story-art-single" : ""}`}
          aria-hidden="true"
        >
          <div className="story-art-shape" />
          {artwork.map((src, index) => (
            <div className={`story-frame story-frame-${index + 1}`} key={src}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </div>
          ))}
          <span className="story-art-sticker">
            MADE<br />WITH<br />HEART.
          </span>
        </div>

        {/* CHAPTER TRANSITION */}
        <div className="story-bottom" aria-hidden="true">
          <span>NOT SO ORDINARY</span>
          <span>✳</span>
          <span>ART FOR EVERY DAY</span>
        </div>
      </div>
    </section>
  );
}
