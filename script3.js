const scene = document.getElementById("paris-scene");
const layers = document.querySelectorAll(".layer");

let mouseX = 0;
let mouseY = 0;

const parallaxScenes = document.querySelectorAll(".parallaxscene");

parallaxScenes.forEach(scene => {
    const elements = scene.querySelectorAll("[data-speed], [data-parallax]");
    let mouseX = 0;
    let mouseY = 0;

    function updateParallax() {
        elements.forEach(element => {
            const speed = Number(
                element.dataset.speed ||
                element.dataset.parallax
            );
            const moveX = mouseX * speed * 30;
            const moveY = mouseY * speed * 30;
            element.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        });
    }

    scene.addEventListener("pointermove", event => {
        const rect = scene.getBoundingClientRect();
        mouseX = (event.clientX - rect.left) / rect.width - 0.5;
        mouseY = (event.clientY - rect.top) / rect.height - 0.5;
        updateParallax();
    });

    scene.addEventListener("pointerleave", () => {
        mouseX = 0;
        mouseY = 0;
        updateParallax();
    });
});

const enterButton = document.getElementById("enterParis");
enterButton.addEventListener("click", () => {

    showChapter("chapter2");

});


const hearts = document.querySelectorAll(".floatingheart");
const heartMessage = document.getElementById("heartMessage");
hearts.forEach(heart => {
    heart.addEventListener("mouseenter", () => {
        const message = heart.dataset.message;
        heartMessage.textContent = message;
        heartMessage.classList.add("show");
    });

    heart.addEventListener("mouseleave", () =>{
        heartMessage.classList.remove("show")
    });
});



const envelope = document.getElementById("envelope");
envelope.addEventListener("mouseenter", () =>{
    envelope.classList.add("open");
});

envelope.addEventListener("mouseleave", () =>{
    envelope.classList.remove("open");
});

const dreamFlower = document.getElementById("dreamFlower");
dreamFlower.addEventListener("mouseenter", () =>{
    document.body.classList.add("dream-mode");
})

dreamFlower.addEventListener("mouseleave", () =>{
    document.body.classList.remove("dream-mode")
})

const chapters = document.querySelectorAll(".chapter");
function showChapter(chapterId) {
    chapters.forEach(chapter => {
        chapter.classList.remove("active");
    });

    document.getElementById(chapterId).classList.add("active");
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}

const mysteryImage = document.querySelector(".images");
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            mysteryImage.classList.add("show");
            imageObserver.unobserve(mysteryImage);
        }
    });
}, {
    threshold: 0.5
});

imageObserver.observe(mysteryImage);

const nextChapter = document.getElementById("nextChapter");
nextChapter.addEventListener("mouseenter", () => {
    window.location.href = "index3.html";
});