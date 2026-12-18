// ============================================
// THE LAST CHAPTER - PREMIUM MAIN JAVASCRIPT
// ============================================


// 1. CINEMATIC OPENING

const enterButton = document.getElementById("enterButton");
const openingScreen = document.querySelector(".opening-screen");
const homeScreen = document.getElementById("homeScreen");

if (enterButton) {
    enterButton.addEventListener("click", function () {

        openingScreen.style.transition = "opacity 1s ease";
        openingScreen.style.opacity = "0";

        setTimeout(() => {
            openingScreen.style.display = "none";
            homeScreen.style.display = "block";
            document.body.style.overflowY = "auto";
        }, 1000);

    });
}


// 2. EXPLORE THE JOURNEY

const exploreButton = document.getElementById("exploreButton");

if (exploreButton) {
    exploreButton.addEventListener("click", () => {
        document.getElementById("ourStory").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ============================================
// 3. TEN SENIORS DATABASE
// ============================================

const seniors = [

    {
        name: "Abhishek Gupta",
        nickname: "THE ORIGINAL LEGEND",
        description: "A personality that made ordinary college days extraordinary.",
        funny: "The one who could turn even the most boring day into a comedy show.",
        memory: "The endless conversations, random laughter and those unforgettable college moments.",
        letter: "Some people become memories. Some become a part of our story. You will always be one of those people. Thank you for everything. This isn't goodbye.",
        image: "images/seniors/abhishek.jpeg"
    },

    {
        name: "Saswat Mohanty",
        nickname: "THE UNFORGETTABLE ONE",
        description: "Someone whose presence always made a difference.",
        funny: "Always had something unexpected waiting around the corner.",
        memory: "Every little moment spent together became something worth remembering.",
        letter: "The best people leave the most beautiful memories. Wherever life takes you, never forget the people who will always cheer for you.",
        image: "images/seniors/saswat.jpeg"
    },

    {
        name: "Rati Ranjan Panda",
        nickname: "THE VIBE CREATOR",
        description: "The energy, laughter and unforgettable moments.",
        funny: "The official department of entertainment and unexpected drama.",
        memory: "Those crazy gatherings, random jokes and moments when everyone laughed together.",
        letter: "Thank you for bringing happiness wherever you went. Life will take us in different directions, but these memories will always connect us.",
        image: "images/seniors/rati.jpeg"
    },

    {
        name: "Aman Sharma",
        nickname: "THE GAME CHANGER",
        description: "A person who made this journey more meaningful.",
        funny: "The master of doing things in their own completely different way.",
        memory: "The little conversations and big moments that made this journey special.",
        letter: "Some bonds never need a reason to stay. You have been an important part of our journey, and we hope your next chapter is extraordinary.",
        image: "images/seniors/aman.jpeg"
    },

    {
        name: "Pratyush Panda",
        nickname: "THE MASTERPIECE",
        description: "One of those people who made college feel like home.",
        funny: "A walking combination of talent, madness and unlimited entertainment.",
        memory: "The celebrations, adventures and countless moments that we wish could happen again.",
        letter: "Distance changes nothing when memories remain. Thank you for making these years feel like home. We will miss you.",
        image: "images/seniors/pratyush.jpeg"
    },

    {
        name: "Rajesh Parida",
        nickname: "THE ALL ROUNDER",
        description: "A little madness, a lot of memories and a beautiful personality.",
        funny: "The person who somehow manages to be everywhere and do everything.",
        memory: "Every gathering became more interesting whenever you were around.",
        letter: "You have given us memories that no photograph can completely capture. Keep smiling, keep achieving and never change.",
        image: "images/seniors/rajesh.jpeg"
    },

    {
        name: "Aditya Mahato",
        nickname: "THE EXPLORER",
        description: "Always bringing a different story and a different adventure.",
        funny: "Probably already planning the next adventure while everyone else is still thinking.",
        memory: "The adventures, unexpected plans and stories that made every day different.",
        letter: "May your next chapter be even more beautiful. The journey ahead is yours to explore, and we cannot wait to see you shine.",

        image: "images/seniors/aditya.jpeg"
    },

    {
        name: "Deepak Bhagat",
        nickname: "THE CHARMING SOUL",
        description: "Someone who made every gathering more special.",
        funny: "The person whose presence automatically upgrades the atmosphere.",
        memory: "The smiles, conversations and unforgettable moments shared together.",
        letter: "You will always have a special place in our story. Thank you for being exactly who you are.",
        image: "images/seniors/deepak.jpeg"

    },

    {
        name: "Anuj Jagdev",
        nickname: "THE INSPIRATION",
        description: "A personality worth remembering and a journey worth celebrating.",
        funny: "The one who makes everything look easy, even when it definitely isn't.",
        memory: "The lessons, laughter and beautiful moments we got to share.",
        letter: "Keep inspiring people wherever life takes you. We are lucky to have been a part of your journey.",
        image: "images/seniors/anuj.jpeg"
    },

    {
        name: "Humshika Rajguru Mohapatra",
        nickname: "FOREVER LEGEND",
        description: "One final name, but a thousand reasons to remember.",
        funny: "The legendary character who deserves an entire season of their own.",
        memory: "One last collection of memories that we wish could last forever.",
        letter: "This isn't goodbye. It's just another chapter. No matter where life takes us, you will always be a part of our story.",
        image: "images/seniors/humshika.jpeg"
    }


];


// ============================================
// 4. GENERATE SENIOR CARDS
// ============================================

const legendsGrid = document.getElementById("legendsGrid");

if (legendsGrid) {

    legendsGrid.innerHTML = "";

    seniors.forEach((senior, index) => {

        const card = document.createElement("div");

        card.className = "legend-card";

        card.innerHTML = `

            <div class="legend-image premium-legend-image">
                <span>${String(index + 1).padStart(2, "0")}</span>
                <div class="card-image-caption">A LEGACY IN THE MAKING</div>
            </div>

            <div class="legend-info">

                <span class="legend-number">
                    LEGEND NO. ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${senior.name}</h3>

                <p>${senior.nickname}</p>

                <span class="legend-arrow">↗</span>

            </div>

        `;

        card.addEventListener("click", () => {
            openProfile(index);
        });

        legendsGrid.appendChild(card);

    });

}


// ============================================
// 5. PREMIUM PROFILE MODAL
// ============================================

const profileModal = document.getElementById("profileModal");

let currentSeniorIndex = 0;


// Create new profile design inside existing modal

if (profileModal) {

    profileModal.innerHTML = `

        <button class="premium-close" id="premiumClose">×</button>

        <div class="premium-profile">

            <div class="profile-left">

                <div class="profile-photo-placeholder">

    <img
        id="profileSeniorImage"
        src=""
        alt="Senior Photograph"
    >

    <span class="profile-photo-number" id="profilePhotoNumber">01</span>

</div>

                <div class="profile-photo-bottom">
                    THE LAST CHAPTER · 2026
                </div>

            </div>


            <div class="profile-right">

                <p class="profile-eyebrow" id="profileNumber">
                    LEGEND NO. 01
                </p>

                <h2 id="profileName">SENIOR ONE</h2>

                <p class="profile-nickname" id="profileNickname">
                    THE ORIGINAL LEGEND
                </p>

                <div class="profile-line"></div>

                <p class="profile-description" id="profileDescription"></p>


                <div class="profile-detail">

                    <span>THE FUN SIDE</span>

                    <p id="profileFunny"></p>

                </div>


                <div class="profile-detail">

                    <span>UNFORGETTABLE MEMORIES</span>

                    <p id="profileMemory"></p>

                </div>


                <div class="profile-letter">

                    <span>A LETTER FOR YOU</span>

                    <p id="profileLetter"></p>

                </div>


                <div class="profile-navigation">

                    <button id="previousSenior">← PREVIOUS</button>

                    <span id="profileCounter">01 / 10</span>

                    <button id="nextSenior">NEXT →</button>

                </div>

            </div>

        </div>

    `;

}


// ============================================
// 6. OPEN PROFILE
// ============================================

function openProfile(index) {

    currentSeniorIndex = index;

    const senior = seniors[index];
    const seniorImage = document.getElementById("profileSeniorImage");

if (seniorImage) {
    seniorImage.src = senior.image;
    seniorImage.alt = senior.name;
}

    document.getElementById("profileNumber").textContent =
        "LEGEND NO. " + String(index + 1).padStart(2, "0");

    document.getElementById("profilePhotoNumber").textContent =
        String(index + 1).padStart(2, "0");

    document.getElementById("profileName").textContent =
        senior.name;

    document.getElementById("profileNickname").textContent =
        senior.nickname;

    document.getElementById("profileDescription").textContent =
        senior.description;

    document.getElementById("profileFunny").textContent =
        senior.funny;

    document.getElementById("profileMemory").textContent =
        senior.memory;

    document.getElementById("profileLetter").textContent =
        senior.letter;

    document.getElementById("profileCounter").textContent =
        String(index + 1).padStart(2, "0") + " / 10";

    profileModal.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ============================================
// 7. NEXT AND PREVIOUS NAVIGATION
// ============================================

document.addEventListener("click", function (event) {

    if (event.target.id === "nextSenior") {

        currentSeniorIndex++;

        if (currentSeniorIndex >= seniors.length) {
            currentSeniorIndex = 0;
        }

        openProfile(currentSeniorIndex);

    }


    if (event.target.id === "previousSenior") {

        currentSeniorIndex--;

        if (currentSeniorIndex < 0) {
            currentSeniorIndex = seniors.length - 1;
        }

        openProfile(currentSeniorIndex);

    }

});


// ============================================
// 8. CLOSE PROFILE
// ============================================

function closeProfile() {

    if (profileModal) {
        profileModal.classList.remove("active");
    }

    document.body.style.overflowY = "auto";

}


document.addEventListener("click", function (event) {

    if (event.target.id === "premiumClose") {
        closeProfile();
    }

    if (event.target === profileModal) {
        closeProfile();
    }

});


// ============================================
// 9. KEYBOARD NAVIGATION
// ============================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeProfile();
        closeMemoryLightbox();
    }

    if (profileModal && profileModal.classList.contains("active")) {

        if (event.key === "ArrowRight") {
            currentSeniorIndex = (currentSeniorIndex + 1) % seniors.length;
            openProfile(currentSeniorIndex);
        }

        if (event.key === "ArrowLeft") {
            currentSeniorIndex = (currentSeniorIndex - 1 + seniors.length) % seniors.length;
            openProfile(currentSeniorIndex);
        }

    }

});


// ============================================
// 10. MEMORY VAULT FILTER
// ============================================

const vaultCards = document.querySelectorAll(".memory-card");
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        vaultCards.forEach(card => {

            const category = card.dataset.category;

            if (selectedFilter === "all" || category === selectedFilter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// ============================================
// 11. MEMORY LIGHTBOX
// ============================================

// ============================================
// MEMORY VAULT LIGHTBOX
// ============================================
const memoryCards = document.querySelectorAll(".memory-card");

const memoryLightbox = document.getElementById("memoryLightbox");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxClose = document.getElementById("lightboxClose");

console.log("Memory cards found:", memoryCards.length);
console.log("Lightbox found:", memoryLightbox);
console.log("Lightbox media found:", lightboxMedia);

memoryCards.forEach(card => {

    card.addEventListener("click", function(event) {

        const image = card.querySelector("img");
        const video = card.querySelector("video");

        lightboxTitle.textContent = card.dataset.title || "A MEMORY";

        // Clear previous content
        lightboxMedia.innerHTML = "";

        // VIDEO
        if (video) {

            const fullVideo = document.createElement("video");

            fullVideo.src = video.src;
            fullVideo.controls = true;
            fullVideo.muted = false;
            fullVideo.autoplay = true;
            fullVideo.loop = true;
            fullVideo.playsInline = true;

            fullVideo.style.width = "100%";
            fullVideo.style.maxHeight = "75vh";
            fullVideo.style.objectFit = "contain";

            lightboxMedia.appendChild(fullVideo);

            memoryLightbox.classList.add("active");

            fullVideo.play().catch(() => {
                console.log("Press play to start the video.");
            });

        }

        // PHOTO
        else if (image) {

            const fullImage = document.createElement("img");

            fullImage.src = image.src;
            fullImage.alt = image.alt;

            fullImage.style.width = "100%";
            fullImage.style.height = "100%";
            fullImage.style.objectFit = "contain";

            lightboxMedia.appendChild(fullImage);

            memoryLightbox.classList.add("active");

        }

        // EMPTY MEMORY
        else {

            lightboxMedia.textContent = "YOUR MEMORY WILL APPEAR HERE";
            memoryLightbox.classList.add("active");

        }

    });

});


// CLOSE LIGHTBOX

function closeMemoryLightbox() {

    memoryLightbox.classList.remove("active");

    const video = lightboxMedia.querySelector("video");

    if (video) {
        video.pause();
    }

    lightboxMedia.innerHTML = "YOUR MEMORY WILL APPEAR HERE";

}


lightboxClose.addEventListener("click", closeMemoryLightbox);


memoryLightbox.addEventListener("click", function(event) {

    if (event.target === memoryLightbox) {
        closeMemoryLightbox();
    }

});



// ============================================
// THE LAST CHAPTER - END
// ============================================
// =====================================
// FINAL FAREWELL ANIMATION
// =====================================

const farewellSection = document.getElementById("farewell");

const farewellObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                farewellSection.classList.add("revealed");
            }

        });

    },
    {
        threshold: 0.25
    }
);

if (farewellSection) {
    farewellObserver.observe(farewellSection);
}


// REPLAY THE JOURNEY

const replayButton = document.getElementById("replayButton");

if (replayButton) {

    replayButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}