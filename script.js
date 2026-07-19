const gallery = document.getElementById("gallery");
const galleryImage = document.getElementById("galleryImage");

const photos = [
"assets/photos/photo1.jpeg",
"assets/photos/photo2.jpeg",
"assets/photos/photo3.jpeg",
"assets/photos/photo4.jpeg",
"assets/photos/photo5.jpeg",
"assets/photos/photo6.jpeg",
"assets/photos/photo7.jpeg",
"assets/photos/photo8.jpeg",
"assets/photos/photo9.jpeg",
"assets/photos/photo10.jpeg"
];

const captions = [
"The beginning of our story ❤️",
"My favourite smile 😊",
"One beautiful memory 🌸",
"You always looked amazing ✨",
"A day I'll never forget 💖",
"My favourite person ❤️",
"Happiness captured forever 📸",
"Every picture reminds me of us 🌙",
"Thank you for these memories 💕",
"Happy Birthday Komal 🎂❤️"
];

let current=0;       
function showPhoto(){

    galleryImage.style.opacity = "0";

    setTimeout(()=>{

        galleryImage.src = photos[current];

        document.getElementById("counter").innerHTML =
(current+1)+" / "+photos.length;

document.getElementById("progressBar").style.width =
((current+1)/photos.length*100)+"%";

        document.getElementById("caption").innerText =
        captions[current];

        galleryImage.style.opacity = "1";

    },300);

}


const button = document.getElementById("startBtn");
const music = document.getElementById("bgMusic");
const hero = document.querySelector(".hero");

button.addEventListener("click", () => {

    // Play Music
    music.play();

    // Fade animation
    hero.style.transition = "1.5s";
    hero.style.opacity = "0";

    // Create Hearts
    createHearts();

    // Next screen (temporary)
    setTimeout(() => {

    hero.style.display = "none";
    gallery.style.display = "flex";
current = 0;
showPhoto();
restartSlideShow();
    current = 0;
    galleryImage.src = photos[current];
    gallery.style.display = "flex";
galleryImage.style.display = "block";

}, 1500);

});

function createHearts(){

    const container = document.querySelector(".hearts");

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="100vh";
        heart.style.fontSize=(20+Math.random()*25)+"px";
        heart.style.opacity="0.8";
        heart.style.pointerEvents="none";
        heart.style.animation="floatUp 6s linear";

        container.appendChild(heart);

        setTimeout(()=>heart.remove(),6000);

    },300);

}




document.getElementById("nextBtn").onclick=()=>{

    current++;

if(current >= photos.length){

    document.getElementById("gallery").style.display = "none";

    const cake = document.getElementById("cakeSection");

    cake.style.visibility = "visible";
    cake.style.opacity = "1";
    cake.style.display="flex";

    return;
}

showPhoto();

restartSlideShow();

}

document.getElementById("prevBtn").onclick=()=>{

current--;

if(current<0){

current=photos.length-1;

}

showPhoto();

restartSlideShow();

};



let slideShow;

function restartSlideShow(){

    clearInterval(slideShow);

    slideShow = setInterval(()=>{

        current++;

        if(current>=photos.length){

            current=0;

        }

        showPhoto();

    },4000);

}



const cake = document.getElementById("cake");

cake.onclick = () => {

    cake.style.transform = "scale(1.3) rotate(8deg)";

setTimeout(() => {
    cake.style.transform = "scale(1) rotate(0deg)";
}, 500);

setTimeout(() => {

    document.getElementById("cakeSection").style.display = "none";

    const finalSection = document.getElementById("finalSection");

    finalSection.style.display = "flex";

    setTimeout(() => {
        finalSection.style.opacity = "1";
    }, 100);

}, 3000);
};