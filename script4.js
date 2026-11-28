const enterBtn = document.getElementById("enterBtn");
const invitation = document.getElementById("invitation");
const curtain = document.getElementById("curtain");

enterBtn.addEventListener("click", function() {
    invitation.classList.add("closed");
    setTimeout(function() {
        curtain.classList.add("open");
    }, 1000);
});

const cards = document.querySelectorAll(".experienceCard");
const extraCards = document.querySelectorAll(".extraCard");

const cardObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.5
});

cards.forEach(function(card) {
    cardObserver.observe(card);
});

const extraTriggers = document.querySelectorAll(".extra-trigger");
const extraObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            const extraCard = entry.target.nextElementSibling;
            extraCard.classList.add("extra-visible");
            extraObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

extraTriggers.forEach(function(trigger) {
    extraObserver.observe(trigger);
});


const galleryImages = document.querySelectorAll(".images");
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");


galleryImages.forEach(function(image) {
    image.addEventListener("mousemove", function(event) {
        const rect = image.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 20;
        const rotateY = (x - centerX) / 20;

        image.style.transform =
            `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    image.addEventListener("mouseleave", function() {
        image.style.transform =
            "scale(1) rotateX(0deg) rotateY(0deg)";
    });
});

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        modalImage.src = image.src;
        modal.style.display = "flex";
    });
});

closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

const moodInteraction = document.querySelector(".mood-interaction");
const moodResult = document.getElementById("moodResult");
const moods = [
    "You belong in a world of peace. ✨",
    "Elegance is your natural language. ♛",
    "Your dream is written in gold. ✨",
    "Your soul belongs in a royal palace. 👑",
    "Luxury and sophistication define your spirit. ✨"
];

let currentMood = -1;
moodInteraction.addEventListener("mouseenter", function() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * moods.length);
    } while (randomIndex === currentMood);
    currentMood = randomIndex;
    moodResult.textContent = moods[randomIndex];
});
