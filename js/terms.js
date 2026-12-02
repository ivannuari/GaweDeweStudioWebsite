/**
 * ============================================================================
 * GAWE DEWE STUDIO — ANDROID TERMS OF SERVICE (EULA) ENGINE & GENERATOR
 * ============================================================================
 * Dirancang khusus untuk memenuhi syarat "Status pedagang dan Persyaratan
 * Layanan tingkat aplikasi" (App-level Trader Status & Terms of Service)
 * di Google Play Console:
 * - Halaman web standar yang tidak dapat diedit (bukan PDF/unduhan)
 * - Publik, tanpa login, tanpa batasan geografis, mendukung HTTPS (GitHub Pages)
 * - Berlaku khusus untuk aplikasi/game Android yang ditentukan via parameter URL
 */

function escapeTosHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getDefaultTosOptions() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    game: "",
    pkg: "",
    dev: "Gawe Dewe Studio (Irvan Nuari Nugroho)",
    email: "irvannuarinugroho@gmail.com",
    phone: "+62 811-1122-590",
    country: "Indonesia",
    date: today,
    lang: "both", // "en" | "id" | "both"
    trader: true, // Status pedagang di Google Play
    ads: true,
    iap: false,
    online: false // Fitur online / leaderboard / multiplayer
  };
}

function parseTosFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const defaults = getDefaultTosOptions();

  if ([...params.keys()].length === 0) {
    return {
      ...defaults,
      date: "2026-12-02"
    };
  }

  return {
    game: (params.get("game") || "").trim(),
    pkg: (params.get("pkg") || "").trim(),
    dev: (params.get("dev") || defaults.dev).trim(),
    email: (params.get("email") || defaults.email).trim(),
    phone: (params.get("phone") || defaults.phone).trim(),
    country: (params.get("country") || defaults.country).trim(),
    date: (params.get("date") || defaults.date).trim(),
    lang: ["en", "id", "both"].includes(params.get("lang"))
      ? params.get("lang")
      : "en",
    trader: params.get("trader") !== "0",
    ads: params.get("ads") === "1",
    iap: params.get("iap") === "1",
    online: params.get("online") === "1"
  };
}

function buildMatchingPrivacyLink(opt) {
  const url = new URL("privacy-policy.html", window.location.href);
  url.search = "";
  if (opt.game) url.searchParams.set("game", opt.game);
  if (opt.pkg) url.searchParams.set("pkg", opt.pkg);
  return url.toString();
}

