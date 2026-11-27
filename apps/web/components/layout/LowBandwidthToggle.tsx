"use client";

import { useSyncExternalStore } from "react";

const COOKIE_NAME = "apin-lite";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("apin-lite-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("apin-lite-change", callback);
  };
}

function getSnapshot() {
  return new URLSearchParams(window.location.search).get("lite") === "1"
    || document.cookie.split("; ").some((item) => item === `${COOKIE_NAME}=1`);
}

function getServerSnapshot() {
  return false;
}

export function LowBandwidthToggle() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const nextEnabled = !enabled;
    document.documentElement.dataset.lite = String(nextEnabled);
    document.cookie = `${COOKIE_NAME}=${nextEnabled ? "1" : "0"}; path=/; max-age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event("apin-lite-change"));
  }

  return (
    <button type="button" aria-pressed={enabled} onClick={toggle} className="utility-button">
      Low bandwidth: {enabled ? "On" : "Off"}
    </button>
  );
}
