// Referencia elementos del DOM
const card = document.getElementById('card');
const entryP = document.getElementById('entry_p');
const entryK = document.getElementById('entry_k');
const elProb = document.getElementById('res_prob');
const elEsp = document.getElementById('res_esp');
const cardA = document.getElementById('card_a');
const cardB = document.getElementById('card_b');
const dot = document.getElementById('dot');
const statusTxt = document.getElementById('status_txt');

// Actualiza el mensaje e indicador de estado
function setStatus(msg, state = 'idle') {
  statusTxt.textContent = msg;
  dot.className = 'status-dot';
  statusTxt.classList.remove('status-error');

  if (state === 'ok') {
    dot.classList.add('active');
  } else if (state === 'error') {
    dot.classList.add('error');
    statusTxt.classList.add('status-error');
  }
}

// Ejecuta animación de error en la tarjeta
function shakeCard() {
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
}

// Valida datos y calcular distribución geométrica
function calcular() {
  const pRaw = entryP.value.trim();
  const kRaw = entryK.value.trim();

  if (pRaw === '' || kRaw === '') {
    shakeCard();
    setStatus('Ingresa ambos valores.', 'error');
    return;
  }

  const pPorc = Number(pRaw);
  const k = Number(kRaw);

  if (Number.isNaN(pPorc) || pPorc <= 0 || pPorc >= 100) {
    shakeCard();
    setStatus('El porcentaje debe estar entre 0.1 y 99.9.', 'error');
    return;
  }

  if (!Number.isInteger(k) || k < 0) {
    shakeCard();
    setStatus('k debe ser un número entero no negativo.', 'error');
    return;
  }

  const p = pPorc / 100;
  const q = 1 - p;
  const prob = Math.pow(q, k) * p;
  const esp = q / p;

  elProb.classList.remove('pop', 'placeholder');
  elEsp.classList.remove('pop', 'placeholder');
  void elProb.offsetWidth;
  void elEsp.offsetWidth;

  elProb.textContent = `${prob.toFixed(6)} (${(prob * 100).toFixed(4)}%)`;
  elEsp.textContent = `${esp.toFixed(2)} personas`;

  elProb.classList.add('pop');
  elEsp.classList.add('pop');

  cardA.classList.add('filled');
  cardB.classList.add('filled');
  setStatus('Cálculo completado.', 'ok');
}

// Limpia los campos y reinicia la vista
function limpiar() {
  entryP.value = '';
  entryK.value = '';

  elProb.textContent = '—';
  elEsp.textContent = '—';
  elProb.className = 'result-value placeholder';
  elEsp.className = 'result-value placeholder';

  cardA.classList.remove('filled');
  cardB.classList.remove('filled');
  setStatus('Esperando datos…', 'idle');
}

// Registra eventos de botones y tecla Enter
document.getElementById('btn_calc').addEventListener('click', calcular);
document.getElementById('btn_clear').addEventListener('click', limpiar);

[entryP, entryK].forEach((input) => {
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calcular();
  });
});
