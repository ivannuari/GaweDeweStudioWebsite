/**
 * ============================================================================
 * GAWE DEWE STUDIO — ANDROID PRIVACY POLICY ENGINE & GENERATOR
 * ============================================================================
 * Mendukung:
 * 1. Halaman Publik Siap Google Play Console (`privacy-policy.html?game=...`)
 * 2. Halaman Generator Interaktif (`buat-privacy-policy.html`)
 */

const THIRD_PARTY_SDKS = {
  gplay: {
    name: "Google Play Services",
    url: "https://www.google.com/policies/privacy/"
  },
  admob: {
    name: "Google AdMob",
    url: "https://support.google.com/admob/answer/6128543?hl=en"
  },
  unity_ads: {
    name: "Unity Ads",
    url: "https://unity.com/legal/privacy-policy"
  },
  unity_analytics: {
    name: "Unity Analytics",
    url: "https://unity.com/legal/privacy-policy"
  },
  firebase: {
    name: "Google Analytics for Firebase & Firebase Crashlytics",
    url: "https://firebase.google.com/support/privacy"
  },
  play_games: {
    name: "Google Play Games Services",
    url: "https://www.google.com/policies/privacy/"
  }
};

function escapePolicyHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getDefaultPolicyOptions() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    game: "", // kosong berarti berlaku umum untuk seluruh game Android Gawe Dewe Studio
    pkg: "",
    dev: "Gawe Dewe Studio (Irvan Nuari Nugroho)",
    email: "irvannuarinugroho@gmail.com",
    date: today,
    lang: "both", // "en" | "id" | "both"
    audience: "everyone", // "everyone" | "general"
    sdks: ["gplay"],
    camera: false,
    iap: false,
    offlineOnly: false
  };
}

function parseOptionsFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const defaults = getDefaultPolicyOptions();

  if ([...params.keys()].length === 0) {
    // Default general policy covers camera note safely for AR apps & standard Play Services
    return {
      ...defaults,
      date: "2026-12-01",
      camera: true,
      sdks: ["gplay", "unity_ads", "admob"]
    };
  }

  const sdksParam = params.get("sdks");
  const sdks =
    sdksParam === "none"
      ? []
      : sdksParam
      ? sdksParam.split(",").filter((k) => THIRD_PARTY_SDKS[k])
      : defaults.sdks;

  return {
    game: (params.get("game") || "").trim(),
    pkg: (params.get("pkg") || "").trim(),
    dev: (params.get("dev") || defaults.dev).trim(),
    email: (params.get("email") || defaults.email).trim(),
    date: (params.get("date") || defaults.date).trim(),
    lang: ["en", "id", "both"].includes(params.get("lang"))
      ? params.get("lang")
      : "en",
    audience: params.get("audience") === "general" ? "general" : "everyone",
    sdks,
    camera: params.get("cam") === "1",
    iap: params.get("iap") === "1",
    offlineOnly: params.get("offline") === "1"
  };
}

