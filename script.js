// 予約ボタン:デモサイトなので、予約ページには移動せず、お知らせを表示するだけ
const modal = document.getElementById('demo-modal');
const closeBtn = modal.querySelector('.modal__close');
let lastFocus = null;

document.querySelectorAll('.js-demo').forEach((btn) => {
  btn.addEventListener('click', () => {
    lastFocus = btn;
    modal.hidden = false;
    closeBtn.focus();
  });
});

function closeModal() {
  modal.hidden = true;
  if (lastFocus) lastFocus.focus();
}
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

// よくある質問:「もっと見る」で残りの質問を表示
const moreBtn = document.querySelector('.more-btn');
const moreArea = document.getElementById('faq-more');
moreBtn.addEventListener('click', () => {
  const open = moreBtn.getAttribute('aria-expanded') === 'true';
  moreArea.hidden = open;
  moreBtn.setAttribute('aria-expanded', String(!open));
  moreBtn.firstChild.textContent = open ? 'よくある質問をもっと見る' : '閉じる';
});
