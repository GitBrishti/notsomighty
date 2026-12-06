
import { useEffect, useRef } from "react";

import "./CinematicMotion.css";

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

export default function CinematicMotion({ route }) {
  const progressRef = useRef(null);

  useEffect(() => {
    const site = document.querySelector(".site");

    const main = document.querySelector(
      ".site > main"
    );

    const progress = progressRef.current;

    if (!site || !main || !progress) return;

    /* KEEP CHECKOUT AND PAYMENT DISTRACTION FREE */

    const creativePage =
      route === "home" ||
      route === "" ||
      route === "collections" ||
      route === "fresh-finds" ||
      route === "artist" ||
      route === "vibe" ||
      route.startsWith("collections/") ||
      route.startsWith("product/");

    if (!creativePage) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const desktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let cleanup = () => {};

    function initialize() {
      cleanup();

      if (reduced.matches) return;

      site.classList.add("nsm-cinematic");

      progress.hidden = false;

      let frame = 0;

      let activeCard = null;

      let activeButton = null;

      const parallaxElements = new Set();

      const animations = [];

      const observed = new Set();

      const visible = new Set();

      /* =====================================
         PAGE ENTRANCE
      ===================================== */

      if (main.animate) {
        animations.push(
          main.animate(
            [
              { opacity: 0.65 },
              { opacity: 1 },
            ],
            {
              duration: 500,
              easing: "ease-out",
            }
          )
        );
      }

      /* =====================================
         COMIC PANEL OPENING
      ===================================== */

      const heroImage = main.querySelector(
        ".hero-poster img"
      );

      if (heroImage?.animate) {
        animations.push(
          heroImage.animate(
            [
              {
                clipPath: "inset(0 100% 0 0)",
              },
              {
                clipPath: "inset(0 0% 0 0)",
              },
            ],
            {
              duration: 950,
              easing:
                "cubic-bezier(0.77, 0, 0.175, 1)",
            }
          )
        );
      }

      /* =====================================
         PARALLAX ELEMENTS
      ===================================== */

      const parallaxSelector = [
        ".hero-poster img",
        ".hero-script",
        ".hero-spark",
        ".about-sticker",
        ".collection-giant-symbol",
      ].join(",");

      const observer =
        window.IntersectionObserver
          ? new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    visible.add(entry.target);
                  } else {
                    visible.delete(entry.target);

                    entry.target.style.removeProperty(
                      "--cine-y"
                    );

                    entry.target.style.removeProperty(
                      "--cine-rotate"
                    );
                  }
                });

                schedule();
              },
              {
                rootMargin: "80px",
              }
            )
          : null;

      function collectElements() {
        main
          .querySelectorAll(parallaxSelector)
          .forEach((element) => {
            if (observed.has(element)) return;

            observed.add(element);

            parallaxElements.add(element);

            element.classList.add(
              "nsm-cine-parallax"
            );

            if (observer) {
              observer.observe(element);
            } else {
              visible.add(element);
            }
          });

        for (const element of observed) {
          if (!element.isConnected) {
            observer?.unobserve(element);

            observed.delete(element);
            visible.delete(element);
            parallaxElements.delete(element);
          }
        }

        schedule();
      }

      /* =====================================
         SCROLL PROGRESS AND PARALLAX
      ===================================== */

      function updateScroll() {
        frame = 0;

        const height = window.innerHeight;

        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight -
            height
        );

        const scroll = Math.max(
          0,
          window.scrollY
        );

        const percentage = maxScroll
          ? clamp(scroll / maxScroll, 0, 1)
          : 0;

        progress.style.transform =
          `scaleX(${percentage})`;

        visible.forEach((element) => {
          const rect =
            element.getBoundingClientRect();

          const center =
            rect.top + rect.height / 2;

          const position = clamp(
            (height / 2 - center) /
              (height / 2),
            -1,
            1
          );

          const isArtwork =
            element.matches(".hero-poster img");

          const isSpark =
            element.matches(".hero-spark");

          const mobile =
            window.innerWidth < 768;

          const distance = isArtwork
            ? mobile
              ? 4
              : 10
            : mobile
              ? 6
              : 18;

          element.style.setProperty(
            "--cine-y",
            `${position * distance}px`
          );

          element.style.setProperty(
            "--cine-rotate",
            isSpark
              ? `${position * 18}deg`
              : "0deg"
          );
        });
      }

      function schedule() {
        if (!frame) {
          frame =
            requestAnimationFrame(updateScroll);
        }
      }

      /* =====================================
         3D MAGNETIC CARDS
      ===================================== */

      function resetCard() {
        if (!activeCard) return;

        activeCard.classList.remove(
          "nsm-cine-tilting"
        );

        activeCard.style.removeProperty(
          "--cine-rx"
        );

        activeCard.style.removeProperty(
          "--cine-ry"
        );

        activeCard = null;
      }

      /* =====================================
         MAGNETIC BUTTONS
      ===================================== */

      function resetButton() {
        if (!activeButton) return;

        activeButton.classList.remove(
          "nsm-cine-magnetic"
        );

        activeButton.style.removeProperty(
          "--cine-mx"
        );

        activeButton.style.removeProperty(
          "--cine-my"
        );

        activeButton = null;
      }

      function handlePointerMove(event) {
        if (
          !desktop.matches ||
          event.pointerType !== "mouse"
        ) {
          resetCard();
          resetButton();
          return;
        }

        if (!(event.target instanceof Element)) {
          return;
        }

        const card = event.target.closest(
          ".category-card, .product-tile, .related-card"
        );

        if (card !== activeCard) {
          resetCard();

          activeCard = card;
        }

        if (activeCard) {
          const rect =
            activeCard.getBoundingClientRect();

          const x = clamp(
            (event.clientX - rect.left) /
              Math.max(rect.width, 1),
            0,
            1
          );

          const y = clamp(
            (event.clientY - rect.top) /
              Math.max(rect.height, 1),
            0,
            1
          );

          activeCard.style.setProperty(
            "--cine-rx",
            `${(0.5 - y) * 9}deg`
          );

          activeCard.style.setProperty(
            "--cine-ry",
            `${(x - 0.5) * 9}deg`
          );

          activeCard.classList.add(
            "nsm-cine-tilting"
          );
        }

        const button = event.target.closest(
          ".pill-button"
        );

        const validButton =
          button &&
          !button.matches(
            ':disabled, [aria-disabled="true"]'
          )
            ? button
            : null;

        if (validButton !== activeButton) {
          resetButton();

          activeButton = validButton;
        }

        if (activeButton) {
          const rect =
            activeButton.getBoundingClientRect();

          const x = clamp(
            event.clientX -
              rect.left -
              rect.width / 2,
            -30,
            30
          );

          const y = clamp(
            event.clientY -
              rect.top -
              rect.height / 2,
            -20,
            20
          );

          activeButton.style.setProperty(
            "--cine-mx",
            `${x * 0.18}px`
          );

          activeButton.style.setProperty(
            "--cine-my",
            `${y * 0.18}px`
          );

          activeButton.classList.add(
            "nsm-cine-magnetic"
          );
        }
      }

      function resetPointer() {
        resetCard();
        resetButton();
      }

      /* =====================================
         FOOTER CINEMATIC REVEAL
      ===================================== */

      const footer = site.querySelector(
        ".footer"
      );

      const footerObserver =
        footer && window.IntersectionObserver
          ? new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    footer.classList.add(
                      "nsm-cine-footer-enter"
                    );

                    footerObserver.unobserve(
                      footer
                    );
                  }
                });
              },
              {
                threshold: 0.15,
              }
            )
          : null;

      if (footerObserver && footer) {
        footerObserver.observe(footer);
      }

      /* =====================================
         DYNAMIC API CONTENT
      ===================================== */

      const mutation = new MutationObserver(
        collectElements
      );

      mutation.observe(main, {
        childList: true,
        subtree: true,
      });

      const resize = window.ResizeObserver
        ? new ResizeObserver(schedule)
        : null;

      resize?.observe(main);

      collectElements();

      /* =====================================
         EVENT LISTENERS
      ===================================== */

      window.addEventListener(
        "scroll",
        schedule,
        { passive: true }
      );

      window.addEventListener(
        "resize",
        schedule
      );

      main.addEventListener(
        "pointermove",
        handlePointerMove,
        { passive: true }
      );

      main.addEventListener(
        "pointerleave",
        resetPointer
      );

      main.addEventListener(
        "pointercancel",
        resetPointer
      );

      window.addEventListener(
        "blur",
        resetPointer
      );

      desktop.addEventListener?.(
        "change",
        resetPointer
      );

      schedule();

      /* =====================================
         CLEANUP
      ===================================== */

      cleanup = () => {
        cancelAnimationFrame(frame);

        observer?.disconnect();

        footerObserver?.disconnect();

        mutation.disconnect();

        resize?.disconnect();

        animations.forEach((animation) =>
          animation.cancel()
        );

        resetPointer();

        parallaxElements.forEach((element) => {
          element.classList.remove(
            "nsm-cine-parallax"
          );

          element.style.removeProperty(
            "--cine-y"
          );

          element.style.removeProperty(
            "--cine-rotate"
          );
        });

        footer?.classList.remove(
          "nsm-cine-footer-enter"
        );

        site.classList.remove(
          "nsm-cinematic"
        );

        progress.hidden = true;

        window.removeEventListener(
          "scroll",
          schedule
        );

        window.removeEventListener(
          "resize",
          schedule
        );

        main.removeEventListener(
          "pointermove",
          handlePointerMove
        );

        main.removeEventListener(
          "pointerleave",
          resetPointer
        );

        main.removeEventListener(
          "pointercancel",
          resetPointer
        );

        window.removeEventListener(
          "blur",
          resetPointer
        );

        desktop.removeEventListener?.(
          "change",
          resetPointer
        );
      };
    }

    initialize();

    reduced.addEventListener?.(
      "change",
      initialize
    );

    return () => {
      cleanup();

      reduced.removeEventListener?.(
        "change",
        initialize
      );
    };
  }, [route]);

  return (
    <div
      ref={progressRef}
      className="nsm-cine-progress"
      aria-hidden="true"
      hidden
    />
  );
}