function buildEnglishTos(opt) {
  const appSubject = opt.game
    ? `the Android mobile game/application <strong>${escapeTosHtml(opt.game)}</strong>${
        opt.pkg ? ` (Application ID: <code>${escapeTosHtml(opt.pkg)}</code>)` : ""
      }`
    : `all Android games and mobile applications published by <strong>${escapeTosHtml(opt.dev)}</strong>`;

  const appShort = opt.game
    ? `<strong>${escapeTosHtml(opt.game)}</strong>`
    : "the Application";

  const privacyUrl = buildMatchingPrivacyLink(opt);

  let html = `
    <h2>1. Acceptance of Terms</h2>
    <p>
      These Terms of Service ("Terms") govern your download, installation, access, and use of ${appSubject}, developed and published on Google Play by <strong>${escapeTosHtml(opt.dev)}</strong> ("Developer", "we", "us", or "our"). By downloading, installing, or playing ${appShort}, you agree to be bound by these Terms. If you do not agree to these Terms, please do not install or use ${appShort}.
    </p>
  `;

  if (opt.trader) {
    html += `
      <h2>2. Developer &amp; Trader Status Information</h2>
      <p>
        For the purposes of Google Play Store transparency and applicable consumer protection laws (including for users in the European Economic Area and the United Kingdom), <strong>${escapeTosHtml(opt.dev)}</strong> acts as a <strong>Trader</strong> with respect to ${appShort}:
      </p>
      <ul>
        <li><strong>Developer / Studio Name:</strong> ${escapeTosHtml(opt.dev)}</li>
        <li><strong>Jurisdiction / Country:</strong> ${escapeTosHtml(opt.country)}</li>
        <li><strong>Support Email:</strong> <a href="mailto:${escapeTosHtml(opt.email)}">${escapeTosHtml(opt.email)}</a></li>
        ${opt.phone ? `<li><strong>Telephone / WhatsApp:</strong> ${escapeTosHtml(opt.phone)}</li>` : ""}
      </ul>
    `;
  }

  html += `
    <h2>${opt.trader ? "3" : "2"}. License Grant &amp; Permitted Use</h2>
    <p>
      Subject to your compliance with these Terms and Google Play's Terms of Service, we grant you a personal, limited, non-exclusive, non-transferable, revocable license to download, install, and use ${appShort} on compatible Android devices that you own or control, strictly for your personal entertainment or educational purposes.
    </p>

    <h2>${opt.trader ? "4" : "3"}. User Conduct &amp; Restrictions</h2>
    <p>When using ${appShort}, you agree that you will not:</p>
    <ul>
      <li>Decompile, reverse-engineer, disassemble, modify, or create derivative works based on the APK/AAB package, source code, or game assets;</li>
      <li>Use cheats, automation software (bots), hacks, mods, or unauthorized third-party tools designed to alter gameplay;</li>
      <li>Redistribute, sell, rent, lease, or commercially exploit ${appShort} without prior written permission from ${escapeTosHtml(opt.dev)};</li>
      <li>Remove, obscure, or alter any copyright, trademark, or proprietary notices embedded within ${appShort}.</li>
    </ul>
  `;

  if (opt.iap) {
    html += `
      <h2>Virtual Items, In-App Purchases &amp; Refunds</h2>
      <p>
        ${appShort} may offer optional paid apps, digital features, or virtual in-game items ("Virtual Items") processed exclusively via <strong>Google Play Billing</strong>. Virtual Items are licensed to you for in-game use only, carry no real-world monetary value, and cannot be redeemed for cash outside the game.
      </p>
      <p>
        All billing, payment processing, and refund requests are governed by <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play's Refund Policies</a> and mandatory statutory consumer rights applicable in your country of residence (including statutory right-of-withdrawal rules in the EEA/UK where applicable).
      </p>
    `;
  } else {
    html += `
      <h2>Payments &amp; Google Play Distribution</h2>
      <p>
        ${appShort} is distributed officially via Google Play Store. If the application is offered as a paid download, all payment processing and statutory refund rights are handled directly through Google Play Billing in accordance with <a href="https://play.google.com/intl/en_us/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a> and applicable consumer protection laws.
      </p>
    `;
  }

  if (opt.ads) {
    html += `
      <h2>Advertisements &amp; Third-Party Links</h2>
      <p>
        ${appShort} may display third-party advertisements (such as Google AdMob or Unity Ads) or links to external services. We are not responsible for the content, accuracy, or practices of third-party websites, products, or services promoted in external advertisements.
      </p>
    `;
  }

  if (opt.online) {
    html += `
      <h2>Online Features &amp; Fair Play</h2>
      <p>
        Where ${appShort} includes online leaderboards, cloud saves, or multiplayer interactions, you agree to interact respectfully and refrain from submitting offensive names, abusing network services, or disrupting other players' experience.
      </p>
    `;
  }

  html += `
    <h2>Intellectual Property Rights</h2>
    <p>
      All rights, title, and interest in and to ${appShort}—including but not limited to game mechanics, C# code, artwork, 3D models, animations, UI designs, audio, and the <strong>Gawe Dewe Studio</strong> brand—are and remain the exclusive property of ${escapeTosHtml(opt.dev)} or its respective licensors.
    </p>

    <h2>Privacy &amp; Data Protection</h2>
    <p>
      Your privacy matters to us. Information on how technical data and device permissions are handled when using ${appShort} is explained in our official <a href="${escapeTosHtml(privacyUrl)}">Privacy Policy</a>.
    </p>

    <h2>Updates, Availability &amp; Termination</h2>
    <p>
      We may release patches, updates, or modifications to improve ${appShort}, fix bugs, or comply with Google Play security requirements. You may terminate these Terms at any time by uninstalling ${appShort} from your device.
    </p>

    <h2>Disclaimer &amp; Consumer Rights</h2>
    <p>
      To the maximum extent permitted by applicable law, ${appShort} is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of uninterrupted or error-free operation. Nothing in these Terms excludes, restricts, or modifies any mandatory consumer rights, guarantees, or remedies granted to you under applicable consumer protection laws (including EEA/UK consumer laws where trader status applies).
    </p>

    <h2>Changes to These Terms</h2>
    <p>
      We may revise these Terms from time to time to reflect game updates or legal requirements. Updated Terms become effective upon publication on this standard web page with a revised Effective Date.
    </p>

    <h2>Governing Law &amp; Contact Us</h2>
    <p>
      These Terms are governed by the laws of ${escapeTosHtml(opt.country)}, without prejudice to mandatory consumer protection provisions in your country of residence. For support, complaints, or inquiries regarding ${appShort}, please contact:<br />
      <strong>Developer:</strong> ${escapeTosHtml(opt.dev)}<br />
      <strong>Email:</strong> <a href="mailto:${escapeTosHtml(opt.email)}">${escapeTosHtml(opt.email)}</a>
      ${opt.phone ? `<br /><strong>Phone / WhatsApp:</strong> ${escapeTosHtml(opt.phone)}` : ""}
    </p>
  `;

  return html;
}

