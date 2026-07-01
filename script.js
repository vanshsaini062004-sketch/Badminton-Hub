/* ==========================================
   BADMINTON ARENA PRO
   SCRIPT.JS - PART 1
========================================== */

/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

            setTimeout(() => {

                loader.remove();

            }, 600);

        }, 1200);

    }

});


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuBtn.classList.toggle("open");

    });

}


/* ==========================================
   CLOSE MENU ON CLICK
========================================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.classList.remove("open");

    });

});


/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* ==========================================
   TYPING EFFECT
========================================== */

const typingElement = document.getElementById("typing");

const words = [

    "Champion",
    "Winner",
    "Professional",
    "Legend"

];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingAnimation() {

    if (!typingElement) return;

    let currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, letterIndex);

        letterIndex++;

        if (letterIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingAnimation, 1400);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex);

        letterIndex--;

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(

        typingAnimation,

        deleting ? 70 : 130

    );

}

typingAnimation();


/* ==========================================
   HERO IMAGE FLOAT
========================================== */

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    window.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.pageX) / 50;

        const y = (window.innerHeight / 2 - e.pageY) / 50;

        heroImage.style.transform =
            `translate(${x}px,${y}px)`;

    });

}


/* ==========================================
   BUTTON HOVER SCALE
========================================== */

document.querySelectorAll(".btn,.btn-outline")

.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});


/* ==========================================
   CONSOLE BRANDING
========================================== */

console.log(

"%c🏸 Badminton Arena Pro",

"color:#00e5ff;font-size:28px;font-weight:bold;"

);

console.log(

"%cDesigned with HTML • CSS • JavaScript",

"color:#ffffff;font-size:15px;"

);
/* ==========================================
   SCRIPT.JS - PART 2
   Counter | Scroll Reveal | Active Nav
   Back To Top | Smooth Scroll
==========================================*/


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(counter => {

        const target = parseInt(counter.getAttribute("data-target"));

        let count = 0;

        const increment = target / 150;

        function updateCounter() {

            count += increment;

            if (count < target) {

                counter.innerText = Math.floor(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target + "+";

            }

        }

        updateCounter();

    });

}


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(

".academy-card, .coach-card, .player-card, .timeline-item, .stat-box, .gallery-grid img, .testimonial-card"

);

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.classList.add("show");

        }

    });

}


/* ==========================================
   START COUNTER WHEN STATS SECTION VISIBLE
========================================== */

const statsSection = document.querySelector(".stats");

window.addEventListener("scroll", () => {

    revealOnScroll();

    if (statsSection) {

        const statsTop = statsSection.getBoundingClientRect().top;

        if (statsTop < window.innerHeight - 120) {

            startCounter();

        }

    }

});

revealOnScroll();


/* ==========================================
   ACTIVE NAVBAR LINK
========================================== */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (

            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight

        ) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ==========================================
   WINDOW RESIZE FIX
========================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        document

            .querySelector(".nav-links")

            .classList.remove("active");

    }

});


/* ==========================================
   END PART 2
========================================== */
/* ==========================================
   SCRIPT.JS - PART 3
   Gallery | Testimonials | Ripple
   Mouse Glow | Parallax Effects
========================================== */


/* ==========================================
   GALLERY IMAGE HOVER
========================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.08) rotate(2deg)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1) rotate(0deg)";

    });

});


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

document.querySelectorAll(".btn,.btn-outline").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* ==========================================
   TESTIMONIAL AUTO SLIDER
========================================== */

const testimonialContainer = document.querySelector(".testimonial-container");

if (testimonialContainer) {

    let scrollAmount = 0;

    setInterval(() => {

        const cardWidth = 370;

        scrollAmount += cardWidth;

        if (scrollAmount >= testimonialContainer.scrollWidth) {

            scrollAmount = 0;

        }

        testimonialContainer.scrollTo({

            left: scrollAmount,

            behavior: "smooth"

        });

    }, 3500);

}


/* ==========================================
   HERO PARALLAX
========================================== */

const hero = document.querySelector(".hero");

window.addEventListener("mousemove", (e) => {

    if (!hero) return;

    const moveX = (window.innerWidth / 2 - e.clientX) / 60;
    const moveY = (window.innerHeight / 2 - e.clientY) / 60;

    hero.style.backgroundPosition =
        `${moveX}px ${moveY}px`;

});


