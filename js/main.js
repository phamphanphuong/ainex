/**
 * AANEX Main Script — Dùng chung cho index.html và product.html
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.classList.contains('hidden');
      mobileNav.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Sticky Header: thu gọn utility bar khi cuộn
  const utilityBar = document.getElementById('utility-bar');
  window.addEventListener('scroll', () => {
    if (!utilityBar) return;
    utilityBar.classList.toggle('hidden', window.scrollY > 80);
  });

  // 3. Hero Slider (chỉ chạy trên trang có hero-slide)
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  if (slides.length > 0) {
    let currentSlide = 0;
    const showSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === currentSlide;
        slide.classList.toggle('opacity-100', active);
        slide.classList.toggle('opacity-0', !active);
        slide.classList.toggle('pointer-events-none', !active);
      });
      dots.forEach((dot, i) => {
        const pill = dot.querySelector('.dot-pill');
        if (!pill) return;
        pill.classList.toggle('w-6', i === currentSlide);
        pill.classList.toggle('w-2.5', i !== currentSlide);
        pill.classList.toggle('bg-aanex-orange', i === currentSlide);
        pill.classList.toggle('bg-white/60', i !== currentSlide);
      });
    };

    document.getElementById('hero-prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
    document.getElementById('hero-next')?.addEventListener('click', () => showSlide(currentSlide + 1));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide || 0)));
    });
    setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  // 4. Header Search -> Cuộn tới Sản phẩm & làm nổi bật kết quả
  const searchForm = document.getElementById('header-search-form');
  const searchInput = document.getElementById('header-search');
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (searchInput?.value || '').trim().toLowerCase();
    const grid = document.getElementById('san-pham');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
      document.querySelectorAll('.product-card').forEach((card) => {
        const kw = (card.getAttribute('data-keywords') || '') + ' ' + (card.textContent || '').toLowerCase();
        const match = Boolean(q && kw.includes(q));
        card.classList.toggle('ring-2', match);
        card.classList.toggle('ring-aanex-orange', match);
      });
    } else if (q) {
      window.location.href = `index.html#san-pham`;
    }
  });

  // 5. Nút "+ Tư vấn" -> chọn sẵn sản phẩm và cuộn xuống form
  const serviceSelect = document.getElementById('service');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.quote-product-btn');
    if (!btn) return;
    const prod = btn.getAttribute('data-product');
    if (serviceSelect && prod) {
      serviceSelect.value = prod;
    }
    document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
  });

  // 6. Form Liên hệ
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback?.classList.remove('hidden');
    contactForm.reset();
  });
});
