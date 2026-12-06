
import { useEffect, useRef } from "react";
import "./MotionExperience.css";

/* =========================================
   ORIGINAL LOGO CONFIGURATION
========================================= */

const LOGO = {
  width: 740,
  height: 337,
};

const DOT = {
  x: 365,
  y: 162,
  width: 24,
  height: 21,
};

const clamp = (value) =>
  Math.max(0, Math.min(1, value));

const ease = (value) =>
  value * value * (3 - 2 * value);

const mix = (a, b, t) =>
  a + (b - a) * t;

/* =========================================
   MEASURE ORIGINAL LOGO
========================================= */

function measureLogo(image) {
  const box = image.getBoundingClientRect();

  const scale = Math.min(
    box.width / LOGO.width,
    box.height / LOGO.height
  );

  const offsetX =
    (box.width - LOGO.width * scale) / 2;

  const offsetY =
    (box.height - LOGO.height * scale) / 2;

  const left = offsetX + DOT.x * scale;
  const top = offsetY + DOT.y * scale;

  const right = left + DOT.width * scale;
  const bottom = top + DOT.height * scale;

  return {
    x: box.left + (left + right) / 2,

    y: box.top + (top + bottom) / 2,

    scale,

    cutout: `polygon(
      evenodd,
      0 0,
      100% 0,
      100% 100%,
      0 100%,
      0 0,
      ${left}px ${top}px,
      ${left}px ${bottom}px,
      ${right}px ${bottom}px,
      ${right}px ${top}px,
      ${left}px ${top}px,
      0 0
    )`,
  };
}

/* =========================================
   LOGO DOT CONTROLS
========================================= */

function hideLogoDot(image, measurement) {
  image.style.setProperty(
    "--nsm-dot-cutout",
    measurement.cutout
  );

  image.classList.add("nsm-dot-away");
}

function restoreLogoDot(image) {
  image?.classList.remove("nsm-dot-away");

  image?.style.removeProperty(
    "--nsm-dot-cutout"
  );
}

function isOriginalLogo(image) {
  return (
    image?.complete &&
    image.naturalWidth === LOGO.width &&
    image.naturalHeight === LOGO.height &&
    getComputedStyle(image).objectFit ===
      "contain"
  );
}

/* =========================================
   MAIN MOTION EXPERIENCE
========================================= */

