const $ = id => document.getElementById(id);
const inicio = $('inicio'), intro = $('intro'), fondo = $('fondo'), wiki = $('wiki');
let abierta = false;

function abrirWiki() {
  if (abierta) return;
  abierta = true;
  inicio.style.display = 'none';
  wiki.classList.add('visible');
  fondo.volume = 0.4; // volumen de la música: de 0 a 1
  fondo.play().catch(() => {});
}

inicio.addEventListener('click', () => {
  inicio.style.cursor = 'default';
  inicio.disabled = true;
  // Desbloquea el audio de fondo durante el clic (necesario en algunos celulares)
  fondo.muted = true;
  fondo.play().then(() => {
    if (!abierta) { fondo.pause(); fondo.currentTime = 0; }
    fondo.muted = false;
  }).catch(() => { fondo.muted = false; });
  // Si falta el mp3 o falla, abre la wiki igual
  if (intro.error) abrirWiki();
  else intro.play().catch(abrirWiki);
});

// Pestañas de Historia
const pestanas = document.querySelectorAll('.pestana');

pestanas.forEach(boton => {
  boton.addEventListener('click', () => {
    pestanas.forEach(b => {
      b.classList.toggle('activa', b === boton);
      $(b.dataset.panel).hidden = b !== boton;
    });
  });
});

intro.addEventListener('ended', abrirWiki);
intro.addEventListener('error', () => { if (inicio.disabled) abrirWiki(); });

$('sonido').addEventListener('click', e => {
  fondo.muted = !fondo.muted;
  e.target.textContent = fondo.muted ? 'Activar sonido' : 'Silenciar';
});
