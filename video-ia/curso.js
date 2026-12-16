const toggle = document.querySelector('.toggle');
const menu = document.getElementById('menu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.getElementById('practice').addEventListener('click', () => {
  document.getElementById('clase').close();
  location.hash = 'estilos';
  document.querySelector('[data-art]').focus({preventScroll:true});
});
const examples = {
  pixel: 'Simplifica la silueta y marca los contornos con píxeles grandes. Separa el suelo del paisaje con una línea horizontal para que se lea la dirección de la carrera.',
  studio: 'Redondea las aristas de la cámara como si fuera un juguete de vinilo. Una luz lateral y una sombra bajo las zapatillas dan volumen al personaje.',
  neon: 'Usa una ciudad violeta al anochecer. Perfila la cámara con luz rosa y azul y lleva las líneas de la carretera hasta el horizonte.',
  comic: 'Combina tinta negra, puntos de semitono y líneas de velocidad. El estallido rojo detrás de la cámara ayuda a separar su silueta amarilla del fondo.'
};
const gallery = Array.from(document.querySelectorAll('[data-art]'));
const example = document.getElementById('example');
let selected = 0;
function selectStyle(index) {
  selected = index;
  const button = gallery[index];
  const style = button.dataset.art;
  document.getElementById('preview').className = 'frame ' + style;
  document.getElementById('art-name').textContent = button.textContent;
  document.getElementById('art-note').textContent = examples[style];
  if (!example.open) example.showModal();
  example.scrollTop = 0;
}
gallery.forEach((button, index) => button.addEventListener('click', () => selectStyle(index)));
document.getElementById('next').addEventListener('click', () => selectStyle((selected + 1) % gallery.length));