function buildEnglishSection(opt) {
  const appSubject = opt.game
    ? `the Android game <strong>${escapePolicyHtml(opt.game)}</strong>${
        opt.pkg ? ` (Package ID: <code>${escapePolicyHtml(opt.pkg)}</code>)` : ""
      }`
    : `all Android games and mobile applications published by <strong>${escapePolicyHtml(opt.dev)}</strong>`;

  const appShort = opt.game
    ? `<strong>${escapePolicyHtml(opt.game)}</strong>`
    : "our Android games";

  const sdkLinks = opt.sdks
    .filter((k) => THIRD_PARTY_SDKS[k])
    .map(
      (k) =>
        `<li><a href="${THIRD_PARTY_SDKS[k].url}" target="_blank" rel="noopener noreferrer">${escapePolicyHtml(
          THIRD_PARTY_SDKS[k].name
        )}</a></li>`
    )
    .join("");

  const hasAds = opt.sdks.includes("admob") || opt.sdks.includes("unity_ads");

  let html = `
    <h2>1. Introduction</h2>
    <p>
      <strong>${escapePolicyHtml(opt.dev)}</strong> built ${appSubject} as a commercial/free-to-play mobile game experience. This Service is provided by <strong>${escapePolicyHtml(opt.dev)}</strong> and is intended for use as is.
    </p>
    <p>
      This Privacy Policy page informs users regarding our policies on the collection, use, and disclosure of information if anyone decides to install and play ${appShort} on Android devices.
    </p>

    <h2>2. Information Collection and Use</h2>
  `;

  if (opt.offlineOnly && opt.sdks.length === 0) {
    html += `
      <p>
        ${appShort} operates primarily offline and <strong>does not collect, store, or transmit any personally identifiable information (PII)</strong> such as your name, home address, phone number, or precise geolocation to external servers. Game progress and high scores are saved locally on your device.
      </p>
    `;
  } else {
    html += `
      <p>
        We do not require you to register an account or directly submit personal identity data (such as full name, physical address, or phone number) simply to play ${appShort}. Game progress and settings are stored locally on your device unless cloud features are explicitly enabled.
      </p>
      <p>
        However, the application is built with the Unity Engine and may integrate trusted third-party services that collect certain diagnostic, device, or advertising identifiers (such as Android Advertising ID, device model, OS version, crash logs, and approximate IP country) strictly to maintain app stability, analytics, or serve relevant advertisements.
      </p>
    `;
  }

  if (sdkLinks) {
    html += `
      <h2>3. Third-Party Service Providers</h2>
      <p>
        ${appShort} utilizes third-party services that may collect information used to identify your device or improve service performance. Below are links to the privacy policies of the third-party service providers used by the app:
      </p>
      <ul>${sdkLinks}</ul>
    `;
  }

  if (hasAds) {
    html += `
      <h2>${sdkLinks ? "4" : "3"}. Advertising</h2>
      <p>
        Our free-to-play games may display advertisements provided by third-party ad networks (such as Google AdMob or Unity Ads). These partners may use cookies or the Android Advertising ID to show contextual or personalized ads in accordance with Google Play policies. You may reset or opt out of personalized advertising at any time in your Android device Settings (<em>Settings &rarr; Google &rarr; Ads</em>).
      </p>
    `;
  }

  if (opt.camera) {
    html += `
      <h2>Camera Permission &amp; Augmented Reality (AR)</h2>
      <p>
        If this application includes Augmented Reality (AR) features, it requests access to your device's camera (<code>android.permission.CAMERA</code>) <strong>solely to render real-time AR visuals and detect markers/surfaces on your screen</strong>. We <strong>do not</strong> record, capture, store, or upload photos, videos, or camera feeds from your device to any server.
      </p>
    `;
  }

  if (opt.iap) {
    html += `
      <h2>In-App Purchases</h2>
      <p>
        All financial transactions for optional In-App Purchases are processed securely and directly by <strong>Google Play Billing</strong>. ${escapePolicyHtml(opt.dev)} never receives, processes, or stores your credit card, bank, or e-wallet credentials.
      </p>
    `;
  }

  html += `
    <h2>Log Data &amp; Local Storage</h2>
    <p>
      Whenever an error occurs in the game, diagnostic Log Data (such as device model name, Android OS version, app configuration, and time of error) may be generated through Google Play Console or engine crash reporters to help us fix bugs. Local save files can be cleared anytime by uninstalling the game or clearing App Storage in Android Settings.
    </p>

    <h2>Children's Privacy</h2>
    <p>
      ${
        opt.audience === "everyone"
          ? `Our games are designed to be safe for general audiences, including learners and families. We do not knowingly collect personally identifiable information from children under the age of 13. Where advertisements are shown to younger audiences, ad networks are configured to serve non-personalized, family-safe content in compliance with the Google Play Families Policy.`
          : `These Services do not knowingly collect personally identifiable information from children under 13 years of age. If you are a parent or guardian and become aware that your child has provided us with personal information via email or support channels, please contact us so that we can delete such information immediately.`
      }
    </p>

    <h2>Data Retention &amp; Deletion Requests</h2>
    <p>
      Since gameplay progress is stored locally on your device, uninstalling the application removes local game data immediately. If you have contacted us via email or wish to request deletion of any associated support/account data, please send a request to <a href="mailto:${escapePolicyHtml(opt.email)}">${escapePolicyHtml(opt.email)}</a> and we will process it promptly.
    </p>

    <h2>Changes to This Privacy Policy</h2>
    <p>
      We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. Changes are effective immediately once posted on this page.
    </p>

    <h2>Contact Us</h2>
    <p>
      If you have any questions or suggestions about this Privacy Policy, please contact the developer:<br />
      <strong>Developer / Studio:</strong> ${escapePolicyHtml(opt.dev)}<br />
      <strong>Email:</strong> <a href="mailto:${escapePolicyHtml(opt.email)}">${escapePolicyHtml(opt.email)}</a>
    </p>
  `;

  return html;
}

