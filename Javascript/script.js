
// FEATURE 1: DARK MODE AND LIGHT MODE

const themeButton = document.getElementById("themeButton");

// Check if a theme was previously saved
if (localStorage.getItem("websiteTheme") === "light") {
    document.body.classList.add("light-mode");
}

// Update the theme button text
function updateThemeButton() {
    if (themeButton) {
        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "Dark Mode";
        } else {
            themeButton.textContent = "Light Mode";
        }
    }
}

updateThemeButton();

// Change the website theme when the button is clicked
if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("websiteTheme", "light");
        } else {
            localStorage.setItem("websiteTheme", "dark");
        }

        updateThemeButton();
    });
}


// FEATURE 2: DIGITAL CLOCK

function displayClock() {
    const clock = document.getElementById("digitalClock");

    if (clock) {
        const currentTime = new Date();

        clock.textContent = currentTime.toLocaleTimeString();
    }
}

// Update the clock every second
displayClock();
setInterval(displayClock, 1000);


// FEATURE 3: IMAGE SLIDESHOW

const slideshowImage = document.getElementById("slideshowImage");
const previousButton = document.getElementById("previousSlide");
const nextButton = document.getElementById("nextSlide");
const slideNumber = document.getElementById("slideNumber");

const slideshowImages = [
    {
        source: "images/keroni.jpg",
        description: "Portrait of Keroni Frederick"
    },
    {
        source: "images/basketball.jpg",
        description: "Basketball"
    },
    {
        source: "images/robotics.jpg",
        description: "Robotics"
    },
    {
        source: "images/photography.jpg",
        description: "Photography"
    }
];

let currentSlide = 0;

// Display the selected slideshow image
function showSlide() {
    if (slideshowImage) {
        slideshowImage.src = slideshowImages[currentSlide].source;
        slideshowImage.alt = slideshowImages[currentSlide].description;

        slideNumber.textContent =
            "Image " + (currentSlide + 1) +
            " of " + slideshowImages.length;
    }
}

// Display the previous image
if (previousButton) {
    previousButton.addEventListener("click", function () {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slideshowImages.length - 1;
        }

        showSlide();
    });
}

// Display the next image
if (nextButton) {
    nextButton.addEventListener("click", function () {
        currentSlide++;

        if (currentSlide >= slideshowImages.length) {
            currentSlide = 0;
        }

        showSlide();
    });
}


// FEATURE 4: PORTFOLIO SEARCH

const portfolioSearch = document.getElementById("portfolioSearch");

if (portfolioSearch) {
    portfolioSearch.addEventListener("input", function () {
        const searchValue = portfolioSearch.value.toLowerCase();

        const projectCards = document.querySelectorAll(".project-card");

        let visibleCards = 0;

        projectCards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchValue)) {
                card.style.display = "block";
                visibleCards++;
            } else {
                card.style.display = "none";
            }
        });

        // Update the search message
        const searchMessage = document.getElementById("searchMessage");
        const noResults = document.getElementById("noResults");

        searchMessage.textContent =
            "Found " + visibleCards + " matching portfolio item(s).";

        if (visibleCards === 0) {
            noResults.hidden = false;
        } else {
            noResults.hidden = true;
        }
    });
}


// FEATURE 5: CONTACT FORM CHARACTER COUNTER

const messageBox = document.getElementById("message");
const characterCount = document.getElementById("characterCount");

if (messageBox && characterCount) {

    messageBox.addEventListener("input", function () {
        const charactersUsed = messageBox.value.length;
        const maximumCharacters = 300;

        characterCount.textContent =
            charactersUsed + " / " + maximumCharacters + " characters";
    });

}
