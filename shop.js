// In a real shop's site these buttons open WhatsApp with the shop's own number.
const box=document.createElement('div');box.className='say';box.setAttribute('role','status');document.body.append(box);let timer;
document.addEventListener('click',e=>{const b=e.target.closest('[data-wa]');if(!b)return;box.textContent='On your site, this opens WhatsApp with your number'+(b.dataset.wa?' and this message: “'+b.dataset.wa+'”':'.');box.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>box.classList.remove('on'),4500)});
