
const preview=document.getElementById('image-dialog'), large=document.getElementById('large-image');
document.querySelectorAll('.project-image').forEach(button=>button.addEventListener('click',()=>{const img=button.querySelector('img');large.src=img.src;large.alt=img.alt;preview.showModal()}));
document.getElementById('close-preview').addEventListener('click',()=>preview.close());
preview.addEventListener('click',event=>{if(event.target===preview)preview.close()});
preview.addEventListener('close',()=>{large.removeAttribute('src');large.alt=''});
