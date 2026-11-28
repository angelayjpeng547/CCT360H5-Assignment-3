const scene = document.getElementById("london-scene");
const layers = document.querySelectorAll(".layer");

let mouseX = 0;
let mouseY = 0;


function updateParallax() {
    const scrollPosition = window.scrollY;
    layers.forEach(layer => {
        const speed = Number(layer.dataset.speed);
        const moveX = mouseX * speed * 30;
        const moveY = mouseY * speed * 30;
        const scrollY = scrollPosition * speed;
        layer.style.transform =
            `translate3d(${moveX}px, ${scrollY + moveY}px, 0)`;
    });
}

window.addEventListener("scroll", updateParallax, {
    passive: true
});


const enterButton = document.getElementById("enterLondon");
enterButton.addEventListener("click", () => {
    document.querySelector(".discovery").scrollIntoView({
        behavior: "smooth"
    });
});

const streetlights = document.querySelectorAll(".hotspot");
const messageBox = document.getElementById("message-box");
const messageText = document.getElementById("message-text");
streetlights.forEach(light => {
    light.addEventListener("click", () => {
        const message = light.dataset.message;
        messageText.textContent = message;
        messageBox.classList.add("show");
    });
});

scene.addEventListener("mousemove", (event) => {
    const rect = scene.getBoundingClientRect();
    mouseX = (event.clientX - rect.left) / rect.width - 0.5;
    mouseY = (event.clientY - rect.top) / rect.height - 0.5;
    
    scene.style.setProperty(
        "--mouse-x",
        `${event.clientX - rect.left}px`
    );

    scene.style.setProperty(
        "--mouse-y",
        `${event.clientY - rect.top}px`
    );

    updateParallax();
});


const windowButton = document.getElementById("window-button");
const windowStory = document.getElementById("window-story");
windowButton.addEventListener("click", () => {
    windowStory.classList.toggle("show");
    if (windowStory.classList.contains("show")) {
        windowStory.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});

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

enterButton.addEventListener("click", () => {
    showChapter("chapter2");
});


const continueButton = document.getElementById("enterDoorSection");
continueButton.addEventListener("click", () => {
    showChapter("chapter3");
});



const door = document.getElementById("mysteryDoor");
const doorMessage = document.getElementById("doorMessage");
const nextDreamBox = document.getElementById("nextDreamBox");
door.addEventListener("click", () => {
    door.classList.toggle("open");
    if (door.classList.contains("open")) {
        doorMessage.textContent =
            "A new dream is waiting on the other side...";
        nextDreamBox.classList.add("show");
    } else {
        doorMessage.textContent =
            "Do you want to enter?";
        nextDreamBox.classList.remove("show");
    }
});

const nextChapter = document.getElementById("nextChapter");
nextChapter.addEventListener("click", () => {

    window.location.href = "index2.html";
});

// Think about other interactions. Don't change your ideas. Just think what other interactions 
// other than buttons can you add. 

