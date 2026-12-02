
const opening = document.querySelector('.opening');
const mark = document.querySelector('[data-wordmark]');
const roster = document.querySelector('.roster');
const lineup = document.querySelector('.suspect-section');
const suspects = [...roster.querySelectorAll('.suspect')];
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let nearestSuspect;

function showWordmark() {
  if (mark.naturalWidth) mark.parentElement.classList.add('has-art');
}

mark.addEventListener('load', showWordmark);
if (mark.complete) showWordmark();

function highlight(suspect) {
  if (nearestSuspect === suspect) return;
  nearestSuspect?.classList.remove('is-near');
  suspect?.classList.add('is-near');
  nearestSuspect = suspect;
}

lineup.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType === 'touch') return;
  const card = event.target.closest('.suspect');
  if (card) {
    highlight(card);
    selectSuspect(card);
    return;
  }
  let closest;
  let threshold = 28;
  for (const suspect of suspects) {
    const { left, right, top, bottom } = suspect.getBoundingClientRect();
    const distance = Math.hypot(
      Math.max(left - event.clientX, 0, event.clientX - right),
      Math.max(top - event.clientY, 0, event.clientY - bottom)
    );
    if (distance < threshold) {
      threshold = distance;
      closest = suspect;
    }
  }
  highlight(closest);
  if (closest) selectSuspect(closest);
});

lineup.addEventListener('pointerleave', () => highlight());

opening.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
  const bounds = opening.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  opening.style.setProperty('--scene-x', `${x * -18}px`);
  opening.style.setProperty('--scene-y', `${y * -14}px`);
});

opening.addEventListener('pointerleave', () => {
  opening.style.removeProperty('--scene-x');
  opening.style.removeProperty('--scene-y');
});

const dossierList = document.querySelector('.dossiers');
const records = new Map(suspects.map(card => [card, document.getElementById(card.hash.slice(1))]));
let selectedSuspect;

function selectSuspect(card) {
  if (selectedSuspect === card) return;
  if (selectedSuspect) {
    selectedSuspect.removeAttribute('aria-current');
    records.get(selectedSuspect).classList.remove('is-current');
  }
  card.setAttribute('aria-current', 'true');
  records.get(card).classList.add('is-current');
  selectedSuspect = card;
}

function selectFromHash() {
  const linkedSuspect = suspects.find(card => card.hash === location.hash);
  if (linkedSuspect) selectSuspect(linkedSuspect);
}

roster.addEventListener('focusin', event => {
  const card = event.target.closest('.suspect');
  if (card) selectSuspect(card);
});
roster.addEventListener('click', event => {
  const card = event.target.closest('.suspect');
  if (card) selectSuspect(card);
});
window.addEventListener('hashchange', selectFromHash);
selectFromHash();
if (!selectedSuspect) selectSuspect(suspects[0]);
dossierList.setAttribute('data-interactive', '');
