const entrada = document.getElementById('entrada');
const btnEntrar = document.getElementById('btn-entrar');
const conteudo = document.getElementById('conteudo');
const musica = document.getElementById('musica');
const toggleSom = document.getElementById('toggle-som');
const iconeOn = document.getElementById('icone-som-on');
const iconeOff = document.getElementById('icone-som-off');

btnEntrar.addEventListener('click', () => {
  entrada.classList.add('escondido');
  conteudo.classList.add('visivel');
  toggleSom.classList.add('visivel');
  musica.volume = 0.4;
  musica.play().catch(() => {});
});

toggleSom.addEventListener('click', () => {
  if (musica.paused) {
    musica.play();
    iconeOn.style.display = '';
    iconeOff.style.display = 'none';
  } else {
    musica.pause();
    iconeOn.style.display = 'none';
    iconeOff.style.display = '';
  }
});

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('ativo');
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));
