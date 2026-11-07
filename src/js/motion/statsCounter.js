import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let counterTriggers = [];

/**
 * Parses raw text or data attributes into prefix, numeric value, and suffix.
 * Examples:
 *   "+240%" -> { prefix: "+", val: 240, suffix: "%" }
 *   "-34%"  -> { prefix: "-", val: 34, suffix: "%" }
 *   "+20K"  -> { prefix: "+", val: 20, suffix: "K" }
 *   "9Y+"   -> { prefix: "", val: 9, suffix: "Y+" }
 */
function parseCounterFormat(el) {
  const raw = el.getAttribute("data-count") || el.textContent.trim();
  const match = raw.match(/^([^\d]*?)(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return { prefix: "", val: 0, suffix: raw };
  }

  return {
    prefix: match[1] || "",
    val: parseFloat(match[2]),
    suffix: match[3] || "",
  };
}

/**
 * Initializes numeric counters that animate up from 0 when 80% visible.
 */
export function initStatsCounters(isReducedMotion = false) {
  destroyStatsCounters();

  if (typeof document === "undefined") return;

  const counterEls = document.querySelectorAll("[data-count]");

  counterEls.forEach((el) => {
    const { prefix, val, suffix } = parseCounterFormat(el);

    if (isReducedMotion) {
      el.textContent = `${prefix}${val}${suffix}`;
      return;
    }

    // Set initial display to 0
    el.textContent = `${prefix}0${suffix}`;

    const counterObj = { count: 0 };
    const isDecimal = val % 1 !== 0;

    const animateCount = () => {
      counterObj.count = 0;
      gsap.to(counterObj, {
        count: val,
        duration: motionConfig.duration.counter,
        ease: motionConfig.ease.power2Out,
        onUpdate: () => {
          const formatted = isDecimal
            ? counterObj.count.toFixed(1)
            : Math.floor(counterObj.count);
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${prefix}${val}${suffix}`;
        },
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      end: "bottom 10%",
      onEnter: animateCount,
      onEnterBack: animateCount,
      onLeaveBack: () => {
        counterObj.count = 0;
        el.textContent = `${prefix}0${suffix}`;
      },
    });

    counterTriggers.push(trigger);
  });
}

/**
 * Kills all stats counter triggers.
 */
export function destroyStatsCounters() {
  counterTriggers.forEach((trigger) => trigger.kill());
  counterTriggers = [];
}
