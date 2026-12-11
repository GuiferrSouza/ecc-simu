function update() {
  const L = +$('l').value;
  const P = +$('p').value;
  const H = +$('h').value;
  const D = calculateDeflection(L, P, H);

  $('lo').textContent = fmt(L) + ' m';
  $('po').textContent = P + ' kN';
  $('ho').textContent = H + ' cm';
  $('result').textContent = 'Flecha teórica: ' + fmt(D, 2) + ' mm';
  $('drawing').innerHTML = buildDrawing(L, P, H, D);
}

function restart() {
  $('l').value = 3;
  $('p').value = 5;
  $('h').value = 20;
  update();
}

async function toggleFullScreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) {
    alert('Tela cheia indisponível neste navegador. Gire o tablet na horizontal.');
  }
}

['l', 'p', 'h'].forEach(id => $(id).addEventListener('input', update));
$('reset').onclick = restart;
$('full').onclick = toggleFullScreen;

update();
