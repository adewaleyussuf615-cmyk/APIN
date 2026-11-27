"use client";

import { useSyncExternalStore } from "react";

const COOKIE_NAME = "apin-cookie-consent";

function subscribe(callback: () => void) {
  window.addEventListener("apin-cookie-change", callback);
  return () => window.removeEventListener("apin-cookie-change", callback);
}

function getSnapshot() {
  return !document.cookie.split("; ").some((item) => item.startsWith(`${COOKIE_NAME}=`));
}

function getServerSnapshot() {
  return false;
}

export function CookieBanner() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function choose(value: "accepted" | "rejected") {
    document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event("apin-cookie-change"));
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Cookie preferences">
      <p>
        We use essential cookies and, with your consent, analytics to improve this website.
      </p>
      <div className="cookie-actions">
        <button type="button" className="button button-secondary" onClick={() => choose("rejected")}>Reject</button>
        <button type="button" className="button button-primary" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </aside>
  );
}
