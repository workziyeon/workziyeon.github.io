(() => {
  const header=document.querySelector('.site-header');
  const menu=document.querySelector('.menu-btn');
  const nav=document.querySelector('.nav');
  addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>8),{passive:true});
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});

  const rows=[...document.querySelectorAll('[data-preview]')];
  const previews=[...document.querySelectorAll('.preview-image')];
  const previewName=document.querySelector('[data-preview-name]');
  const previewMeta=document.querySelector('[data-preview-meta]');
  const activate=(row)=>{
    const id=row.dataset.preview;
    previews.forEach(p=>p.classList.toggle('active',p.dataset.image===id));
    if(previewName) previewName.textContent=row.dataset.name||'';
    if(previewMeta) previewMeta.textContent=row.dataset.meta||'';
  };
  rows.forEach(r=>{r.addEventListener('mouseenter',()=>activate(r));r.addEventListener('focus',()=>activate(r));});
  if(rows[0]) activate(rows[0]);

  document.querySelectorAll('.auto-rail').forEach(rail=>{
    const track=rail.querySelector('.auto-track');
    if(!track)return;
    let down=false,startX=0,base=0,current=0;
    const point=e=>e.touches?e.touches[0].clientX:e.clientX;
    const begin=e=>{down=true;startX=point(e);base=current;rail.classList.add('dragging');track.style.animation='none';track.style.transform=`translateX(${current}px)`};
    const move=e=>{if(!down)return; current=base+(point(e)-startX); track.style.transform=`translateX(${current}px)`;};
    const end=()=>{if(!down)return;down=false;rail.classList.remove('dragging');setTimeout(()=>{track.style.transform='';track.style.animation=''},30)};
    rail.addEventListener('mousedown',begin);rail.addEventListener('touchstart',begin,{passive:true});
    addEventListener('mousemove',move);rail.addEventListener('touchmove',move,{passive:true});
    addEventListener('mouseup',end);addEventListener('touchend',end);
  });

  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