function buildIndonesianSection(opt) {
  const appSubject = opt.game
    ? `game Android <strong>${escapePolicyHtml(opt.game)}</strong>${
        opt.pkg ? ` (Package ID: <code>${escapePolicyHtml(opt.pkg)}</code>)` : ""
      }`
    : `seluruh game Android dan aplikasi interaktif yang diterbitkan oleh <strong>${escapePolicyHtml(opt.dev)}</strong>`;

  const appShort = opt.game
    ? `<strong>${escapePolicyHtml(opt.game)}</strong>`
    : "game Android kami";

  const sdkLinks = opt.sdks
    .filter((k) => THIRD_PARTY_SDKS[k])
    .map(
      (k) =>
        `<li><a href="${THIRD_PARTY_SDKS[k].url}" target="_blank" rel="noopener noreferrer">${escapePolicyHtml(
          THIRD_PARTY_SDKS[k].name
        )}</a></li>`
    )
    .join("");

  const hasAds = opt.sdks.includes("admob") || opt.sdks.includes("unity_ads");

  let html = `
    <h2>1. Pendahuluan</h2>
    <p>
      <strong>${escapePolicyHtml(opt.dev)}</strong> mengembangkan ${appSubject}. Halaman Kebijakan Privasi ini menjelaskan bagaimana informasi dikumpulkan, digunakan, dan dilindungi ketika Anda mengunduh serta memainkan ${appShort} pada perangkat Android.
    </p>

    <h2>2. Pengumpulan dan Penggunaan Informasi</h2>
  `;

  if (opt.offlineOnly && opt.sdks.length === 0) {
    html += `
      <p>
        ${appShort} berjalan secara luring (offline) dan <strong>tidak mengumpulkan, menyimpan, ataupun mengirimkan data pribadi pengguna</strong> (seperti nama, alamat, nomor telepon, atau lokasi presisi) ke server eksternal mana pun. Progres permainan dan skor disimpan secara lokal di perangkat Anda.
      </p>
    `;
  } else {
    html += `
      <p>
        Kami tidak mewajibkan pemain membuat akun atau menyerahkan data identitas pribadi secara langsung untuk memainkan ${appShort}. Progres permainan dan pengaturan disimpan secara lokal di perangkat Anda.
      </p>
      <p>
        Namun, game ini dikembangkan menggunakan Unity Engine dan dapat menggunakan layanan pihak ketiga tepercaya yang mengumpulkan data diagnostik perangkat atau pengenal iklan (seperti Android Advertising ID, tipe perangkat, versi sistem operasi, dan laporan crash) semata-mata untuk menjaga kestabilan aplikasi, analitik performa, atau penayangan iklan yang sesuai kebijakan Google Play.
      </p>
    `;
  }

  if (sdkLinks) {
    html += `
      <h2>3. Layanan Pihak Ketiga (SDK)</h2>
      <p>
        Aplikasi ini menggunakan layanan pihak ketiga yang memiliki Kebijakan Privasi masing-masing terkait pengelolaan data teknis perangkat:
      </p>
      <ul>${sdkLinks}</ul>
    `;
  }

  if (hasAds) {
    html += `
      <h2>Penayangan Iklan</h2>
      <p>
        Game gratis kami dapat menampilkan iklan dari mitra jaringan periklanan resmi (seperti Google AdMob atau Unity Ads). Anda dapat mengatur ulang atau menonaktifkan personalisasi iklan kapan saja melalui menu pengaturan perangkat Android Anda (<em>Pengaturan &rarr; Google &rarr; Iklan</em>).
      </p>
    `;
  }

  if (opt.camera) {
    html += `
      <h2>Izin Kamera &amp; Fitur Augmented Reality (AR)</h2>
      <p>
        Apabila game atau media pembelajaran ini memiliki fitur Augmented Reality (AR), izin akses kamera perangkat (<code>android.permission.CAMERA</code>) digunakan <strong>semata-mata untuk menampilkan objek 3D AR secara langsung di layar Anda</strong>. Aplikasi kami <strong>tidak pernah</strong> merekam, menyimpan, maupun mengunggah foto atau video dari kamera Anda ke server mana pun.
      </p>
    `;
  }

  if (opt.iap) {
    html += `
      <h2>Pembelian Dalam Aplikasi (In-App Purchases)</h2>
      <p>
        Seluruh transaksi pembelian dalam aplikasi diproses secara aman oleh sistem resmi <strong>Google Play Billing</strong>. Kami tidak pernah menerima ataupun menyimpan informasi kartu pembayaran atau dompet digital Anda.
      </p>
    `;
  }

  html += `
    <h2>Privasi Anak-Anak &amp; Keluarga</h2>
    <p>
      Kami berkomitmen menjaga keamanan privasi seluruh pemain, termasuk pelajar dan anak-anak. Kami tidak secara sengaja mengumpulkan informasi pribadi dari anak di bawah usia 13 tahun. Apabila orang tua/wali menemukan adanya pengiriman informasi pribadi melalui kanal dukungan kami, silakan hubungi kami agar data tersebut segera dihapus.
    </p>

    <h2>Penyimpanan &amp; Penghapusan Data</h2>
    <p>
      Data progres lokal pada perangkat dapat dihapus kapan saja dengan menghapus instalasi (<em>uninstall</em>) game atau menghapus penyimpanan aplikasi di pengaturan Android. Untuk permintaan penghapusan data korespondensi/dukungan, silakan kirimkan email ke <a href="mailto:${escapePolicyHtml(opt.email)}">${escapePolicyHtml(opt.email)}</a>.
    </p>

    <h2>Hubungi Pengembang</h2>
    <p>
      Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami:<br />
      <strong>Studio / Pengembang:</strong> ${escapePolicyHtml(opt.dev)}<br />
      <strong>Email Resmi:</strong> <a href="mailto:${escapePolicyHtml(opt.email)}">${escapePolicyHtml(opt.email)}</a>
    </p>
  `;

  return html;
}

