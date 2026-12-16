// 目錄頁依教練篩選：按鈕的 data-filter 對應列表項目的 data-coach
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('ol.toc li[data-coach]');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var coach = btn.getAttribute('data-filter');
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      items.forEach(function (li) {
        li.hidden = coach !== '全部' && li.getAttribute('data-coach') !== coach;
      });
    });
  });
});
