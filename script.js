AOS.init();
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click',()=>{navMenu.classList.toggle('active');});

// Gallery lightbox
const galleryCards = document.querySelectorAll('#gallery .gallery-card img');
const lightbox = document.createElement('div'); lightbox.className='lightbox'; document.body.appendChild(lightbox);
galleryCards.forEach(img=>{img.addEventListener('click',()=>{lightbox.innerHTML=`<img src="${img.src}">`;lightbox.classList.add('show');});});
lightbox.addEventListener('click',()=>{lightbox.classList.remove('show');});
