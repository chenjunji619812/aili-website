/* ============================================
   艾丽品牌官网 - 全局交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* --- 导航激活状态 --- */
  const currentPage = getCurrentPage();
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage)) {
      link.classList.add('active');
    } else if (currentPage === 'index' && (href === 'index.html' || href === './' || href === '/')) {
      link.classList.add('active');
    }
  });

  /* --- 滚动渐显动画 --- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  }

  /* --- 数字滚动 (首页) --- */
  const countEls = document.querySelectorAll('.count-up[data-count]');
  if (countEls.length > 0) {
    const countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 2000;
          const start = performance.now();
          function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target + suffix;
          }
          requestAnimationFrame(update);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    countEls.forEach(el => countObserver.observe(el));
  }

  /* --- 首页产品分类筛选 (category-btn / products.html) --- */
  const catBtns = document.querySelectorAll('.category-btn');
  const homeProductCards = document.querySelectorAll('#home-product-grid .product-card');
  if (catBtns.length > 0 && homeProductCards.length > 0) {
    catBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        catBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const cat = this.getAttribute('data-category');
        homeProductCards.forEach(card => {
          if (cat === 'all' || card.getAttribute('data-category') === cat) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* --- 首页产品中心 Tab 切换 --- */
  const productTabs = document.querySelectorAll('.product-tab');
  const productPanels = document.querySelectorAll('.product-tab-panel');
  if (productTabs.length > 0) {
    productTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        const target = this.getAttribute('data-tab');
        // 切换 Tab 激活状态
        productTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        // 切换面板显示
        productPanels.forEach(panel => {
          panel.classList.remove('active');
          if (panel.id === 'tab-' + target) {
            panel.classList.add('active');
          }
        });
      });
    });
  }
});

function getCurrentPage() {
  const path = window.location.pathname;
  const filename = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');
  return filename || 'index';
}

