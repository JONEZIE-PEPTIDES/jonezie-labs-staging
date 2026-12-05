window.JONEZIE_STAGING_PREVIEW = true;
document.addEventListener('submit', event => {
 if (event.target.matches('[data-nav-search-form]')) return;
 event.preventDefault(); event.stopImmediatePropagation();
 alert('This is a design preview. No order or signup has been submitted.');
}, true);
document.addEventListener('DOMContentLoaded', () => {
 const note=document.createElement('a'); note.textContent='December preview';
 note.href='https://jonezie-peptides.github.io/jonezie-labs-staging/december-preview/#featured';
 note.style.cssText='position:fixed;bottom:8px;left:8px;z-index:100;padding:5px 9px;border:1px solid #41645d;border-radius:20px;background:#06181de8;color:#bee6d9;font:600 12px/1.4 Arial,sans-serif;text-decoration:none';
 document.body.appendChild(note);
 if(location.hash==='#featured') requestAnimationFrame(()=>{
  document.querySelector('#featured')?.scrollIntoView();
  setTimeout(()=>document.querySelector('.site-header-home')?.classList.remove('header-scrolled-away'),250);
 });
});

window.addEventListener('load', () => {
 if(location.hash==='#featured') document.querySelector('.site-header-home')?.classList.remove('header-scrolled-away');
});
