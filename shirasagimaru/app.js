const weapons = {
  shuriken: {image:'w-shuriken', alt:'白鷺丸が前足ではじいた手裏剣が、弧を描いて敵の群れへ飛ぶ', text:'腰の袋から前足ではじいて投げる。刺さった手裏剣は拾って使える。'},
  kodachi: {image:'w-kodachi', alt:'小太刀をくわえた白鷺丸が、まわりの敵をまとめて斬り払う', text:'口にくわえて振る、猫に合わせた小太刀。前の敵をまとめて薙ぎ払う。'},
  horoku: {image:'w-horoku', alt:'投げた焙烙玉が敵の群れの中で爆ぜる場面', text:'導火線の火が光る焙烙玉。弧を描いて飛び、落ちた所で爆ぜる。'},
  sniper: {image:'w-sniper', alt:'丸い覗き窓の中に、遠くの屋敷の前に立つ敵が見える', text:'構えると覗き窓で遠くまで見通せる、遠目の火縄銃。'},
  lmg: {image:'w-lmg', alt:'背中の鞍の連発銃を撃ち続け、煙の向こうで敵が倒れていく', text:'筒の束が回り出してから撃ち続ける。撃つ間は反動で後ろへ押される。'},
  cannon: {image:'w-cannon', alt:'背中に大筒を載せ、足を踏ん張って構える白鷺丸', text:'足を踏ん張ってから放つ大筒。撃つと後ろへ大きく押し戻される。'}
};
const tabs = [...document.querySelectorAll('[data-weapon]')];
const weaponImage = document.querySelector('#weapon-image');
const weaponEnlarge = document.querySelector('#weapon-enlarge');
function selectWeapon(tab) {
  const w = weapons[tab.dataset.weapon];
  tabs.forEach(item => {const on = item === tab; item.setAttribute('aria-selected', String(on)); item.tabIndex = on ? 0 : -1;});
  weaponImage.src = `assets/${w.image}.webp`;
  weaponImage.alt = w.alt;
  weaponEnlarge.dataset.lightbox = weaponImage.getAttribute('src');
  weaponEnlarge.setAttribute('aria-label', `${tab.querySelector('b').textContent}のゲーム画面を拡大`);
  document.querySelector('#weapon-caption').textContent = w.text;
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectWeapon(tab));
  tab.addEventListener('keydown', e => {
    let n;
    if (['ArrowDown','ArrowRight'].includes(e.key)) n = (i + 1) % tabs.length;
    if (['ArrowUp','ArrowLeft'].includes(e.key)) n = (i + tabs.length - 1) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n === undefined) return;
    e.preventDefault(); tabs[n].focus(); selectWeapon(tabs[n]);
  });
});
const list = document.querySelector('[role="tablist"]');
const narrow = window.matchMedia('(max-width: 760px)');
const setOrientation = () => list.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
narrow.addEventListener('change', setOrientation); setOrientation();

const dialog = document.querySelector('#image-dialog');
const dialogImage = document.querySelector('#dialog-image');
document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
  dialogImage.src = button.dataset.lightbox;
  dialogImage.alt = button.querySelector('img').alt;
  dialog.showModal();
}));
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
