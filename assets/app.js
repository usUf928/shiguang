/* 拾光修复 · 交互脚本（纯前端演示） */
(function () {
  'use strict';

  var ARCHIVE_CODE = '@2014help';
  var ARCHIVE_PAGE = 'archive.html';
  var onArchivePage = document.body && document.body.dataset.page === 'archive';

  function normalize(value) {
    return String(value || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function isArchiveCode(value) {
    var v = normalize(value);
    return v === ARCHIVE_CODE || v === '2014help';
  }

  /* ---------------- 搜索框：@2014help 自动跳转归档对话 ---------------- */
  var searchForm = document.getElementById('search-form');
  var searchInput = document.getElementById('search-input');
  var searchHint = document.getElementById('search-hint');
  var hintTimer = null;

  function showSearchHint(text) {
    if (!searchHint) return;
    searchHint.textContent = text;
    searchHint.classList.add('show');
    window.clearTimeout(hintTimer);
    hintTimer = window.setTimeout(function () {
      searchHint.classList.remove('show');
    }, 2200);
  }

  function hideSearchHint() {
    if (searchHint) searchHint.classList.remove('show');
  }

  function openArchive() {
    if (!onArchivePage) window.location.href = ARCHIVE_PAGE;
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = normalize(searchInput.value);
      if (!value) {
        searchInput.focus();
        return;
      }
      if (isArchiveCode(value)) {
        openArchive();
        return;
      }
      showSearchHint('没有找到相关内容，换个关键词试试');
    });

    searchInput.addEventListener('input', function () {
      hideSearchHint();
      if (isArchiveCode(searchInput.value)) openArchive();
    });

    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        searchInput.value = '';
        hideSearchHint();
      }
    });
  }

  /* ---------------- 客服浮窗：发送后提示“客服已下线” ---------------- */
  var chatPanel = document.getElementById('chat-panel');
  var chatFab = document.getElementById('chat-fab');
  var chatClose = document.getElementById('chat-close');
  var chatBody = document.getElementById('chat-body');
  var chatForm = document.getElementById('chat-form');
  var chatInput = document.getElementById('chat-input');

  function scrollChatToBottom() {
    if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
  }

  function openChat() {
    if (!chatPanel) return;
    chatPanel.hidden = false;
    if (chatFab) chatFab.setAttribute('aria-expanded', 'true');
    scrollChatToBottom();
    window.setTimeout(function () {
      if (chatInput) chatInput.focus();
    }, 80);
  }

  function closeChat() {
    if (!chatPanel || chatPanel.hidden) return;
    chatPanel.hidden = true;
    if (chatFab) {
      chatFab.setAttribute('aria-expanded', 'false');
      chatFab.focus();
    }
  }

  function addChatMessage(text, from) {
    if (!chatBody) return;
    var row = document.createElement('div');
    row.className = 'msg ' + (from === 'user' ? 'user' : 'shop');
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    chatBody.appendChild(row);
    scrollChatToBottom();
  }

  if (chatFab && chatPanel) {
    chatFab.addEventListener('click', function () {
      if (chatPanel.hidden) openChat();
      else closeChat();
    });
  }
  if (chatClose) chatClose.addEventListener('click', closeChat);

  Array.prototype.forEach.call(document.querySelectorAll('[data-open-chat]'), function (btn) {
    btn.addEventListener('click', openChat);
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = chatInput.value.trim();
      if (!text) {
        chatInput.focus();
        return;
      }
      addChatMessage(text, 'user');
      chatInput.value = '';
      /* 这里没有真实客服，稍等一下后统一提示已下线 */
      window.setTimeout(function () {
        addChatMessage('客服已下线', 'shop');
      }, 460);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && chatPanel && !chatPanel.hidden) closeChat();
  });

  /* ---------------- 案例：点击/键盘切换修复前后 ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.ba'), function (ba) {
    ba.addEventListener('click', function () {
      ba.classList.toggle('revealed');
    });
    ba.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        ba.classList.toggle('revealed');
      }
    });
  });

  /* ---------------- 归档页：图片大图预览 ---------------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lightboxImg = document.getElementById('lightbox-img');

    var openLightbox = function (img) {
      if (!img || !lightboxImg) return;
      lightboxImg.setAttribute('src', img.getAttribute('src') || '');
      lightboxImg.setAttribute('alt', img.getAttribute('alt') || '');
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    };

    var closeLightbox = function () {
      lightbox.hidden = true;
      if (lightboxImg) {
        lightboxImg.removeAttribute('src');
        lightboxImg.setAttribute('alt', '');
      }
      document.body.style.overflow = '';
    };

    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!(target instanceof Element)) return;

      var figure = target.closest('.pm-image');
      if (figure && lightbox.hidden) {
        openLightbox(figure.querySelector('img'));
        return;
      }

      if (!lightbox.hidden) {
        if (target === lightbox || target.closest('button')) closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
        return;
      }
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var target = e.target;
      if (!(target instanceof Element)) return;
      var figure = target.closest('.pm-image');
      if (figure && lightbox.hidden) {
        e.preventDefault();
        openLightbox(figure.querySelector('img'));
      }
    });
  }
})();
