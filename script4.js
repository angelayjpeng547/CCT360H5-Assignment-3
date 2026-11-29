const invitation = document.getElementById("invitation");
const curtain = document.getElementById("curtain");

let invitationOpened = false;
invitation.addEventListener("mousemove", function(event) {

    if (invitationOpened) return;

    const rect = invitation.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const distance = Math.sqrt(
        Math.pow(mouseX - centerX, 2) +
        Math.pow(mouseY - centerY, 2)
    );

    if (distance < 180) {
        invitationOpened = true;
        invitation.classList.add("closed");
        setTimeout(function() {
            curtain.classList.add("open");
        }, 1000);
    }
});

const cards = document.querySelectorAll(".experienceCard");
cards.forEach(function(card) {
    card.addEventListener("mousemove", function(event) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 30;
        const rotateY = (x - centerX) / 30;

        card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", function() {
        card.style.transform =
            "translateY(0) rotateX(0deg) rotateY(0deg)";
    });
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

const discoverImages = document.querySelectorAll("#discover .images");
const imageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            imageObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

discoverImages.forEach(function(image, index) {
    image.style.transitionDelay = `${index * 0.5}s`;
    imageObserver.observe(image);
});

const moodInteraction = document.querySelector(".mood-interaction");
const moodResult = document.getElementById("moodResult");
const moods = [
    "Walking through Vienna's historic centre immerses you in centuries of royal opulence",
    "Vienna's elegance is savored over silver trays, porcelain cups and plush velvet seatings in historic salons.",
    "Your Austrian dream is a world of classical music.",
    "Your passion belongs to the historical homes of Mozart, Beethoven and Strauss.",
    "Polished atmosphere invites you to dress up and appreciate fine details."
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

const nextChapter = document.getElementById("nextChapter");
nextChapter.addEventListener("mouseenter", () => {
    window.location.href = "index4.html";
});

