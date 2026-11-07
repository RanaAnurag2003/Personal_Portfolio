/**
 * Custom line & word text splitter utility.
 * Wraps visual lines in overflow:hidden containers for buzzworthy masked reveals,
 * without requiring the paid GSAP SplitText plugin.
 */

export function splitTextIntoLines(element) {
  if (!element || element._isSplit) return element?._splitLines || [];

  // Store original HTML for clean reversion
  const originalHTML = element.innerHTML;
  element._originalHTML = originalHTML;

  // 1. Split text into individual word spans
  const text = element.textContent.trim();
  const words = text.split(/\s+/);
  
  element.innerHTML = words
    .map((word) => `<span class="split-word" style="display: inline-block;">${word}</span>`)
    .join(" ");

  const wordSpans = Array.from(element.querySelectorAll(".split-word"));
  if (wordSpans.length === 0) return [];

  // 2. Group words by computed vertical offset into lines
  const linesMap = new Map();
  wordSpans.forEach((span) => {
    const top = Math.round(span.offsetTop);
    if (!linesMap.has(top)) {
      linesMap.set(top, []);
    }
    linesMap.get(top).push(span.textContent);
  });

  // 3. Reconstruct into masked line containers
  const lines = Array.from(linesMap.values());
  element.innerHTML = lines
    .map((lineWords) => {
      const lineText = lineWords.join(" ");
      return `<span class="line-mask" style="display: block; overflow: hidden; vertical-align: top;"><span class="line-inner" style="display: block; will-change: transform;">${lineText}</span></span>`;
    })
    .join("");

  element._isSplit = true;
  element._splitLines = Array.from(element.querySelectorAll(".line-inner"));

  return element._splitLines;
}

export function revertSplit(element) {
  if (element && element._isSplit && element._originalHTML) {
    element.innerHTML = element._originalHTML;
    element._isSplit = false;
    delete element._splitLines;
    delete element._originalHTML;
  }
}