function buildIndonesianTos(opt) {
  const appSubject = opt.game
    ? `game/aplikasi Android <strong>${escapeTosHtml(opt.game)}</strong>${
        opt.pkg ? ` (ID Paket: <code>${escapeTosHtml(opt.pkg)}</code>)` : ""
      }`
    : `seluruh game dan aplikasi Android yang diterbitkan oleh <strong>${escapeTosHtml(opt.dev)}</strong>`;

  const appShort = opt.game
    ? `<strong>${escapeTosHtml(opt.game)}</strong>`
    : "Aplikasi ini";

  const privacyUrl = buildMatchingPrivacyLink(opt);

  let html = `
    <h2>1. Persetujuan atas Persyaratan Layanan</h2>
    <p>
      Persyaratan Layanan ("Ketentuan") ini mengatur pengunduhan, pemasangan, akses, dan penggunaan atas ${appSubject} yang dikembangkan serta diterbitkan di Google Play oleh <strong>${escapeTosHtml(opt.dev)}</strong> ("Pengembang" atau "Kami"). Dengan mengunduh, memasang, atau memainkan ${appShort}, Anda menyetujui seluruh isi Ketentuan ini.
    </p>
  `;

  if (opt.trader) {
    html += `
      <h2>2. Informasi Pengembang &amp; Status Pedagang (Trader)</h2>
      <p>
        Sesuai ketentuan transparansi Google Play Store dan peraturan perlindungan konsumen yang berlaku, <strong>${escapeTosHtml(opt.dev)}</strong> bertindak sebagai <strong>Pedagang (Trader)</strong> untuk ${appShort} dengan rincian identitas resmi sebagai berikut:
      </p>
      <ul>
        <li><strong>Nama Studio / Pengembang:</strong> ${escapeTosHtml(opt.dev)}</li>
        <li><strong>Negara / Yurisdiksi:</strong> ${escapeTosHtml(opt.country)}</li>
        <li><strong>Email Dukungan:</strong> <a href="mailto:${escapeTosHtml(opt.email)}">${escapeTosHtml(opt.email)}</a></li>
        ${opt.phone ? `<li><strong>Telepon / WhatsApp:</strong> ${escapeTosHtml(opt.phone)}</li>` : ""}
      </ul>
    `;
  }

  html += `
    <h2>${opt.trader ? "3" : "2"}. Pemberian Lisensi Penggunaan</h2>
    <p>
      Selama Anda mematuhi Ketentuan ini serta Persyaratan Layanan Google Play, kami memberikan lisensi pribadi, terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan dapat dibatalkan untuk mengunduh serta memainkan ${appShort} pada perangkat Android milik Anda untuk keperluan hiburan atau edukasi pribadi.
    </p>

    <h2>${opt.trader ? "4" : "3"}. Ketentuan Perilaku &amp; Larangan</h2>
    <p>Saat menggunakan ${appShort}, Anda setuju untuk tidak melakukan hal-hal berikut:</p>
    <ul>
      <li>Melakukan dekompilasi, rekayasa balik (<em>reverse engineering</em>), membongkar, atau memodifikasi file APK/AAB, kode sumber, maupun aset game;</li>
      <li>Menggunakan program cheat, bot otomatis, mod ilegal, atau mengeksploitasi celah bug yang merusak jalannya permainan;</li>
      <li>Mendistribusikan ulang, memperjualbelikan, atau menyewakan ${appShort} secara komersial tanpa izin tertulis dari ${escapeTosHtml(opt.dev)};</li>
      <li>Menghapus atau mengubah tanda hak cipta dan identitas resmi studio di dalam aplikasi.</li>
    </ul>
  `;

  if (opt.iap) {
    html += `
      <h2>Item Virtual, Pembelian Dalam Aplikasi &amp; Pengembalian Dana</h2>
      <p>
        ${appShort} dapat menawarkan fitur digital berbayar atau item virtual dalam game yang seluruh transaksinya diproses secara resmi melalui <strong>Google Play Billing</strong>. Item virtual hanya dilisensikan untuk digunakan di dalam game dan tidak dapat diuangkan kembali di dunia nyata.
      </p>
      <p>
        Kebijakan pembayaran dan pengembalian dana (<em>refund</em>) mengikuti <a href="https://support.google.com/googleplay/answer/2479637?hl=id" target="_blank" rel="noopener noreferrer">Kebijakan Pengembalian Dana Google Play</a> serta hak perlindungan konsumen wajib sesuai hukum yang berlaku.
      </p>
    `;
  } else {
    html += `
      <h2>Distribusi &amp; Transaksi Google Play</h2>
      <p>
        ${appShort} didistribusikan secara resmi melalui Google Play Store. Apabila aplikasi ditawarkan secara berbayar, seluruh pemrosesan pembayaran dan hak pengembalian dana ditangani melalui sistem resmi Google Play sesuai hukum perlindungan konsumen yang berlaku.
      </p>
    `;
  }

  if (opt.ads) {
    html += `
      <h2>Tayangan Iklan Pihak Ketiga</h2>
      <p>
        ${appShort} dapat menampilkan iklan dari jaringan periklanan pihak ketiga (seperti Google AdMob atau Unity Ads). Kami tidak bertanggung jawab atas isi atau layanan eksternal yang ditawarkan oleh pengiklan pihak ketiga tersebut.
      </p>
    `;
  }

  if (opt.online) {
    html += `
      <h2>Fitur Online &amp; Etika Bermain</h2>
      <p>
        Jika ${appShort} menyediakan papan peringkat (<em>leaderboard</em>), penyimpanan cloud, atau interaksi multipemain, Anda wajib menjaga etika bermain yang sehat dan tidak menggunakan nama/konten yang melanggar hukum atau mengganggu pengguna lain.
      </p>
    `;
  }

  html += `
    <h2>Hak Kekayaan Intelektual</h2>
    <p>
      Seluruh hak kekayaan intelektual dalam ${appShort}—termasuk kode program, mekanik permainan, desain visual 2D/3D, antarmuka pengguna, audio, serta merek dan logo <strong>Gawe Dewe Studio</strong>—merupakan milik sah dari ${escapeTosHtml(opt.dev)} dan dilindungi undang-undang hak cipta.
    </p>

    <h2>Kebijakan Privasi</h2>
    <p>
      Ketentuan mengenai pengelolaan data teknis perangkat dan izin aplikasi diatur secara lengkap pada halaman resmi <a href="${escapeTosHtml(privacyUrl)}">Kebijakan Privasi (Privacy Policy)</a> kami.
    </p>

    <h2>Pembaruan Aplikasi &amp; Pengakhiran</h2>
    <p>
      Kami dapat merilis pembaruan (<em>update</em>) secara berkala untuk meningkatkan fitur, memperbaiki bug, atau menyesuaikan standar keamanan Android terbaru. Anda dapat mengakhiri penggunaan kapan saja dengan menghapus instalasi ${appShort} dari perangkat Anda.
    </p>

    <h2>Batasan Tanggung Jawab &amp; Perlindungan Konsumen</h2>
    <p>
      Sejauh diizinkan oleh hukum yang berlaku, ${appShort} disediakan "sebagaimana adanya" (<em>as is</em>). Tidak ada klausul dalam Ketentuan ini yang mengurangi atau menghilangkan hak-hak perlindungan konsumen wajib yang dijamin oleh undang-undang di wilayah hukum tempat tinggal Anda.
    </p>

    <h2>Perubahan Persyaratan Layanan</h2>
    <p>
      Kami berhak memperbarui Persyaratan Layanan ini sewaktu-waktu seiring perkembangan fitur aplikasi atau ketentuan regulasi. Pembaruan akan berlaku sejak ditampilkan pada halaman web standar ini.
    </p>

    <h2>Hukum yang Berlaku &amp; Kontak Dukungan</h2>
    <p>
      Persyaratan Layanan ini diatur berdasarkan hukum Negara ${escapeTosHtml(opt.country)}, dengan tetap menghormati ketentuan perlindungan konsumen yang berlaku bagi pengguna internasional. Untuk bantuan teknis, keluhan pelanggan, atau pertanyaan resmi terkait ${appShort}, silakan hubungi:<br />
      <strong>Pengembang:</strong> ${escapeTosHtml(opt.dev)}<br />
      <strong>Email Resmi:</strong> <a href="mailto:${escapeTosHtml(opt.email)}">${escapeTosHtml(opt.email)}</a>
      ${opt.phone ? `<br /><strong>Telepon / WhatsApp:</strong> ${escapeTosHtml(opt.phone)}` : ""}
    </p>
  `;

  return html;
}