function renderPolicyDocument(opt, elements) {
  const { titleEl, metaEl, contentEl } = elements;
  const gameTitle = opt.game ? opt.game : "All Android Games & Apps";

  if (titleEl) {
    if (opt.lang === "id") {
      titleEl.innerHTML = opt.game
        ? `Kebijakan Privasi — <span class="text-gradient">${escapePolicyHtml(opt.game)}</span>`
        : `Kebijakan Privasi Game Android — <span class="text-gradient">Gawe Dewe Studio</span>`;
    } else {
      titleEl.innerHTML = opt.game
        ? `Privacy Policy — <span class="text-gradient">${escapePolicyHtml(opt.game)}</span>`
        : `Android Games Privacy Policy — <span class="text-gradient">Gawe Dewe Studio</span>`;
    }
  }

  if (metaEl) {
    metaEl.innerHTML = `
      <span><strong>App / Scope:</strong> ${escapePolicyHtml(gameTitle)}</span>
      ${opt.pkg ? `<span><strong>Package:</strong> <code>${escapePolicyHtml(opt.pkg)}</code></span>` : ""}
      <span><strong>Developer:</strong> ${escapePolicyHtml(opt.dev)}</span>
      <span><strong>Effective Date:</strong> ${escapePolicyHtml(opt.date)}</span>
    `;
  }

  if (contentEl) {
    if (opt.lang === "en") {
      contentEl.innerHTML = buildEnglishSection(opt);
    } else if (opt.lang === "id") {
      contentEl.innerHTML = buildIndonesianSection(opt);
    } else {
      contentEl.innerHTML = `
        ${buildEnglishSection(opt)}
        <hr class="policy-divider" />
        <div class="policy-header-badge">VERSI BAHASA INDONESIA</div>
        ${buildIndonesianSection(opt)}
      `;
    }
  }
}

