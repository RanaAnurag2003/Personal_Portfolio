// Animated cards stack (scroll-driven), adapted from the 21st.dev "Animated Cards Stack"
// component to plain JS for this Vite project (no shadcn / TypeScript / cva needed).
import * as React from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";

const cn = (...c) => c.filter(Boolean).join(" ");

const ContainerScrollContext = React.createContext(undefined);

export function useContainerScrollContext() {
  const ctx = React.useContext(ContainerScrollContext);
  if (ctx === undefined) {
    throw new Error("useContainerScrollContext must be used within <ContainerScroll>");
  }
  return ctx;
}

/** Tall scroll area; its scroll progress drives every card inside it. */
export function ContainerScroll({ children, style, className, ...props }) {
  const scrollRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start center", "end end"],
  });

  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress }}>
      <div
        ref={scrollRef}
        className={cn("relative min-h-svh w-full", className)}
        style={{ perspective: "1000px", ...style }}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  );
}

/** Box the stacked cards sit in. */
export function CardsContainer({ children, className, style, ...props }) {
  return (
    <div className={cn("relative", className)} style={{ perspective: "1000px", ...style }} {...props}>
      {children}
    </div>
  );
}

/**
 * One card in the stack. Starts tilted; as you scroll it straightens and then
 * flies up out of the stack, revealing the next card underneath.
 */
export const CardTransformed = React.forwardRef(function CardTransformed(
  { arrayLength, index, incrementY = 10, incrementZ = 10, incrementRotation = -index + 90, className, style, ...props },
  ref
) {
  const { scrollYProgress } = useContainerScrollContext();

  const start = index / (arrayLength + 1);
  const end = (index + 1) / (arrayLength + 1);
  const range = [start, end];
  const rotateRange = [range[0] - 1.5, range[1] / 1.5];

  const y = useTransform(scrollYProgress, range, ["0%", "-180%"]);
  const rotate = useTransform(scrollYProgress, rotateRange, [incrementRotation, 0]);
  const transform = useMotionTemplate`translateZ(${index * incrementZ}px) translateY(${y}) rotate(${rotate}deg)`;

  return (
    <motion.div
      layout="position"
      ref={ref}
      style={{
        top: index * incrementY,
        transform,
        backfaceVisibility: "hidden",
        zIndex: (arrayLength - index) * incrementZ,
        ...style,
      }}
      className={cn("absolute will-change-transform", className)}
      {...props}
    />
  );
});

/** One letter of the background word: rises into place early in the scroll. */
function StackLetter({ char, i, progress, from, step }) {
  const start = from + i * step;
  const y = useTransform(progress, [start, start + 0.06], ["110%", "0%"]);
  const opacity = useTransform(progress, [start, start + 0.05], [0, 1]);
  return (
    <motion.span className="inline-block will-change-transform" style={{ y, opacity }}>
      {char}
    </motion.span>
  );
}

/**
 * Big background word. Letters rise in one by one (lettersIn = [start, end] of scroll progress),
 * then the word wipes from white to red over wipe = [start, end].
 */
export function StackBackgroundWord({ text, className, lettersIn = [0, 0.15], wipe = [0.33, 1] }) {
  const { scrollYProgress } = useContainerScrollContext();
  const chars = [...text].map((c) => (c === " " ? "\u00A0" : c)); // keep spaces between words
  const step = (lettersIn[1] - lettersIn[0] - 0.06) / Math.max(1, chars.length - 1);
  const right = useTransform(scrollYProgress, wipe, [100, 0]);
  const clipPath = useMotionTemplate`inset(0 ${right}% 0 0)`;
  const word = (colorClass) =>
    chars.map((c, i) => (
      <span key={i} className={`inline-block overflow-hidden align-top ${colorClass}`}>
        <StackLetter char={c} i={i} progress={scrollYProgress} from={lettersIn[0]} step={step} />
      </span>
    ));
  return (
    <div className={cn("absolute inset-0 flex items-center justify-center pointer-events-none select-none", className)} aria-hidden="true">
      <div className="relative font-buzzworthy uppercase leading-none tracking-tight whitespace-nowrap">
        <span className="block">{word("text-white")}</span>
        <motion.span className="absolute inset-0 block" style={{ clipPath }}>
          {word("text-[#ef4444]")}
        </motion.span>
      </div>
    </div>
  );
}

/** Slides its children in from the right between the given scroll progress points. */
export function StackSlideIn({ children, range = [0.16, 0.3], className }) {
  const { scrollYProgress } = useContainerScrollContext();
  const x = useTransform(scrollYProgress, range, ["110vw", "0vw"]);
  const opacity = useTransform(scrollYProgress, [range[0], range[0] + 0.04], [0, 1]);
  return (
    <motion.div className={cn("will-change-transform", className)} style={{ x, opacity }}>
      {children}
    </motion.div>
  );
}