function renderTosDocument(opt, elements) {
  const { titleEl, metaEl, contentEl } = elements;
  const scopeLabel = opt.game ? opt.game : "All Android Games & Apps";

  if (titleEl) {
    if (opt.lang === "id") {
      titleEl.innerHTML = opt.game
        ? `Persyaratan Layanan — <span class="text-gradient">${escapeTosHtml(opt.game)}</span>`
        : `Persyaratan Layanan Aplikasi Android — <span class="text-gradient">Gawe Dewe Studio</span>`;
    } else {
      titleEl.innerHTML = opt.game
        ? `Terms of Service — <span class="text-gradient">${escapeTosHtml(opt.game)}</span>`
        : `App Terms of Service — <span class="text-gradient">Gawe Dewe Studio</span>`;
    }
  }

  if (metaEl) {
    metaEl.innerHTML = `
      <span><strong>Application:</strong> ${escapeTosHtml(scopeLabel)}</span>
      ${opt.pkg ? `<span><strong>Package ID:</strong> <code>${escapeTosHtml(opt.pkg)}</code></span>` : ""}
      <span><strong>Trader / Developer:</strong> ${escapeTosHtml(opt.dev)}</span>
      <span><strong>Effective Date:</strong> ${escapeTosHtml(opt.date)}</span>
    `;
  }

  if (contentEl) {
    if (opt.lang === "en") {
      contentEl.innerHTML = buildEnglishTos(opt);
    } else if (opt.lang === "id") {
      contentEl.innerHTML = buildIndonesianTos(opt);
    } else {
      contentEl.innerHTML = `
        ${buildEnglishTos(opt)}
        <hr class="policy-divider" />
        <div class="policy-header-badge">VERSI BAHASA INDONESIA</div>
        ${buildIndonesianTos(opt)}
      `;
    }
  }
}

