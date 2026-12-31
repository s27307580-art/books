/* 조지형 작가의 출간 전자책 — 주소·안내문 복사, 토스트, 공유 */
(function () {
  'use strict';

  var PAGE_URL = 'https://s27307580-art.github.io/books/';
  var toastEl = document.getElementById('toast');
  var messageEl = document.getElementById('share-message');
  var urlInput = document.getElementById('page-url');
  var nativeShareBtn = document.getElementById('native-share');
  var toastTimer = null;

  /* ---------- toast ---------- */
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2400);
  }

  /* ---------- clipboard ---------- */
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }, function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function resolveText(kind) {
    if (kind === 'url') return PAGE_URL;
    if (kind === 'message') {
      return messageEl ? messageEl.textContent.replace(/\s+$/, '') : '';
    }
    return kind || '';
  }

  /* ---------- copy buttons ---------- */
  var copyBtns = Array.prototype.slice.call(document.querySelectorAll('.copy-btn'));
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.getAttribute('data-copy') || '';
      var okMsg = btn.getAttribute('data-toast') || '복사했습니다';
      var text = resolveText(kind);
      if (!text) {
        showToast('복사할 내용이 없습니다');
        return;
      }
      copyText(text).then(function (ok) {
        if (ok) {
          showToast(okMsg);
        } else {
          showToast('복사가 되지 않았어요. 길게 눌러 직접 복사해 주세요');
        }
      });
    });
  });

  /* ---------- url input ---------- */
  if (urlInput) {
    urlInput.addEventListener('focus', function () { urlInput.select(); });
    urlInput.addEventListener('click', function () { urlInput.select(); });
  }

  /* ---------- native share (모바일 브라우저) ---------- */
  if (nativeShareBtn && typeof navigator.share === 'function') {
    nativeShareBtn.hidden = false;
    nativeShareBtn.addEventListener('click', function () {
      var shareData = {
        title: '조지형 작가의 출간 전자책',
        text: '『처음 만나는 피클 AI』 · 《크루즈 여행영어, 이 한 권으로 끝》 — 두 권의 전자책을 한눈에',
        url: PAGE_URL
      };
      navigator.share(shareData).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(PAGE_URL).then(function (ok) {
          if (ok) showToast('페이지 주소를 복사했습니다');
        });
      });
    });
  }
})();
