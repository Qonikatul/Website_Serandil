/* ==========================
   SMOOTH SCROLL
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior:"smooth"

            });

    });

});


/* ==========================
   SCROLL REVEAL
========================== */

const reveals = document.querySelectorAll("section");

function revealSection(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(sec=>{

        const top = sec.getBoundingClientRect().top;

        if(top < trigger){

            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(sec=>{

    sec.style.opacity="0";
    sec.style.transform="translateY(70px)";
    sec.style.transition=".8s ease";

});

window.addEventListener("scroll", revealSection);

revealSection();


/* ==========================
   BUTTON RIPPLE EFFECT
========================== */

const buttons = document.querySelectorAll(".btn,.download");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

circle.style.left=x+"px";
circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/* ==========================
   TIMELINE HOVER
========================== */

document.querySelectorAll(".item").forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.transform="translateY(-12px) scale(1.03)";

});

item.addEventListener("mouseleave",()=>{

item.style.transform="translateY(0) scale(1)";

});

});


/* ==========================
   BACK TO TOP
========================== */

const topBtn=document.createElement("div");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.background="#B22222";
topBtn.style.color="#fff";
topBtn.style.borderRadius="50%";
topBtn.style.display="flex";
topBtn.style.justifyContent="center";
topBtn.style.alignItems="center";
topBtn.style.cursor="pointer";
topBtn.style.fontSize="22px";
topBtn.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";
topBtn.style.transition=".3s";
topBtn.style.opacity="0";
topBtn.style.pointerEvents="none";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>350){

topBtn.style.opacity="1";
topBtn.style.pointerEvents="auto";

}else{

topBtn.style.opacity="0";
topBtn.style.pointerEvents="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};


/* ==========================
   HERO PARALLAX
========================== */

window.addEventListener("scroll",()=>{

let scroll = window.pageYOffset;

document.querySelector(".hero").style.backgroundPositionY =
scroll*0.45+"px";

});


/* ==========================
   FOOTER YEAR
========================== */

const footer = document.querySelector("footer");

const year = new Date().getFullYear();

footer.innerHTML += `<br><small style="opacity:.7;">Website Version ${year}</small>`;