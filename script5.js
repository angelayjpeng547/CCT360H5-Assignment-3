const parallaxScene = document.querySelector(".parallaxscene");
const dreamIntro = document.querySelector(".dream-intro");

window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    parallaxScene.style.backgroundPositionY = `${scrollPosition * 0.4}px`;
    dreamIntro.style.transform = `translate(-50%, calc(-50% + ${scrollPosition * 0.3}px))`;
});

const magnet = document.getElementById("magnet");

const magnetObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            magnet.classList.add("visible");
        }
    });
}, {
    threshold: 0.5
});
magnetObserver.observe(magnet);

const canal = document.getElementById("canal");
canal.addEventListener("click", (event) => {
    const ripple = document.createElement("span");
    const rect = canal.getBoundingClientRect();

    ripple.classList.add("ripple");
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;

    canal.appendChild(ripple);
    setTimeout(() => {
        ripple.remove();
    }, 1000);

});

const iceCreams = document.querySelectorAll(".icecream");
const flavourMessage = document.getElementById("flavourMessage");
iceCreams.forEach(icecream => {
    icecream.addEventListener("mouseenter", () => {
        const flavour = icecream.dataset.flavour;
        const description = icecream.dataset.description;

        flavourMessage.textContent =
            `${flavour}: ${description}`;
    });

    icecream.addEventListener("click", () => {
        iceCreams.forEach(item => {
            item.classList.remove("selected");
        });

        icecream.classList.add("selected");

        const flavour = icecream.dataset.flavour;
        const description = icecream.dataset.description;

        flavourMessage.textContent =
            `You chose ${flavour}! ${description}`;

    });

});

const nextChapter = document.getElementById("nextChapter");
nextChapter.addEventListener("mouseenter", () => {
    window.location.href = "index5.html";
});