export default function MotionExperience({
  route,
}) {
  const dotRef = useRef(null);

  /* =====================================
     SCROLL REVEAL ANIMATIONS
  ===================================== */

  useEffect(() => {
    const main = document.querySelector(
      ".site > main"
    );

    if (!main || !window.IntersectionObserver) {
      return;
    }

    const selector = [
      ".hero-copy",
      ".intro > h2",
      ".intro > p",
      ".section-title",
      ".section-intro",
      ".product-tile",
      ".category-card",
      ".about-copy",
      ".collection-hero-copy",
      ".related-card",
      ".product-detail-copy",
    ].join(",");

    const seen = new WeakSet();
    const observed = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add(
            "nsm-motion-reveal"
          );

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
      }
    );

    function observeNewContent() {
      main
        .querySelectorAll(selector)
        .forEach((element) => {
          if (seen.has(element)) return;

          seen.add(element);
          observed.add(element);
          observer.observe(element);
        });

      for (const element of observed) {
        if (!element.isConnected) {
          observer.unobserve(element);
          observed.delete(element);
        }
      }
    }

    observeNewContent();

    const mutation = new MutationObserver(
      observeNewContent
    );

    mutation.observe(main, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();

      observed.forEach((element) =>
        element.classList.remove(
          "nsm-motion-reveal"
        )
      );
    };
  }, [route]);

  /* =====================================
     TRAVELLING LOGO DOT
  ===================================== */

  useEffect(() => {
    // Homepage only.

    if (route !== "home" && route !== "") {
      return;
    }

    const dot = dotRef.current;

    const header = document.querySelector(
      ".site .brand img"
    );

    const footer = document.querySelector(
      ".site .footer-logo"
    );

    const shell = document.querySelector(
      ".site .sticky-shell"
    );

    const main = document.querySelector(
      ".site > main"
    );

    if (!dot || !header || !footer || !shell) {
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frame = 0;

    /* RESET ANIMATION */

    function reset() {
      dot.hidden = true;

      restoreLogoDot(header);
      restoreLogoDot(footer);
    }

    /* UPDATE DOT POSITION */

    function update() {
      frame = 0;

      const scroll = Math.max(
        0,
        window.scrollY
      );

      const width =
        document.documentElement.clientWidth;

      const height = window.innerHeight;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          height
      );

      if (
        reduced.matches ||
        !CSS.supports(
          "clip-path",
          "polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%)"
        ) ||
        !isOriginalLogo(header) ||
        !isOriginalLogo(footer) ||
        scroll < 1 ||
        maxScroll < 150
      ) {
        reset();
        return;
      }

      const start = measureLogo(header);
      const end = measureLogo(footer);

      if (!start.scale || !end.scale) {
        reset();
        return;
      }

      /* PHASE 1 — LEAVE HEADER */

      const depart = ease(
        clamp(scroll / 230)
      );

      /* PHASE 2 — FOLLOW SCROLL */

      const edgeX =
        width - (width < 600 ? 13 : 25);

      const edgeY = Math.max(
        shell.getBoundingClientRect().bottom + 22,
        height * 0.55
      );

      /* PHASE 3 — APPROACH FOOTER */

      const visible =
        end.y > 0 &&
        end.y < height - 5;

      const approach = clamp(
        (height + 65 - end.y) /
          (height * 0.4 + 65)
      );

      const finish = visible
        ? clamp(
            1 - (maxScroll - scroll) / 170
          )
        : 0;

      const dock = ease(
        Math.max(approach, finish)
      );

      /* REMOVE HEADER DOT TEMPORARILY */

      hideLogoDot(header, start);

      /* RESTORE FOOTER DOT ON ARRIVAL */

      if (dock >= 0.999 && visible) {
        restoreLogoDot(footer);
        dot.hidden = true;
        return;
      }

      hideLogoDot(footer, end);

      /* CALCULATE DOT SIZE */

      const travelScale = Math.max(
        start.scale,
        width < 600 ? 0.38 : 0.52
      );

      const scale = mix(
        mix(start.scale, travelScale, depart),
        end.scale,
        dock
      );

      /* CALCULATE DOT POSITION */

      const x = mix(
        mix(start.x, edgeX, depart),
        end.x,
        dock
      );

      const y = mix(
        mix(start.y, edgeY, depart),
        end.y,
        dock
      );

      /* PERFECTLY ROUND TRAVELLING DOT */

        const size = Math.max(
        DOT.width,
        DOT.height
        ) * scale;

        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;

        dot.style.transform = `translate3d(
        ${x - size / 2}px,
        ${y - size / 2}px,
        0
        )`;

        /* Remove previous image-based styling */

        dot.style.removeProperty("background-size");
        dot.style.removeProperty("background-position");
        dot.style.removeProperty("filter");

        dot.hidden = false;
            }

    /* PERFORMANCE OPTIMIZATION */

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }

    /* EVENT LISTENERS */

    window.addEventListener(
      "scroll",
      schedule,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      schedule
    );

    header.addEventListener(
      "load",
      schedule
    );

    footer.addEventListener(
      "load",
      schedule
    );

    reduced.addEventListener?.(
      "change",
      schedule
    );

    const resize = window.ResizeObserver
      ? new ResizeObserver(schedule)
      : null;

    [
      main,
      shell,
      header,
      footer,
      footer.closest(".footer"),
    ]
      .filter(Boolean)
      .forEach((element) =>
        resize?.observe(element)
      );

    schedule();

    /* CLEANUP */

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        schedule
      );

      window.removeEventListener(
        "resize",
        schedule
      );

      header.removeEventListener(
        "load",
        schedule
      );

      footer.removeEventListener(
        "load",
        schedule
      );

      reduced.removeEventListener?.(
        "change",
        schedule
      );

      resize?.disconnect();

      reset();
    };
  }, [route]);

  return (
    <span
      ref={dotRef}
      className="nsm-travelling-dot"
      aria-hidden="true"
      hidden
    />
  );
}
