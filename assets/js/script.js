/*==========================================
        HERO PREMIUM EFFECTS
==========================================*/

// Floating Hero Image

const heroImage = document.querySelector(".hero-image");

window.addEventListener("mousemove",(e)=>{

    if(!heroImage) return;

    const x = (window.innerWidth/2 - e.clientX)/40;
    const y = (window.innerHeight/2 - e.clientY)/40;

    heroImage.style.transform =
    `translate(${x}px, ${y}px)`;

});



// Counter Animation

const counters = document.querySelectorAll(".hero-stats h3");

const runCounter = () => {

    counters.forEach(counter=>{

        const text = counter.innerText;

        if(text.includes("+")){

            const target = parseInt(text);

            let count = 0;

            const update = ()=>{

                if(count < target){

                    count++;

                    counter.innerText = count + "+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = text;

                }

            }

            update();

        }

    });

}

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            runCounter();

            observer.disconnect();

        }

    });

});

observer.observe(document.querySelector(".hero-section"));




// Ripple Effect

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.classList.add("ripple");

        const rect=this.getBoundingClientRect();

        ripple.style.left=e.clientX-rect.left+"px";

        ripple.style.top=e.clientY-rect.top+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },700);

    });

});
const testimonialSwiper = new Swiper(".testimonialSwiper",{

    loop:true,

    speed:1200,

    spaceBetween:30,

    autoplay:{

        delay:2500,

        disableOnInteraction:false,

        pauseOnMouseEnter:true

    },

    pagination:{

        el:".swiper-pagination",

        clickable:true

    },

    breakpoints:{

        320:{

            slidesPerView:1

        },

        768:{

            slidesPerView:2

        },

        1200:{

            slidesPerView:3

        }

    }

});
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 120;

            const update = () => {

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                }else{

                    counter.innerText = target.toLocaleString() + "+";

                }

            };

            update();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});
const swiper = new Swiper(".testimonialSwiper",{

    slidesPerView:2,

    spaceBetween:30,

    loop:true,

    autoplay:{
        delay:3500,
        disableOnInteraction:false
    },

    pagination:{
        el:".swiper-pagination",
        clickable:true
    },

    breakpoints:{

        0:{
            slidesPerView:1
        },

        768:{
            slidesPerView:2
        }

    }

});