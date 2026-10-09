import React from "react";

/**
 * Converts ALL-CAPS / uppercase backend or CMS text strings into running letters
 * (sentence case / normal mixed case), preserving tech acronyms like AI, CRM, EHR, etc.
 */
export function toRunningCase(str) {
  if (!str || typeof str !== "string") return str;

  const trimmed = str.trim();
  // Check if string is completely uppercase
  if (trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) {
    const acronyms = ["AI", "CRM", "EHR", "FHIR", "HIPAA", "API", "EST", "UI", "UX", "iOS", "ARR", "IT", "QA"];
    
    let lower = trimmed.toLowerCase();
    
    // Capitalize first character of sentences (after . ! ?)
    let sentenceCased = lower.replace(/(^\s*|[.!?]\s+)([a-z])/g, (match, separator, char) => {
      return separator + char.toUpperCase();
    });

    // Also capitalize word right after colon
    sentenceCased = sentenceCased.replace(/(:\s+)([a-z])/g, (match, separator, char) => {
      return separator + char.toUpperCase();
    });

    // Restore acronyms
    acronyms.forEach((acronym) => {
      const regex = new RegExp(`\\b${acronym.toLowerCase()}\\b`, "gi");
      sentenceCased = sentenceCased.replace(regex, acronym);
    });

    return sentenceCased;
  }

  return str;
}

/**
/**
 * Utility to render project titles on a single line in running letters,
 * keeping the brand gradient styling on trailing words.
 */
export const renderSingleLineTitle = (title) => {
  if (!title || typeof title !== "string") return title;

  const processed = toRunningCase(title).replace(/\n/g, " ").trim();
  const words = processed.split(/\s+/);

  if (words.length <= 1) {
    return <span className="brand-gradient-text">{processed}</span>;
  }

  const firstWord = words[0];
  const restWords = words.slice(1).join(" ");

  return (
    <>
      <span>{firstWord}</span>{" "}
      <span className="brand-gradient-text">{restWords}</span>
    </>
  );
};

/**
 * Utility to split project titles into clean lines in running letters.
 * Short titles (2-3 words, e.g. "Ace Blend") remain on a single line.
 */
export const renderTwoLineTitle = (title, options = {}) => {
  if (!title || typeof title !== "string") return title;

  if (options.singleLine) {
    return renderSingleLineTitle(title);
  }

  const processed = toRunningCase(title).trim();

  // Handle explicit newlines
  if (processed.includes("\n")) {
    const lines = processed.split("\n").filter(Boolean);
    const line1 = lines[0].trim();
    const line2 = lines.slice(1).join(" ").trim();
    const l1Space = line1.indexOf(" ");
    const l1First = l1Space > -1 ? line1.substring(0, l1Space) : line1;
    const l1Rest = l1Space > -1 ? line1.substring(l1Space + 1) : "";
    return (
      <>
        <span>{l1First}</span>{" "}
        {l1Rest && <span className="brand-gradient-text">{l1Rest}</span>}
        <br />
        <span className="brand-gradient-text">{line2}</span>
      </>
    );
  }

  const words = processed.split(/\s+/);
  if (words.length <= 1) {
    return <span className="brand-gradient-text">{processed}</span>;
  }

  // Short titles (2-3 words, e.g., "Ace Blend") stay cleanly on a single line
  if (words.length <= 3) {
    const firstWord = words[0];
    const restWords = words.slice(1).join(" ");
    return (
      <>
        <span>{firstWord}</span>{" "}
        <span className="brand-gradient-text">{restWords}</span>
      </>
    );
  }

  // Calculate clean 2-line split index for longer titles
  let splitIdx = Math.floor(words.length / 2);
  if (words.length >= 5 && words.length <= 6) {
    splitIdx = 2;
  } else if (words.length >= 7 && words.length <= 8) {
    splitIdx = 3;
  }

  const line1Words = words.slice(0, splitIdx);
  const line2Words = words.slice(splitIdx);

  const firstWord = line1Words[0];
  const restLine1 = line1Words.slice(1).join(" ");
  const line2Text = line2Words.join(" ");

  return (
    <>
      <span>{firstWord}</span>{" "}
      {restLine1 && <span className="brand-gradient-text">{restLine1}</span>}
      <br />
      <span className="brand-gradient-text">{line2Text}</span>
    </>
  );
};

