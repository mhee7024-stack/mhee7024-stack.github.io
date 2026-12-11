// 홈 분류 탭: ALL / UI/UX / WEB PUBLISHING
(function () {
  document.querySelectorAll('[data-filter-root]').forEach(function (root) {
    var buttons = root.querySelectorAll('button[data-f]');
    var sections = root.querySelectorAll('[data-cat]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-f');
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        sections.forEach(function (sec) {
          sec.hidden = !(f === 'all' || sec.getAttribute('data-cat') === f);
        });
      });
    });
  });
})();
