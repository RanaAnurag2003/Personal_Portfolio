// Small helpers around sileo toasts so every part of the site shows them the same way.
import { createElement as h } from "react";
import { sileo } from "sileo";

const EMAIL = "abhishekkr7613@gmail.com";

export const toastSent = () =>
  sileo.success({ title: "Message sent!", description: "Thanks for reaching out. I'll reply within 24 hours." });

export const toastSendFailed = () =>
  sileo.error({ title: "Couldn't send", description: `Please email me directly at ${EMAIL}.` });

export const toastResume = () =>
  sileo.info({ title: "Downloading resume", description: "Abhishek_Kumar_Resume.pdf" });

/** Copies my email to the clipboard and confirms with a toast (the mailto link still opens). */
export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    sileo.success({ title: "Email copied", description: EMAIL });
  } catch {
    /* clipboard blocked: the mailto link still works */
  }
};

const PHONE = "+91 76542 96613";

/**
 * Phone number click. On phones the tel: link opens the dialer as normal.
 * On computers (no dialer) it shows a toast with a "Copy number" button instead of
 * Chrome's "Open Phone?" system prompt.
 */
export const phoneClick = (e) => {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch) return; // let the dialer open
  e.preventDefault();
  // sileo has one built-in button (Copy number); "Open phone" sits in the description as a link.
  // On a computer, opening tel: shows the browser's own "Open Phone?" prompt (macOS hands the call
  // to an iPhone / FaceTime) - only when the visitor chooses it.
  const id = sileo.action({
    title: "Call me",
    description: h(
      "span",
      { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%" } },
      h("span", null, PHONE),
      h(
        "a",
        {
          href: `tel:${PHONE.replace(/\s/g, "")}`,
          onClick: () => sileo.dismiss(id),
          style: { fontWeight: 600, color: "#2563eb", textDecoration: "none", whiteSpace: "nowrap" },
        },
        "Open phone ↗"
      )
    ),
    duration: 8000,
    button: {
      title: "Copy number",
      onClick: async () => {
        sileo.dismiss(id);
        try {
          await navigator.clipboard.writeText(PHONE.replace(/\s/g, ""));
          sileo.success({ title: "Number copied", description: PHONE });
        } catch {
          sileo.info({ title: "My number", description: PHONE });
        }
      },
    },
  });
};
