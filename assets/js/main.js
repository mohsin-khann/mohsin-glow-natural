// scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = 'block';
    } else {
      scrollTopBtn.style.display = 'none';
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
// mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}
// Hero "Explore Now" scroll to Best Sellers
const exploreBtn = document.querySelector('.hero-btn');
const bestSellersSection = document.getElementById('best-sellers');

if (exploreBtn && bestSellersSection) {
  exploreBtn.addEventListener('click', () => {
    bestSellersSection.scrollIntoView({ behavior: 'smooth' });
  });
}
// simple front-end cart counter

// get all "Add to Cart" buttons (home + collection)
const addButtons = document.querySelectorAll('.add-btn');

// get cart count span
const cartCountSpan = document.getElementById('cart-count');

// keep count in JS
let cartCount = 0;

addButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    cartCount++;
    if (cartCountSpan) {
      cartCountSpan.textContent = cartCount;
    }
    alert('Item added to cart (demo only)');
  });
});
// Top filter dropdown toggles
document.querySelectorAll('.filter-dropdown').forEach(function(drop) {
  var btn = drop.querySelector('.filter-toggle');
  if (!btn) return;

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    drop.classList.toggle('open');
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', function () {
  document.querySelectorAll('.filter-dropdown.open').forEach(function (openDrop) {
    openDrop.classList.remove('open');
  });
});
