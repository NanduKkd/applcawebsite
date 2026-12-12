const menu=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.navigation');
const closeMenu=()=>{menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open navigation');navigation?.classList.remove('is-open');};
menu?.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));menu.setAttribute('aria-label',expanded?'Open navigation':'Close navigation');navigation.classList.toggle('is-open',!expanded);});
navigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
const cards=[...document.querySelectorAll('.project-card')];
const filters=[...document.querySelectorAll('[data-filter]')];
const more=document.querySelector('#show-all');
let currentFilter='All',expanded=false;
function renderWork() {
  const matching = cards.filter(card =>
    currentFilter === 'All' || card.dataset.category.split(' ').includes(currentFilter)
  );
  const visible = new Set(expanded || currentFilter !== 'All' ? matching : matching.slice(0, 6));
  cards.forEach(card => { card.hidden = !visible.has(card); });
  filters.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === currentFilter));
  });
  const counter = document.querySelector('.work-count');
  counter.textContent = `Showing ${visible.size} of ${matching.length} projects`;
  more.hidden = visible.size === matching.length;
}
filters.forEach(button=>button.addEventListener('click',()=>{currentFilter=button.dataset.filter;expanded=currentFilter!=='All';renderWork();}));
more?.addEventListener('click',()=>{expanded=true;renderWork();const next=cards[6]?.querySelector('a');next?.focus({preventScroll:true});});
const dialog=document.querySelector('.image-dialog');
const expandedImage=document.querySelector('#expanded-image');
document.querySelectorAll('.screen-open').forEach(button=>button.addEventListener('click',()=>{expandedImage.src=button.dataset.image;expandedImage.alt=button.querySelector('img').alt;document.querySelector('#image-caption').textContent=button.dataset.caption;dialog.showModal();document.body.classList.add('dialog-open');}));
document.querySelector('.image-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
dialog?.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
if(cards.length)renderWork();
