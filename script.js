document.getElementById('menuBtn')?.addEventListener('click', () => {
  document.getElementById('navList').classList.toggle('open');
});

/* =========================================
   数字のカウントアップ演出
   使い方: <span data-counter="500" data-counter-suffix="+">0</span>
========================================= */
(function () {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const suffix = el.getAttribute('data-counter-suffix') || '';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(el => io.observe(el));
})();

/* =========================================
   CONTACT FORM: 必須チェック＋Formspree送信処理
========================================= */
(function () {
  var form = document.getElementById('solviaForm');
  if (!form) return;

  var statusEl = document.getElementById('formStatus');
  var submitBtn = document.getElementById('formSubmitBtn');
  var btnLabel = submitBtn.textContent;
  var subjects = form.querySelectorAll('input[name="科目"]');
  var sending = false;

  function checkSubjects() {
    var ok = Array.prototype.some.call(subjects, function (x) { return x.checked; });
    if (subjects[0]) subjects[0].setCustomValidity(ok ? '' : '科目を1つ以上選択してください。');
  }
  form.addEventListener('change', checkSubjects);
  checkSubjects();

  function show(type, message, linkText, href) {
    statusEl.textContent = message;
    var a = document.createElement('a');
    a.textContent = linkText;
    a.href = href;
    if (type === 'success') { a.target = '_blank'; a.rel = 'noopener'; a.className = 'form-status-line'; }
    statusEl.appendChild(a);
    statusEl.className = 'form-status show ' + type;
    statusEl.scrollIntoView({ block: 'center' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    sending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = '送信中…';
    statusEl.className = 'form-status';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) throw new Error('送信に失敗しました');
        form.reset();
        checkSubjects();
        show('success', 'お申し込みを受け付けました。続けて公式LINEを友だち追加し、質問したい問題の写真を送ってください。内容を確認後、公式LINEでご連絡します。', '公式LINEを友だち追加する', 'https://lin.ee/7RnWp3B');
      })
      .catch(function () {
        show('error', '送信できませんでした。通信状況を確認してもう一度お試しいただくか、メールでご連絡ください：', 'soLVia724.gt@gmail.com', 'mailto:soLVia724.gt@gmail.com');
      })
      .finally(function () {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = btnLabel;
      });
  });
})();

// ===== キャンペーンスプラッシュ & バナー制御 =====
document.addEventListener('DOMContentLoaded', function () {
  const splash = document.getElementById('campaignSplash');
  const splashClose = document.getElementById('campaignSplashClose');
  const banner = document.getElementById('campaignBanner');
  const bannerClose = document.getElementById('campaignBannerClose');
  const reopenBtn = document.getElementById('campaignReopenBtn');

  if (splash) {
    const SPLASH_DURATION = 7000; // 表示している時間(調整可)
    let autoTimer = null;

    var hideSplash = function () {
      splash.classList.remove('is-visible');
      splash.classList.add('is-hidden');
      setTimeout(function () {
        splash.style.display = 'none';
      }, 900);
      if (reopenBtn) reopenBtn.style.display = 'flex';
    };

    var showSplash = function () {
      splash.style.display = 'flex';
      splash.classList.remove('is-hidden');
      requestAnimationFrame(function () {
        setTimeout(function () {
          splash.classList.add('is-visible');
        }, 50);
      });
      if (reopenBtn) reopenBtn.style.display = 'none';

      clearTimeout(autoTimer);
      autoTimer = setTimeout(hideSplash, SPLASH_DURATION);
    };

    // 初回表示
    showSplash();

    splash.addEventListener('click', function () {
      clearTimeout(autoTimer);
      hideSplash();
    });

    if (splashClose) {
      splashClose.addEventListener('click', function (e) {
        e.stopPropagation();
        clearTimeout(autoTimer);
        hideSplash();
      });
    }

    if (reopenBtn) {
      reopenBtn.addEventListener('click', function () {
        showSplash();
      });
    }
  }

  if (bannerClose && banner) {
    bannerClose.addEventListener('click', function () {
      banner.classList.add('is-hidden');
    });
  }
});