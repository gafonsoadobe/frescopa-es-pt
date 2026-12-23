/*
 * Product listing — initial state the source block computes at load
 * (blocks/product-list-page-custom/product-list-page-custom.js): the first
 * page-size option is the base page size, 6 at <= 900px, else 12.
 */
(() => {
  const opt = document.querySelector('#select-pagesize option');
  if (!opt) return;
  const size = window.matchMedia('only screen and (max-width: 900px)').matches ? 6 : 12;
  opt.value = String(size);
  opt.textContent = `${size} Items`;
})();
