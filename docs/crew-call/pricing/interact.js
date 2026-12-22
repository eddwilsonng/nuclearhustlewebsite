document.querySelector('#controls').hidden=new URLSearchParams(location.search).has('solo');
document.addEventListener('click',e=>{
 const btn=e.target.closest('.choices button');
 if(!btn)return;
 const paper=btn.closest('.paper');
 const standard=btn===btn.parentNode.firstElementChild;
 paper.classList.toggle('standard',standard);
 const channels=paper.querySelector('.channels');
 channels.firstElementChild.textContent=standard?'State page':'Homepage spotlight';
 channels.lastElementChild.textContent=standard?'Role page':'Monday digest';
 for(const item of btn.parentNode.children)item.setAttribute('aria-pressed',item===btn);
 paper.nextElementSibling.textContent=standard?'Standard · Newer jobs appear above yours.':'Featured · Pinned, plus homepage and email placement.';
});
document.addEventListener('input',e=>{
 if(e.target.id!=='start')return;
 const day=Number(e.target.value);
 document.querySelector('output').textContent='Days '+day+'–'+(day+29);
 document.querySelector('.promo i').style.marginLeft=(day-1)*100/60+'%';
});
document.addEventListener('click',e=>{if(e.target.closest('.proto-picker button'))window.scrollTo(0,0)});