/* ==========================================
   CARD HOVER LIFT
========================================== */

const cards = document.querySelectorAll(

".academy-card,.coach-card,.player-card,.testimonial-card"

);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".35s";

        card.style.transform = "translateY(-15px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


/* ==========================================
   MOUSE GLOW EFFECT
========================================== */

const glow = document.createElement("div");

glow.id = "mouseGlow";

document.body.appendChild(glow);

glow.style.position = "fixed";
glow.style.width = "220px";
glow.style.height = "220px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle, rgba(0,229,255,.18), transparent 70%)";
glow.style.filter = "blur(25px)";
glow.style.zIndex = "0";

window.addEventListener("mousemove", (e) => {

    glow.style.left = (e.clientX - 110) + "px";
    glow.style.top = (e.clientY - 110) + "px";

});


/* ==========================================
   IMAGE FADE-IN
========================================== */

const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

images.forEach(img => {

    img.style.opacity = "0";
    img.style.transform = "translateY(30px)";
    img.style.transition = ".8s";

    imageObserver.observe(img);

});


/* ==========================================
   END OF PART 3
========================================== */
/* ==========================================
   SCRIPT.JS - PART 4
   Final Effects & Optimizations
========================================== */


/* ==========================================
   FLOATING ANIMATION
========================================== */

document.querySelectorAll(".academy-card,.coach-card,.player-card")
.forEach((card, index) => {

    card.style.animation =
        `floating 4s ease-in-out ${index * 0.25}s infinite`;

});


/* ==========================================
   CREATE FLOATING KEYFRAMES
========================================== */

const style = document.createElement("style");

style.innerHTML = `

@keyframes floating{

0%{
transform:translateY(0px);
}

50%{
transform:translateY(-10px);
}

100%{
transform:translateY(0px);
}

}

`;

document.head.appendChild(style);


/* ==========================================
   HERO BUTTON GLOW
========================================== */

const heroButtons = document.querySelectorAll(".btn,.btn-outline");

heroButtons.forEach(btn => {

    setInterval(() => {

        btn.style.boxShadow =
        "0 0 25px rgba(0,229,255,.5)";

        setTimeout(() => {

            btn.style.boxShadow = "none";

        },1000);

    },3500);

});


/* ==========================================
   PAGE VISIBILITY
========================================== */

document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        console.log("👋 Come back soon!");

    }else{

        console.log("🏸 Welcome Back!");

    }

});


/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

const progress = document.createElement("div");

progress.style.position="fixed";
progress.style.left="0";
progress.style.top="0";
progress.style.height="4px";
progress.style.width="0%";
progress.style.zIndex="99999";
progress.style.background="#00e5ff";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight=
document.documentElement.scrollHeight-window.innerHeight;

const percentage=
(window.pageYOffset/totalHeight)*100;

progress.style.width=percentage+"%";

});


/* ==========================================
   PREVENT IMAGE DRAG
========================================== */

document.querySelectorAll("img").forEach(img=>{

img.setAttribute("draggable","false");

});


/* ==========================================
   DISABLE RIGHT CLICK (OPTIONAL)
========================================== */

// Uncomment if needed
/*
document.addEventListener("contextmenu",(e)=>{
e.preventDefault();
});
*/


/* ==========================================
   RANDOM MOTIVATION
========================================== */

const quotes=[

"Practice Makes Perfect 🏸",

"Champions Never Quit 💪",

"Dream • Believe • Achieve ⭐",

"Play With Passion ❤️",

"Train Hard Win Easy 🏆"

];

setInterval(()=>{

const random=Math.floor(Math.random()*quotes.length);

console.log(quotes[random]);

},10000);


/* ==========================================
   FOOTER YEAR
========================================== */

const copy=document.querySelector(".copyright");

if(copy){

copy.innerHTML=

`© ${new Date().getFullYear()} Badminton Arena Pro.
All Rights Reserved.`;

}


/* ==========================================
   PERFORMANCE
========================================== */

window.addEventListener("load",()=>{

console.log("🚀 Website Loaded Successfully");

});


/* ==========================================
   END OF SCRIPT
========================================== */

console.log(

"%c🏸 BADMINTON ARENA PRO",

"color:#00e5ff;font-size:28px;font-weight:bold;"

);

console.log(

"%cDesigned by Vansh Saini",

"color:#ffffff;font-size:16px;"

);
