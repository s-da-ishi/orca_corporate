/* ============================================================
   HAMBURGER MENU
   ハンバーガーが存在しないページ（完了ページ等）では何もしない
============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ============================================================
   FAQ ACCORDION
============================================================ */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer  = btn.nextElementSibling;
    const isOpen  = btn.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.faq-question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      const a = b.nextElementSibling;
      if (a) a.hidden = true;
    });

    // Toggle clicked
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.hidden = false;
    }
  });
});

/* ============================================================
   句読点（、。）で自動改行
   本文テキスト要素の「、」「。」の直後に <br> を挿入して読みやすく。
   末尾の句読点や、既に<br>などのタグが続く場合はスキップ。
============================================================ */
// 「、」「。」両方で改行する要素
const PUNCT_TARGETS = [
  '.about-card p',
  '.why-card-large p',
  '.faq-answer p',
  '.fukunowa-lead',
  '.aida-caption',
  '.contact-lead',
  '.faq-lead'
].join(',');

document.querySelectorAll(PUNCT_TARGETS).forEach(el => {
  el.innerHTML = el.innerHTML.replace(/([。、])(?=[^<\s])/g, '$1<br>');
});

// Approach / Process / Analytics のリード文は「。」のみで改行
document.querySelectorAll('.why-sub-card p').forEach(el => {
  el.innerHTML = el.innerHTML.replace(/。(?=[^<\s])/g, '。<br>');
});

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   html.js クラスを付与することで CSS の hidden state を有効化する
============================================================ */
document.documentElement.classList.add('js');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   CONTACT FORM
   送信先: info.orca1990@gmail.com（Formspree 経由）

   実装方針:
     Formspree 無料プランは AJAX 送信時に reCAPTCHA を要求するため、
     通常の form submit（ページ遷移）方式を採用。送信成功後は
     `_next` で同一ページの #contact-success にリダイレクトされ、
     URL ハッシュを検出してサンクスメッセージを表示する。
============================================================ */
const form       = document.getElementById('contact-form');

if (form) {
  const submitBtn  = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btn-text');
  const formError  = document.getElementById('form-error');
  const hiddenNext = document.getElementById('hidden-next');

  const PHONE_RE = /^(0\d{1,4}[-\s]?\d{1,4}[-\s]?\d{3,4}|0\d{9,10})$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 完了ページ（pages/contact-finish.html）への絶対URLを生成
  hiddenNext.value = new URL('pages/contact-finish.html', location.href).href;

  form.addEventListener('submit', e => {
    // 二重送信防止
    if (submitBtn.disabled) {
      e.preventDefault();
      return;
    }

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const phone   = form.phone.value.trim();
    const message = form.message.value.trim();

    // バリデーション（NG なら送信を中断）
    if (!name) {
      e.preventDefault();
      formError.textContent = 'お名前を入力してください。';
      return;
    }
    if (!EMAIL_RE.test(email)) {
      e.preventDefault();
      formError.textContent = 'メールアドレスの形式が正しくありません。';
      return;
    }
    if (!PHONE_RE.test(phone)) {
      e.preventDefault();
      formError.textContent = '電話番号は正しい形式で入力してください（例: 090-1234-5678）。';
      return;
    }
    if (!message) {
      e.preventDefault();
      formError.textContent = 'メッセージを入力してください。';
      return;
    }

    formError.textContent = '';

    // reply-to を設定
    document.getElementById('hidden-replyto').value = email;

    // 送信中 UI（preventDefault は呼ばない → form がそのままPOST）
    submitBtn.disabled = true;
    btnText.textContent = '送信中...';
  });
}
