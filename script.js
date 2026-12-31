const $ = id => document.getElementById(id);
const TEXTS = [
  'The quick brown fox jumps over the lazy dog while the sun sets slowly behind the hills and the town grows quiet.',
  'Good habits are built one small step at a time, so start with something easy and repeat it until it feels natural.',
  'A clear mind and a tidy desk make hard work lighter, and a short walk between tasks helps more than another coffee.',
  'Maps show where the roads go, but only a trip shows what the journey feels like when the weather changes.'
];
let target = '', start = 0, timer = 0, done = false, last = -1;

function newText() {
  let i; do { i = Math.floor(Math.random() * TEXTS.length); } while (i === last && TEXTS.length > 1);
  last = i; target = TEXTS[i]; reset();
}
function reset() {
  clearInterval(timer); start = 0; done = false;
  $('typed').value = ''; $('typed').disabled = false;
  $('time').textContent = $('secs').value; $('result').textContent = '';
  paint(); $('typed').focus();
}
function paint() {
  const t = $('typed').value;
  const spans = [...target].map((ch, i) => {
    const s = document.createElement('span');
    s.textContent = ch;
    if (i < t.length) s.className = t[i] === ch ? 'ok' : 'no';
    else if (i === t.length) s.className = 'cur';
    return s;
  });
  $('prompt').replaceChildren(...spans);
}
function finish() {
  clearInterval(timer); done = true; $('typed').disabled = true;
  const t = $("typed").value, secs = Math.max(1, Math.min((Date.now() - start) / 1000, +$("secs").value));
  let right = 0; for (let i = 0; i < t.length; i++) if (t[i] === target[i]) right++;
  const wpm = Math.round(right / 5 / (secs / 60));
  const acc = t.length ? Math.round(right / t.length * 100) : 0;
  $('time').textContent = wpm + ' WPM';
  $('result').textContent = 'Accuracy ' + acc + '%. ' + right + ' correct characters of ' + t.length + ' typed in ' + Math.round(secs) + ' seconds. A word counts as 5 characters.';
}
$('typed').oninput = () => {
  if (done) return;
  if (!start) {
    start = Date.now();
    timer = setInterval(() => {
      const left = Math.ceil(+$('secs').value - (Date.now() - start) / 1000);
      $('time').textContent = Math.max(left, 0);
      if (left <= 0) finish();
    }, 200);
  }
  paint();
  if ($('typed').value.length >= target.length) finish();
};
$('again').onclick = newText; $('secs').onchange = reset;
newText();
