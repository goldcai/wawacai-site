/* 蛙蛙cai 个人网站 · 轻量交互 */
(function () {
  'use strict';

  // 给外部链接统一加上安全属性与新窗口打开
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (!a.hasAttribute('target')) a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });

  // 贴纸随机轻微旋转，增加手作感（当前装饰元素预留，不影响布局）
  document.querySelectorAll('.sticker').forEach(function (el) {
    var deg = (Math.random() * 12 - 6).toFixed(1);
    el.style.transform = 'rotate(' + deg + 'deg)';
  });
})();