function buildShareableTosUrl(opt) {
  const base = new URL("terms-of-service.html", window.location.href);
  base.search = "";
  if (opt.game) base.searchParams.set("game", opt.game);
  if (opt.pkg) base.searchParams.set("pkg", opt.pkg);
  if (opt.dev && opt.dev !== "Gawe Dewe Studio (Irvan Nuari Nugroho)") {
    base.searchParams.set("dev", opt.dev);
  }
  if (opt.email && opt.email !== "irvannuarinugroho@gmail.com") {
    base.searchParams.set("email", opt.email);
  }
  if (opt.phone && opt.phone !== "+62 811-1122-590") {
    base.searchParams.set("phone", opt.phone);
  }
  if (opt.date) base.searchParams.set("date", opt.date);
  base.searchParams.set("lang", opt.lang);
  if (!opt.trader) base.searchParams.set("trader", "0");
  if (opt.ads) base.searchParams.set("ads", "1");
  if (opt.iap) base.searchParams.set("iap", "1");
  if (opt.online) base.searchParams.set("online", "1");
  return base.toString();
}

function buildStandaloneTosHtmlFile(opt) {
  const tempTitle = opt.game
    ? `Terms of Service - ${escapeTosHtml(opt.game)}`
    : `Terms of Service - ${escapeTosHtml(opt.dev)}`;

  const bodyContent =
    opt.lang === "en"
      ? buildEnglishTos(opt)
      : opt.lang === "id"
      ? buildIndonesianTos(opt)
      : `${buildEnglishTos(opt)}<hr style="margin:32px 0;border:none;border-top:1px solid #273043;" />${buildIndonesianTos(opt)}`;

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
      <strong>Developer / Trader:</strong> ${escapeTosHtml(opt.dev)} &bull;
      <strong>Effective Date:</strong> ${escapeTosHtml(opt.date)}
      ${opt.pkg ? ` &bull; <strong>Package:</strong> <code>${escapeTosHtml(opt.pkg)}</code>` : ""}
    </div>
    ${bodyContent}
  </main>
</body>
</html>`;
}

function initPublicTosPage() {
  const titleEl = document.getElementById("tos-doc-title");
  const metaEl = document.getElementById("tos-doc-meta");
  const contentEl = document.getElementById("tos-doc-content");
  if (!titleEl || !contentEl) return;

  const opt = parseTosFromQuery();
  if (opt.game) {
    document.title = `Terms of Service — ${opt.game} | Gawe Dewe Studio`;
  }

  const updateView = () => {
    renderTosDocument(opt, { titleEl, metaEl, contentEl });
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

function initTosGeneratorPage() {
  const form = document.getElementById("tos-gen-form");
  if (!form) return;

  const dateInput = document.getElementById("tos-date");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  const titleEl = document.getElementById("tos-preview-title");
  const metaEl = document.getElementById("tos-preview-meta");
  const contentEl = document.getElementById("tos-preview-content");
  const urlOutput = document.getElementById("generated-tos-url");
  const openUrlBtn = document.getElementById("open-tos-url");
  const toastEl = document.getElementById("tos-copy-toast");

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  const readOptions = () => ({
    game: document.getElementById("tos-game").value.trim(),
    pkg: document.getElementById("tos-pkg").value.trim(),
    dev: document.getElementById("tos-dev").value.trim() || "Gawe Dewe Studio (Irvan Nuari Nugroho)",
    email: document.getElementById("tos-email").value.trim() || "irvannuarinugroho@gmail.com",
    phone: document.getElementById("tos-phone").value.trim(),
    country: "Indonesia",
    date: document.getElementById("tos-date").value || new Date().toISOString().slice(0, 10),
    lang: document.getElementById("tos-lang").value,
    trader: document.getElementById("tos-trader").checked,
    ads: document.getElementById("tos-ads").checked,
    iap: document.getElementById("tos-iap").checked,
    online: document.getElementById("tos-online").checked
  });

  const refresh = () => {
    const opt = readOptions();
    renderTosDocument(opt, { titleEl, metaEl, contentEl });
    const shareUrl = buildShareableTosUrl(opt);
    if (urlOutput) urlOutput.value = shareUrl;
    if (openUrlBtn) openUrlBtn.href = shareUrl;
  };

  form.addEventListener("input", refresh);
  form.addEventListener("change", refresh);

  document.getElementById("copy-tos-url-btn")?.addEventListener("click", async () => {
    if (!urlOutput) return;
    try {
      await navigator.clipboard.writeText(urlOutput.value);
      showToast("✓ URL Persyaratan Layanan berhasil disalin!");
    } catch {
      urlOutput.select();
      document.execCommand("copy");
      showToast("✓ URL disalin!");
    }
  });

  document.getElementById("download-tos-html-btn")?.addEventListener("click", () => {
    const opt = readOptions();
    const htmlContent = buildStandaloneTosHtmlFile(opt);
    const slug = (opt.game || "game-android")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `terms-${slug}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    showToast(`✓ File terms-${slug}.html diunduh!`);
  });

  document.getElementById("copy-tos-text-btn")?.addEventListener("click", async () => {
    if (!contentEl) return;
    const headerText = `${titleEl?.innerText || "Terms of Service"}\n${metaEl?.innerText || ""}\n\n`;
    try {
      await navigator.clipboard.writeText(headerText + contentEl.innerText);
      showToast("✓ Teks Persyaratan Layanan disalin!");
    } catch {
      showToast("Gagal menyalin otomatis.");
    }
  });

  refresh();
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  initPublicTosPage();
  initTosGeneratorPage();
});
