 let display = document.querySelector(".content");
 let menu=document.querySelector(".menu");
 menu.addEventListener("click",()=>{
    display.classList.toggle("none");
    console.log(menu);
});

const boxes = document.querySelectorAll(".box");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold:0.2
});

boxes.forEach(box => observer.observe(box));

const boxesWish = document.querySelectorAll(".motiv");

const observerWish = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("shows");
        } else {
            entry.target.classList.remove("shows");
        }
    });
}, {
    threshold:0.2
});

boxesWish.forEach(box => observerWish.observe(box));

const card = document.querySelectorAll(".cards");

const cardobs = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("shows");
        } else {
            entry.target.classList.remove("shows");
        }
    });
}, {
    threshold:0.2
});

card.forEach(box => cardobs.observe(box));

const recipecard = document.querySelectorAll(".recipe-card");

const recipeobs = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("shows");
        } else {
            entry.target.classList.remove("shows");
        }
    });
}, {
    threshold:0.2
});

recipecard.forEach(box => recipeobs.observe(box));

const galleryitem = document.querySelectorAll(".gallery-item");

const galleryobs = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting) {
            entry.target.classList.add("shows");
        } else {
            entry.target.classList.remove("shows");
        }
    });
}, {
    threshold:0.2
});

galleryitem.forEach(box => galleryobs.observe(box));


document.getElementById('next-btn').addEventListener('click', function() {
    const splash = document.getElementById('splash-screen');
    const main = document.getElementById('main-content');

    
    splash.style.opacity = '0';

    
    setTimeout(() => {
        splash.style.display = 'none'; 
        
        
        main.style.display = 'block';
        
        setTimeout(() => {
            main.classList.add('fade-in');
        }, 10);
    }, 800); 
});


document.getElementById('whatsapp-form').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;
    const message = document.getElementById('user-message').value;

    
    const myNumber = "918660108587"; 

    
    const finalMessage = `*Ugadi Message*%0A%0A` + 
                         `*Name:* ${name}%0A` + 
                         `*Email:* ${email}%0A` + 
                         `*Message:* ${message}`;

    const whatsappUrl = `https://wa.me/${myNumber}?text=${finalMessage}`;

    window.open(whatsappUrl, '_blank').focus();
});

const music = document.getElementById('bg-music');

function startContinuousMusic() {
    music.muted = false; 
    music.play().catch(error => {
        console.log("Waiting for user interaction to start audio...");
    });
}

document.getElementById('next-btn').addEventListener('click', function() {
    startContinuousMusic();
    
    const splash = document.getElementById('splash-screen');
    splash.style.opacity = '0';
    setTimeout(() => { splash.style.display = 'none'; }, 800);
});

document.body.addEventListener('click', startContinuousMusic, { once: true });