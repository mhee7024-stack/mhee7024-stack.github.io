// 머리말: 펼침 메뉴와 햄버거 메뉴
(function () {
  var hoverMq = window.matchMedia('(hover: hover) and (min-width: 768px)');
  var ddBtns = Array.prototype.slice.call(document.querySelectorAll('.dd-btn'));
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('main-nav');

  function setDd(btn, open) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
  }
  function closeAll(except) {
    ddBtns.forEach(function (b) { if (b !== except) setDd(b, false); });
  }

  ddBtns.forEach(function (btn) {
    var li = btn.parentElement;
    var byHover = false; // 마우스를 올려서 열린 상태인지
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      // 마우스로 열린 메뉴를 누르면 닫지 않고 그대로 열어 둔다(클릭으로 고정)
      var open = (isOpen && byHover) ? true : !isOpen;
      byHover = false;
      closeAll(btn);
      setDd(btn, open);
    });
    li.addEventListener('mouseenter', function () {
      if (hoverMq.matches && btn.getAttribute('aria-expanded') !== 'true') {
        closeAll(btn); setDd(btn, true); byHover = true;
      }
    });
    li.addEventListener('mouseleave', function () {
      // 마우스로 연 메뉴만 마우스가 떠날 때 닫는다. 클릭·키보드로 연 메뉴는 그대로 둔다
      if (hoverMq.matches && byHover && !li.contains(document.activeElement)) {
        setDd(btn, false); byHover = false;
      }
    });
    // 키보드로 메뉴 밖으로 나가면 닫는다
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) setDd(btn, false);
    });
  });

  function setMenu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    nav.setAttribute('data-open', open ? 'true' : 'false');
  }
  if (menuBtn) {
    setMenu(false);
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav') && !e.target.closest('.menu-btn')) {
      closeAll();
      if (menuBtn && window.matchMedia('(max-width: 767px)').matches) setMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openDd = ddBtns.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
    if (openDd) {
      var focusInside = openDd.parentElement.contains(document.activeElement);
      setDd(openDd, false);
      if (focusInside) openDd.focus();
      return;
    }
    if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });
})();
