const dreamOptions = document.querySelectorAll(".dream-option");
    const feedbackElement = document.getElementById("feedback");

    const dreamFeedback = {
        firstdream: "You have chosen the first dream, which is London. London is a wonderful choice! Your dream might reflect on facisnation of history, creativity and energy of the big city. Enjoy your journey through the capital of the United Kingdom!",
        seconddream: "You have chosen the second dream, which is Paris. Paris is a beautiful choice! It is a beautiful city known for its art, culture, and cuisine. Enjoy your journey through the capital of France!",
        thirddream: "You have chosen the third dream, which is Vienna. Vienna is an amazing city! Vienna is a historic city known for its classical music, architecture, and coffee culture. Enoy your journey through the capital of Austria!",
        fourthdream: "You have chosen the fourth dream, which is Shanghai. Shanghai is the best and exciting choice! Shanghai is a vibrant metropolis with a rich history and modern skyline. Enjoy your journey through the biggest city in China!",
        fifthdream: "You have chosen the fifth dream, which is Venice. Venice is an elegant and magical choice! Venice is a unique city built on water with a rich history and romantic atmosphere. Enjoy your journey through the capital of Veneto region in Italy!"
    }

    const thoughtInput = document.getElementById("dream-reflection-text");
    const submitThought = document.getElementById("submit-reflection");
    const thoughtFeedback = document.getElementById("thought-feedback");

    submitThought.addEventListener("click", () => {
        const userThought = thoughtInput.value.trim();
        if (userThought === "") {
            thoughtFeedback.textContent = "Please enter your thought.";
        } else {
            thoughtFeedback.textContent = "Thank you for sharing your thought!";
        }
    });
