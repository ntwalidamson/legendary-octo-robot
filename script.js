document.addEventListener('DOMContentLoaded', () => {
    const robotFacts = [
        "Octo-bots have 3 hearts!",
        "Did you know, octopuses can open jars?",
        "My favorite color is transparent!",
        "Beep boop, I am a robot.",
        "Error 404: Cuteness overload!",
        "My arms are for hugging... mostly.",
        "I can make a really good cup of coffee (eventually).",
        "Pancakes are my favorite fuel source.",
        "Warning: May spontaneously start dancing."
    ];

    const robotFactButton = document.getElementById('robotFactButton');
    const robotFactDisplay = document.getElementById('robotFactDisplay');

    if (robotFactButton && robotFactDisplay) {
        robotFactButton.addEventListener('click', () => {
            const randomIndex = Math.floor(Math.random() * robotFacts.length);
            robotFactDisplay.textContent = robotFacts[randomIndex];
        });
    }
});