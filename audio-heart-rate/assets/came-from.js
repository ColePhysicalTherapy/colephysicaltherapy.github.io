// Profile links on social media open these pages with ?utm_source=<platform>&utm_campaign=<post>.
// Google Play counts a visitor by the same two values in its own link, so they are handed on to the
// app's Play buttons and to the other Audio HR pages. Nothing is stored and nothing is sent.
(() => {
  const came = new URLSearchParams(location.search);
  const source = came.get("utm_source") ?? "";
  const campaign = came.get("utm_campaign") ?? "profile";
  const plain = /^[a-z0-9-]{1,40}$/;
  if (!plain.test(source) || !plain.test(campaign)) return;
  for (const link of document.querySelectorAll("a[href]")) {
    const url = new URL(link.href);
    const play =
      url.hostname === "play.google.com" &&
      url.searchParams.get("id") === "com.colephysicaltherapy.audiohr";
    const ours =
      url.origin === location.origin &&
      url.pathname.startsWith("/audio-heart-rate/") &&
      url.pathname.endsWith("/");
    if (!play && !ours) continue;
    url.searchParams.set("utm_source", source);
    url.searchParams.set("utm_campaign", campaign);
    if (play) {
      url.searchParams.set(
        "referrer",
        `utm_source=${source}&utm_medium=social&utm_campaign=${campaign}`,
      );
    }
    link.href = url.href;
  }
})();
