const rootDomain = "jacksondallaporta.com";
const consentCookie = "analytics_consent";
const consentMaxAge = 60 * 60 * 24 * 182;

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    [disable: `ga-disable-${string}`]: boolean | undefined;
  }
}

function domainAttribute(): string {
  const host = location.hostname;
  return host === rootDomain || host.endsWith(`.${rootDomain}`) ? `; domain=${rootDomain}` : "";
}

function readChoice(): Choice | undefined {
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${consentCookie}=`))
    ?.slice(consentCookie.length + 1);
  return value === "granted" || value === "denied" ? value : undefined;
}

function saveChoice(choice: Choice) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${consentCookie}=${choice}; max-age=${consentMaxAge}; path=/; samesite=lax${secure}${domainAttribute()}`;
}

function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

let loaded = false;

function startAnalytics(measurementId: string) {
  window[`ga-disable-${measurementId}`] = false;
  if (loaded) return;
  loaded = true;

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.append(script);
}

function stopAnalytics(measurementId: string) {
  window[`ga-disable-${measurementId}`] = true;
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=", 1)[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; max-age=0; path=/${domainAttribute()}`;
    }
  }
}

function init() {
  const banner = document.getElementById("consent");
  const measurementId = banner?.dataset.measurementId;
  if (!banner || !measurementId) return;

  let returnFocus: HTMLElement | undefined;

  banner.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("[data-consent]");
    const choice = button?.dataset.consent;
    if (choice !== "granted" && choice !== "denied") return;

    saveChoice(choice);
    if (choice === "granted") startAnalytics(measurementId);
    else stopAnalytics(measurementId);

    banner.hidden = true;
    returnFocus?.focus();
    returnFocus = undefined;
  });

  document.querySelectorAll<HTMLButtonElement>("[data-consent-open]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      banner.hidden = false;
      returnFocus = button;
      banner.querySelector("button")?.focus();
    });
  });

  const choice = readChoice();
  if (choice === "granted") startAnalytics(measurementId);
  else if (!choice) banner.hidden = false;
}

init();
