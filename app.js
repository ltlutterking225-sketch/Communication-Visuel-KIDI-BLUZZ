(() => {
  "use strict";

  const QUERY = encodeURIComponent("Kidi Bluzz Soldat Oublié");

  const PLATFORMS = Object.freeze([
    { name: "Spotify", color: "#1DB954", url: `https://open.spotify.com/search/${QUERY}`, label: "Écouter" },
    { name: "Apple Music", color: "#FA243C", url: `https://music.apple.com/search?term=${QUERY}`, label: "Écouter" },
    { name: "Boomplay", color: "#00D5C8", url: `https://www.boomplay.com/search/default/${QUERY}`, label: "Écouter" },
    { name: "Audiomack", color: "#FFA200", url: `https://audiomack.com/search?q=${QUERY}`, label: "Écouter" },
    { name: "Deezer", color: "#A238FF", url: `https://www.deezer.com/search/${QUERY}`, label: "Écouter" },
    { name: "YouTube Music", color: "#FF0000", url: `https://music.youtube.com/search?q=${QUERY}`, label: "Écouter" },
    { name: "Tidal", color: "#FFFFFF", url: `https://tidal.com/search?q=${QUERY}`, label: "Écouter" },
    { name: "Amazon Music", color: "#00A8E1", url: `https://music.amazon.com/search/${QUERY}`, label: "Écouter" },
    { name: "Instagram", color: "#E1306C", url: "https://www.instagram.com/explore/search/keyword/?q=Kidi%20Bluzz", label: "Visiter" },
    { name: "TikTok", color: "#FE2C55", url: "https://www.tiktok.com/search?q=Kidi%20Bluzz%20Soldat%20Oubli%C3%A9", label: "Visiter" }
  ]);

  const TRACKS = Object.freeze([
    { num: 1, title: "On est connecté" },
    { num: 2, title: "Gbakiss Z 40" },
    { num: 3, title: "Deboukéhi" },
    { num: 4, title: "Ça chauffe pas" },
    { num: 5, title: "Marasse de noussi", feat: "BADX 55" },
    { num: 6, title: "Remontada 1" },
    { num: 7, title: "Dagbachi" },
    { num: 8, title: "C'est brutal", feat: "GAZA SMOKE" },
    { num: 9, title: "INTERLUDE" },
    { num: 10, title: "Réseau", feat: "DIAMELO" },
    { num: 11, title: "Auto goal" },
    { num: 12, title: "Avant la fin" }
  ]);

  function isSafeHttpsUrl(rawUrl) {
    try {
      return new URL(rawUrl).protocol === "https:";
    } catch {
      return false;
    }
  }

  function isSafeHexColor(color) {
    return /^#[0-9A-Fa-f]{6}$/.test(color);
  }

  function renderPlatforms(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const fragment = document.createDocumentFragment();
    for (const item of items) {
      if (!isSafeHttpsUrl(item.url)) continue;

      const link = document.createElement("a");
      link.className = "platform-btn";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const left = document.createElement("span");
      left.className = "platform-left";

      const badge = document.createElement("span");
      badge.className = "platform-badge";
      badge.style.backgroundColor = isSafeHexColor(item.color) ? item.color : "#D4B24C";

      const name = document.createElement("span");
      name.className = "platform-name";
      name.textContent = item.name;

      const urlText = document.createElement("small");
      urlText.className = "platform-url";
      urlText.textContent = item.url.replace(/^https?:\/\//, "");

      left.append(badge, name, urlText);

      const cta = document.createElement("span");
      cta.className = "play-cta";
      cta.textContent = item.label || (item.exact ? "Écouter" : "Rechercher");

      link.append(left, cta);
      fragment.appendChild(link);
    }
    container.replaceChildren(fragment);
  }

  function renderTracklist(containerId, tracks) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const fragment = document.createDocumentFragment();
    for (const track of tracks) {
      const li = document.createElement("li");
      li.className = "track-item";

      const num = document.createElement("span");
      num.className = "track-num";
      num.textContent = `${String(track.num).padStart(2, "0")}.`;

      const titleWrap = document.createElement("span");
      titleWrap.className = "track-title";
      titleWrap.textContent = track.title;

      if (track.feat) {
        const feat = document.createElement("span");
        feat.className = "track-feat";
        feat.textContent = `Feat ${track.feat}`;
        titleWrap.append(" ", feat);
      }

      li.append(num, titleWrap);
      fragment.appendChild(li);
    }
    container.replaceChildren(fragment);
  }

  function setupCopyButton(buttonId) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    let resetTimer = null;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        button.textContent = "Lien copié !";
      } catch {
        button.textContent = "Copie impossible";
      }
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        button.textContent = "Copier le lien";
      }, 2000);
    });
  }

  renderPlatforms("platforms-list", PLATFORMS);
  renderTracklist("tracklist", TRACKS);
  setupCopyButton("copy-link");
})();