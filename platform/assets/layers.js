/* Plataforma Vela (demo): comportamento das camadas. O item sob o mouse (ou com foco) abre; o brilho segue o mouse. */
window.VelaLayers = function (root, sel, start) {
  if (!root) return;
  var items = Array.prototype.slice.call(root.querySelectorAll(sel));
  function set(i) {
    items.forEach(function (it, k) { it.classList.toggle('on', k === i); });
    root.classList.toggle('has-on', i >= 0);
  }
  items.forEach(function (it, k) {
    if (!it.hasAttribute('tabindex')) it.setAttribute('tabindex', '0');
    it.addEventListener('mouseenter', function () { set(k); });
    it.addEventListener('focus', function () { set(k); });
    it.addEventListener('click', function () { set(k); });
    it.addEventListener('mousemove', function (e) {
      var r = it.getBoundingClientRect();
      it.style.setProperty('--px', (e.clientX - r.left) + 'px');
      it.style.setProperty('--py', (e.clientY - r.top) + 'px');
    });
  });
  root.addEventListener('mousemove', function (e) {
    var r = root.getBoundingClientRect();
    root.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    root.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  set(start == null ? 0 : start);
};
