const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// changing taglines: edit this list
const lines = ['Dress your little legend', 'Twirl-ready frocks and gowns', 'Cool looks for little heroes', 'Big smiles come in small sizes', 'New styles for every little star'];
let n = 0;
setInterval(() => {
  $('#tag').classList.add('out');
  setTimeout(() => { $('#tag').textContent = lines[++n % lines.length]; $('#tag').classList.remove('out'); }, 350);
}, 3000);

if (!calm) {
  // floating balloons and stars
  ['✦','✦','✦','✦','✦','✦','✦','✦'].forEach((e, i) => {
    const s = document.createElement('span');
    s.className = 'fly'; s.textContent = e;
    s.style.cssText = `left:${i*13}%;font-size:${10+i%3*5}px;--d:${11+i%4*3}s;--w:-${i*2.3}s`;
    $('#sky').append(s);
  });
}

function party(x, y) {
  if (calm) return;
  for (let i = 0; i < 24; i++) {
    const s = document.createElement('span');
    s.className = 'bit'; s.textContent = ['✦','♥','★'][i % 3];
    s.style.cssText = `left:${x}px;top:${y}px;--x:${Math.random()*300-150}px;--y:${Math.random()*300-180}px`;
    document.body.append(s);
    setTimeout(() => s.remove(), 1000);
  }
}
$('#logo').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); party(r.x + r.width/2, r.y + r.height/2); };
addEventListener('load', () => setTimeout(() => $('#logo').click(), 1100));

// community link not added yet: show a message until href is filled in
const soon = $('[data-soon]');
if (soon) soon.onclick = e => {
  if (soon.getAttribute('href') !== '#') return;
  e.preventDefault();
  $('#toast').textContent = 'Community link coming soon';
  $('#toast').classList.add('on');
  setTimeout(() => $('#toast').classList.remove('on'), 2000);
};
