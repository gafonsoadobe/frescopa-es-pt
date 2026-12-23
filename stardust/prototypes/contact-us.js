/*
 * Contact form — initial state the source form runtime computes at load: the
 * Feedback Category dropdown has no default value, so it renders with no option
 * selected (selectedIndex -1, an empty box) until the visitor picks one.
 */
(() => {
  const select = document.querySelector('#dropdown-7babd90967');
  if (select) select.selectedIndex = -1;
})();