function buildShareablePolicyUrl(opt) {
  const base = new URL("privacy-policy.html", window.location.href);
  base.search = "";
  if (opt.game) base.searchParams.set("game", opt.game);
  if (opt.pkg) base.searchParams.set("pkg", opt.pkg);
  if (opt.dev && opt.dev !== "Gawe Dewe Studio (Irvan Nuari Nugroho)") {
    base.searchParams.set("dev", opt.dev);
  }
  if (opt.email && opt.email !== "irvannuarinugroho@gmail.com") {
    base.searchParams.set("email", opt.email);
  }
  if (opt.date) base.searchParams.set("date", opt.date);
  base.searchParams.set("lang", opt.lang);
  if (opt.audience === "general") base.searchParams.set("audience", "general");
  base.searchParams.set("sdks", opt.sdks.length > 0 ? opt.sdks.join(",") : "none");
  if (opt.camera) base.searchParams.set("cam", "1");
  if (opt.iap) base.searchParams.set("iap", "1");
  if (opt.offlineOnly) base.searchParams.set("offline", "1");
  return base.toString();
}

function buildStandaloneHtmlFile(opt) {
  const tempTitle = opt.game
    ? `Privacy Policy - ${escapePolicyHtml(opt.game)}`
    : `Privacy Policy - ${escapePolicyHtml(opt.dev)}`;

  const bodyContent =
    opt.lang === "en"
      ? buildEnglishSection(opt)
      : opt.lang === "id"
      ? buildIndonesianSection(opt)
      : `${buildEnglishSection(opt)}<hr style="margin:32px 0;border:none;border-top:1px solid #273043;" />${buildIndonesianSection(opt)}`;

  return `<!DOCTYPE html>
<html lang="${opt.lang === "id" ? "id" : "en"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${tempTitle}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #090b10; color: #f8fafc; line-height: 1.7; margin: 0; padding: 40px 16px; }
    .container { max-width: 820px; margin: 0 auto; background: #121622; border: 1px solid rgba(250, 204, 21, 0.35); border-radius: 18px; padding: 36px 40px; }
    h1 { font-size: 1.9rem; margin: 0 0 8px; color: #ffffff; }
    .meta { font-size: 0.88rem; color: #94a3b8; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 18px; margin-bottom: 24px; }
    h2 { font-size: 1.25rem; color: #facc15; margin: 26px 0 10px; }
    p, li { color: #cbd5e1; font-size: 0.96rem; }
    a { color: #facc15; }
    code { background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 4px; }
  </style>
</head>
<body>
  <main class="container">
    <h1>${tempTitle}</h1>
    <div class="meta">
      <strong>Developer:</strong> ${escapePolicyHtml(opt.dev)} &bull;
      <strong>Effective Date:</strong> ${escapePolicyHtml(opt.date)}
      ${opt.pkg ? ` &bull; <strong>Package:</strong> <code>${escapePolicyHtml(opt.pkg)}</code>` : ""}
    </div>
    ${bodyContent}
  </main>
</body>
</html>`;
}

