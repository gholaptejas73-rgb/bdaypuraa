/* =====================================
   BIRTHDAY WEBSITE JAVASCRIPT
===================================== */


/* LOGIN SYSTEM */

const loginForm = document.getElementById("loginForm");

const loginPage = document.getElementById("loginPage");

const birthdayPage = document.getElementById("birthdayPage");

const loginError = document.getElementById("loginError");

const userId = document.getElementById("userId");

const password = document.getElementById("password");


const CORRECT_ID = "PURAAA";

const CORRECT_PASSWORD = "LADU0106";


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (
        userId.value.trim() === CORRECT_ID &&
        password.value === CORRECT_PASSWORD
    ) {

        loginPage.style.display = "none";

        birthdayPage.style.display = "block";

        loginError.textContent = "";

        // Start old background music
        oldMusic.play().catch(() => {
            console.log("Click music button to play background music.");
        });

    } else {

        loginError.textContent = "Incorrect ID or Password! Try Again ❤️";

    }

});


/* =====================================
   BACKGROUND MUSIC SYSTEM
===================================== */


const oldMusic = document.getElementById("birthdayMusic");

const musicBtn = document.getElementById("musicBtn");


let currentPhotoMusic = null;

let currentButton = null;

let photoMusicActive = false;


// Background Music Button

musicBtn.addEventListener("click", function() {

    if (photoMusicActive) {

        if (currentPhotoMusic) {
            currentPhotoMusic.pause();
            currentPhotoMusic.currentTime = 0;
        }

        if (currentButton) {
            currentButton.textContent = "🎵 Play Music";
        }

        currentPhotoMusic = null;

        currentButton = null;

        photoMusicActive = false;

    }

    if (oldMusic.paused) {

        oldMusic.play().then(() => {

            musicBtn.textContent = "⏸ Pause Background Music";

        }).catch(() => {

            musicBtn.textContent = "▶ Play Background Music";

        });

    } else {

        oldMusic.pause();

        musicBtn.textContent = "▶ Play Background Music";

    }

});


/* =====================================
   20 PHOTO MUSIC SYSTEM
===================================== */


const photoMusicButtons = document.querySelectorAll(".photoMusicBtn");


photoMusicButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const musicPath = this.dataset.music;


        // If same photo music is clicked again

        if (currentButton === this && currentPhotoMusic) {

            currentPhotoMusic.pause();

            currentPhotoMusic.currentTime = 0;

            currentPhotoMusic = null;

            currentButton.textContent = "🎵 Play Music";

            currentButton = null;

            photoMusicActive = false;

            // Restart old background music
            oldMusic.play().catch(() => {});

            musicBtn.textContent = "⏸ Pause Background Music";

            return;

        }


        // Stop previous photo music

        if (currentPhotoMusic) {

            currentPhotoMusic.pause();

            currentPhotoMusic.currentTime = 0;

        }


        // Reset previous button

        if (currentButton) {

            currentButton.textContent = "🎵 Play Music";

        }


        // Stop old background music

        oldMusic.pause();

        musicBtn.textContent = "▶ Play Background Music";


        // Create new photo music

        const newMusic = new Audio(musicPath);

        currentPhotoMusic = newMusic;

        currentButton = this;

        photoMusicActive = true;


        // Play selected photo music

        newMusic.play().then(() => {

            this.textContent = "⏸ Stop Music";

        }).catch(error => {

            console.log("Music could not play:", error);

            this.textContent = "🎵 Play Music";

            currentPhotoMusic = null;

            currentButton = null;

            photoMusicActive = false;

            // Resume old music if new music fails
            oldMusic.play().catch(() => {});

            musicBtn.textContent = "⏸ Pause Background Music";

        });


        // When photo music ends

        newMusic.addEventListener("ended", function() {

            if (currentPhotoMusic !== newMusic) return;

            currentPhotoMusic = null;

            currentButton.textContent = "🎵 Play Music";

            currentButton = null;

            photoMusicActive = false;


            // Restart old background music

            oldMusic.play().catch(() => {});

            musicBtn.textContent = "⏸ Pause Background Music";

        });

    });

});


/* =====================================
   VIDEO MUSIC CONTROL
===================================== */


const videos = document.querySelectorAll("video");


videos.forEach(function(video) {

    video.addEventListener("play", function() {

        // Stop old background music

        oldMusic.pause();

        musicBtn.textContent = "▶ Play Background Music";


        // Stop photo music

        if (currentPhotoMusic) {

            currentPhotoMusic.pause();

            currentPhotoMusic.currentTime = 0;

        }

        if (currentButton) {

            currentButton.textContent = "🎵 Play Music";

        }

        currentPhotoMusic = null;

        currentButton = null;

        photoMusicActive = false;

    });

});


/* =====================================
   SURPRISE BUTTON
===================================== */


const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");


surpriseBtn.addEventListener("click", function() {

    surpriseMessage.style.display = "block";

    surpriseBtn.textContent = "Surprise Opened ❤️";

    surpriseBtn.disabled = true;

    createConfetti();

});


/* =====================================
   CONFETTI ANIMATION
===================================== */


function createConfetti() {

    const colors = [
        "#ff6b9d",
        "#ffd166",
        "#9b5de5",
        "#00bbf9",
        "#00f5d4"
    ];


    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.width = "10px";

        confetti.style.height = "10px";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.borderRadius = "50%";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";


        document.body.appendChild(confetti);


        const animation = confetti.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },

                {
                    transform:
                        `translateY(${window.innerHeight + 50}px) rotate(720deg)`,
                    opacity: 0
                }

            ],

            {
                duration: 2000 + Math.random() * 2000,
                easing: "ease-out"
            }

        );


        animation.onfinish = function() {

            confetti.remove();

        };

    }

}


/* =====================================
   IMAGE ERROR HANDLING
===================================== */


const images = document.querySelectorAll(".memory-item img");


images.forEach(function(image) {

    image.addEventListener("error", function() {

        this.alt = "Please add the correct photo file.";

    });

});


/* =====================================
   END OF SCRIPT
===================================== */