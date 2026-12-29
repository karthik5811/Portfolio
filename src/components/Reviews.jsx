import React, { useEffect, useRef } from "react";
import projects from "../data/projects";

const reviews = projects.filter(
  ({ review }) => review?.quote && review.attribution,
);
const multiple = reviews.length > 1;
const duration = 15000;
const loop = multiple ? [...reviews, ...reviews] : reviews;

export default function Reviews() {
  const section = useRef(null);
  const track = useRef(null);
  const motion = useRef(null);
  const touch = useRef(null);
  useEffect(() => {
    if (!multiple) return;
    const root = section.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const animation = track.current.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      {
        duration: duration * reviews.length,
        iterations: Infinity,
        easing: "linear",
      },
    );
    motion.current = animation;

    function sync() {
      const hovering =
        matchMedia("(hover: hover)").matches && root.matches(":hover");
      if (hovering || reduced.matches || root.querySelector(":focus-visible"))
        animation.pause();
      else animation.play();
    }

    const events = [
      "mouseenter",
      "mouseleave",
      "focusin",
      "focusout",
      "touchend",
      "touchcancel",
    ];
    events.forEach((event) => root.addEventListener(event, sync));
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      events.forEach((event) => root.removeEventListener(event, sync));
      reduced.removeEventListener("change", sync);
      animation.cancel();
    };
  }, []);
  if (!reviews.length) return null;
  function move(step) {
    const animation = motion.current;
    if (!animation) return;
    const position = animation.currentTime / duration;
    const next =
      step > 0 ? Math.floor(position) + 1 : Math.ceil(position - 0.07) - 1;
    animation.currentTime =
      ((next + reviews.length) % reviews.length) * duration;
  }
  return (
    <section
      className="reviews"
      ref={section}
      aria-label="Client reviews"
      aria-roledescription="carousel"
    >
      <div className="review-heading">
        <h2>
          {reviews.every((p) => p.sample) ? "Sample reviews" : "Client reviews"}
        </h2>
        {multiple && (
          <div className="review-buttons">
            <button aria-label="Previous review" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="Next review" onClick={() => move(1)}>
              →
            </button>
          </div>
        )}
      </div>
      <div
        className="review-window"
        onTouchStart={(e) => {
          touch.current = e.touches[0];
          motion.current?.pause();
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current,
            end = e.changedTouches[0];
          touch.current = null;
          if (!start || !multiple) return;
          const dx = end.clientX - start.clientX;
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) > Math.abs(end.clientY - start.clientY)
          )
            move(dx < 0 ? 1 : -1);
        }}
      >
        <div
          ref={track}
          className="review-track"
          style={{ "--count": loop.length }}
        >
          {loop.map(({ name, url, review, sample }, i) => {
            const stars = review.rating;
            return (
              <figure key={url + i} aria-hidden={i >= reviews.length}>
                <div className="review-meta">
                  {Number.isInteger(stars) && stars > 0 && stars <= 5 && (
                    <span role="img" aria-label={stars + " out of 5 stars"}>
                      {"★".repeat(stars)}
                      {"☆".repeat(5 - stars)}
                    </span>
                  )}
                  {sample ? "Placeholder · " : ""}
                  {name}
                </div>
                <blockquote>“{review.quote}”</blockquote>
                <figcaption>{review.attribution}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