/* Initialize Public Viewer Page (`privacy-policy.html`) */
function initPublicPrivacyPage() {
  const titleEl = document.getElementById("policy-doc-title");
  const metaEl = document.getElementById("policy-doc-meta");
  const contentEl = document.getElementById("policy-doc-content");
  if (!titleEl || !contentEl) return;

  const opt = parseOptionsFromQuery();
  if (opt.game) {
    document.title = `Privacy Policy — ${opt.game} | Gawe Dewe Studio`;
  }

  const updateView = () => {
    renderPolicyDocument(opt, { titleEl, metaEl, contentEl });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === opt.lang);
    });
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      opt.lang = btn.dataset.lang;
      updateView();
    });
  });

  updateView();
}

/* Initialize Generator Page (`buat-privacy-policy.html`) */
function initPrivacyGeneratorPage() {
  const form = document.getElementById("privacy-gen-form");
  if (!form) return;

  const dateInput = document.getElementById("gen-date");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  const titleEl = document.getElementById("preview-doc-title");
  const metaEl = document.getElementById("preview-doc-meta");
  const contentEl = document.getElementById("preview-doc-content");
  const urlOutput = document.getElementById("generated-playstore-url");
  const openUrlBtn = document.getElementById("open-generated-url");
  const toastEl = document.getElementById("copy-toast");

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  const readFormOptions = () => {
    const sdks = Array.from(form.querySelectorAll('input[name="sdk"]:checked')).map(
      (el) => el.value
    );
    const offlineOnly = document.getElementById("gen-offline").checked;

    return {
      game: document.getElementById("gen-game").value.trim(),
      pkg: document.getElementById("gen-pkg").value.trim(),
      dev: document.getElementById("gen-dev").value.trim() || "Gawe Dewe Studio (Irvan Nuari Nugroho)",
      email: document.getElementById("gen-email").value.trim() || "irvannuarinugroho@gmail.com",
      date: document.getElementById("gen-date").value || new Date().toISOString().slice(0, 10),
      lang: document.getElementById("gen-lang").value,
      audience: document.getElementById("gen-audience").value,
      sdks: offlineOnly ? [] : sdks,
      camera: document.getElementById("gen-camera").checked,
      iap: document.getElementById("gen-iap").checked,
      offlineOnly
    };
  };

  const refresh = () => {
    const opt = readFormOptions();
    // Toggle SDK checkboxes disabled state if offlineOnly is checked
    form.querySelectorAll('input[name="sdk"]').forEach((cb) => {
      cb.disabled = opt.offlineOnly;
    });

    renderPolicyDocument(opt, { titleEl, metaEl, contentEl });
    const shareUrl = buildShareablePolicyUrl(opt);
    if (urlOutput) urlOutput.value = shareUrl;
    if (openUrlBtn) openUrlBtn.href = shareUrl;
  };

  form.addEventListener("input", refresh);
  form.addEventListener("change", refresh);

  // Copy URL button
  document.getElementById("copy-url-btn")?.addEventListener("click", async () => {
    if (!urlOutput) return;
    try {
      await navigator.clipboard.writeText(urlOutput.value);
      showToast("✓ Link URL berhasil disalin!");
    } catch {
      urlOutput.select();
      document.execCommand("copy");
      showToast("✓ Link URL disalin!");
    }
  });

  // Download standalone HTML button
  document.getElementById("download-html-btn")?.addEventListener("click", () => {
    const opt = readFormOptions();
    const htmlContent = buildStandaloneHtmlFile(opt);
    const slug = (opt.game || "game-android")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `privacy-${slug}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    showToast(`✓ File privacy-${slug}.html diunduh!`);
  });

  // Copy Plain Text / HTML content button
  document.getElementById("copy-text-btn")?.addEventListener("click", async () => {
    if (!contentEl) return;
    const headerText = `${titleEl?.innerText || "Privacy Policy"}\n${metaEl?.innerText || ""}\n\n`;
    try {
      await navigator.clipboard.writeText(headerText + contentEl.innerText);
      showToast("✓ Teks kebijakan privasi disalin!");
    } catch {
      showToast("Gagal menyalin otomatis.");
    }
  });

  refresh();
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  initPublicPrivacyPage();
  initPrivacyGeneratorPage();
});
