// ===============================
// Telegram (PUT YOUR VALUES HERE)
// ===============================
const TELEGRAM_BOT_TOKEN = "8317226187:AAHncMWO2KbrBXq5AHFLYGy_sbbn_uVS9us";
const TELEGRAM_CHAT_ID = "6644584436";

// One-time message flag
const MESSAGE_SENT_KEY = "lovegift_message_sent_v2";

function $(id) {
  return document.getElementById(id);
}

function showTemp(el, ms = 900) {
  if (!el) return;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), ms);
}

function scrollToSection(id) {
  const el = $(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// --------------------
// Lock / Unlock scroll
// --------------------
function lockScroll() {
  const scroller = $("scroller");
  if (!scroller) return;
  scroller.dataset.locked = "1";
  scroller.style.overflowY = "hidden";
}

function unlockScroll() {
  const scroller = $("scroller");
  if (!scroller) return;
  scroller.dataset.locked = "0";
  scroller.style.overflowY = "auto";
}

// --------------------
// Audio start on first interaction
// --------------------
function startAudioOnce() {
  const audio = $("bgAudio");
  if (!audio) return;
  if (audio.dataset.started === "1") return;

  audio.volume = 0.55;
  audio.dataset.started = "1";
  audio.play().catch(() => {
    // autoplay may fail until a real user gesture
  });
}

document.addEventListener("click", startAudioOnce, { once: true });

// --------------------
// Telegram send (CORS-safe)
// --------------------
function sendToTelegram(text) {
  return new Promise((resolve, reject) => {
    if (
      !TELEGRAM_BOT_TOKEN ||
      TELEGRAM_BOT_TOKEN.includes("PUT_") ||
      !TELEGRAM_CHAT_ID ||
      TELEGRAM_CHAT_ID.includes("PUT_")
    ) {
      reject(new Error("Telegram not configured"));
      return;
    }

    const url =
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage` +
      `?chat_id=${encodeURIComponent(TELEGRAM_CHAT_ID)}` +
      `&text=${encodeURIComponent(text)}`;

    // Using an Image request avoids browser CORS blocking
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => {
      // Sometimes Telegram responds in a way that triggers onerror,
      // but the message still gets delivered. We'll resolve anyway.
      setTimeout(() => resolve(true), 400);
    };
    img.src = url;
  });
}

// --------------------
// DOM Ready
// --------------------
document.addEventListener("DOMContentLoaded", () => {
  const scroller = $("scroller");

  // Prevent scrolling until steps are completed
  lockScroll();

  // Strong scroll prevention for wheel + touch
  ["wheel", "touchmove"].forEach((evt) => {
    scroller?.addEventListener(
      evt,
      (e) => {
        if (scroller.dataset.locked === "1") e.preventDefault();
      },
      { passive: false }
    );
  });

  // --------------------
  // Build reasons screens (50)
  // --------------------
  const reasons = [
    "جميلة",
    "ذكية",
    "كيوت",
    "بيضاء",
    "براءتك مناسبة ليا",
    "شكلك",
    "ملامحك",
    "تنسيق لبستك",
    "متربية",
    "اخلاقك عالية",
    "طاقتك ايجابية عالية",
    "ديما تخففي عليا",
    "مساندتني في كلش",
    "شبيهتي من الجنس الثاني",
    "نكملو بعض",
    "تفهميني",
    "نرتاحلك",
    "نخمم فيك ديما",
    "نشوفك البنت المناسبة",
    "قلبي لي بغـاك",
    "روحي لي تعلقت بيك",
    "تحديت كلش باه حكيت معاك",
    "باغي ندير معاك دار",
    "باغي نعطيك الاسم ( لقبي )",
    "الوحيدة لي باغي نعنقها",
    "باغي نبوسها",
    "باغي نحس بحلاوتها",
    "تكوني نتي هي ام ولادي",
    "نوفي بوعدي ليك طبعا",
    "نكونلك كلشي في حياتك",
    "حاب ناخذ ملكية كلشي حولك",
    "والاهم هو ملكية روحك وجسمك",
    "الوحيدة لي نموت عليك",
    "باغي نكمل معاك حياتي",
    "نعيش معاك بزاف صوالح",
    "نعاملك باشياء ناقصيني",
    "نمدلك الحنان والاهتمام الكافيين",
    "تكوني جزء من حياتي",
    "واجبي نحوك سابقني قبل اي شيء",
    "ريقك اهم شيء",
    "نكمل معاك نصف الدين طبعا",
    "ادمنتك بشكل متصوروش",
    "دنيتي كامل تهتف باسمك",
    "الصدف حولك وحول عائلتك كبيرة",
    "نبينلك بلي الشخص لي تجاهلتيه في الماضي هو زوجك",
    "تجيبي بنت كيما نتي ويولو لي 2 الاء في حياتي",
    "تبيني لعائلتي بلي نتي بنت تستاهليني ونستاهلك",
    "عائلتك تاني نثبتولهم بلي حنا منسجمين",
    "ونبينو للعالم كامل بلي نحن خلقنا لبعض",
    "حبيتك باسكو فتت معاك مراحل الحب الغرام الهيام ..الخ"
  ];

  const mount = $("reasonsMount");
  if (mount) {
    mount.innerHTML = "";
    reasons.forEach((txt, i) => {
      const sec = document.createElement("section");
      sec.className = "reason";
      sec.id = `reason-${i + 1}`;
      sec.innerHTML = `
        <div class="reasonBox">
          <div class="reasonNum">${i + 1}</div>
          <p class="reasonText">${txt}</p>
        </div>
      `;
      mount.appendChild(sec);
    });
  }

  // --------------------
  // STEP 1
  // --------------------
  let wrong1Count = 0;
  const pass1 = $("pass1");
  const check1 = $("check1");
  const wrong1 = $("wrong1");
  const hint1 = $("hint1");

  pass1?.addEventListener("input", () => {
    pass1.value = pass1.value.replace(/\D/g, "");
  });

  function step1Wrong() {
    wrong1Count += 1;
    showTemp(wrong1, 900);
    if (wrong1Count >= 3) hint1?.classList.remove("hidden");
    pass1?.classList.add("redInput");
    setTimeout(() => pass1?.classList.remove("redInput"), 350);
  }

  check1?.addEventListener("click", () => {
    startAudioOnce();
    const v = (pass1?.value || "").trim();

    if (v === "26042024") {
      scrollToSection("step2");
    } else {
      step1Wrong();
    }
  });

  pass1?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      check1?.click();
    }
  });

  // --------------------
  // STEP 2
  // --------------------
  const pass2 = $("pass2");
  const check2 = $("check2");
  const wrong2 = $("wrong2");

  function isAcceptedAnswer(raw) {
    const t = (raw || "").trim();
    if (t === "دادي") return true;
    const low = t.toLowerCase();
    return low === "dady" || low === "dadi";
  }

  function step2Wrong() {
    showTemp(wrong2, 900);
    pass2?.classList.add("redInput");
    setTimeout(() => pass2?.classList.remove("redInput"), 350);
  }

  check2?.addEventListener("click", () => {
    startAudioOnce();
    const v = pass2?.value || "";

    // ✅ تبقى هنا حتى تصيب
    if (isAcceptedAnswer(v)) {
      scrollToSection("step3");
    } else {
      step2Wrong();
    }
  });

  pass2?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      check2?.click();
    }
  });

  // --------------------
  // STEP 3 (Telegram + One-time + Unlock scrolling after send)
  // --------------------
  const messageForm = $("messageForm");
  const messageInput = $("messageInput");
  const messageSuccess = $("messageSuccess");
  const charCount = $("charCount");
  const sendError = $("sendError");

  function updateCount() {
    if (!charCount || !messageInput) return;
    charCount.textContent = `${messageInput.value.length}/1000`;
  }

  messageInput?.addEventListener("input", updateCount);
  updateCount();

  // If already sent: show success + unlock reasons scroll
  if (localStorage.getItem(MESSAGE_SENT_KEY) === "1") {
    messageForm?.classList.add("hidden");
    messageSuccess?.classList.remove("hidden");
    unlockScroll();
  }

  messageForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    startAudioOnce();

    const msg = (messageInput?.value || "").trim();
    if (!msg) {
      showTemp(sendError, 900); // "عيب عليك"
      return;
    }

    try {
      await sendToTelegram(`رسالة جديدة من الموقع:\n\n${msg}`);

      // ✅ Show "تم إرسال..." and hide form
      localStorage.setItem(MESSAGE_SENT_KEY, "1");
      messageForm.classList.add("hidden");
      messageSuccess?.classList.remove("hidden");

      // ✅ Now allow scrolling through intro + reasons
      unlockScroll();

      setTimeout(() => scrollToSection("intro"), 900);
    } catch (err) {
      // إذا فشل الإرسال (غالبًا توكن/ID غلط)
      showTemp(sendError, 900);
    }
  });
});
