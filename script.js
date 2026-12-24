const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("night-mode");

        if (document.body.classList.contains("night-mode")) {
            themeBtn.textContent = "Light Mode";
        } else {
            themeBtn.textContent = "Night Mode";
        }
    });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll("#productCards .card");

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active-filter");
        }
        this.classList.add("active-filter");

        const type = this.getAttribute("data-type");

        for (let k = 0; k < cards.length; k++) {
            if (type === "all" || type === cards[k].getAttribute("data-category")) {
                cards[k].style.display = "block";
            } else {
                cards[k].style.display = "none";
            }
        }
    });
}

let cartCount = 0;
let cartTotal = 0;
const addBtns = document.querySelectorAll(".add-cart-btn");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

for (let i = 0; i < addBtns.length; i++) {
    addBtns[i].addEventListener("click", function () {
        cartCount = cartCount + 1;
        cartTotal = cartTotal + Number(this.getAttribute("data-price"));
        cartCountEl.textContent = cartCount;
        cartTotalEl.textContent = cartTotal;
        this.textContent = "Added ✓";
    });
}

if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", function () {
        const code = document.getElementById("promoInput").value.toUpperCase();
        if (code === "JIHC2026") {
            cartTotal = Math.round(cartTotal * 0.8);
            cartTotalEl.textContent = cartTotal;
            applyPromoBtn.textContent = "-20% ON!";
        }
    });
}

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {
        cartCount = 0;
        cartTotal = 0;
        cartCountEl.textContent = "0";
        cartTotalEl.textContent = "0";
    });
}

const faqBtns = document.querySelectorAll(".faq-question");

for (let i = 0; i < faqBtns.length; i++) {
    faqBtns[i].addEventListener("click", function () {
        this.parentElement.classList.toggle("open-faq");
    });
}

const simDrone = document.getElementById("simDrone");
const simTarget = document.getElementById("simTarget");

if (simDrone && simTarget) {
    let x = 50;
    let y = 55;
    let tx = 78;
    let ty = 40;
    let bat = 100;
    let score = 0;
    let photos = 0;

    function moveDrone(dx, dy) {
        if (bat <= 0) return;
        x = x + dx;
        y = y + dy;

        if (x < 10) x = 10;
        if (x > 90) x = 90;
        if (y < 20) y = 20;
        if (y > 85) y = 85;

        bat = bat - 1;

        simDrone.style.left = x + "%";
        simDrone.style.top = y + "%";
        document.getElementById("simAlt").textContent = 110 - y;
        document.getElementById("simBat").textContent = bat;

        if (Math.abs(x - tx) < 10 && Math.abs(y - ty) < 10) {
            score = score + 1;
            document.getElementById("simScore").textContent = score;
            tx = Math.floor(Math.random() * 70) + 15;
            ty = Math.floor(Math.random() * 60) + 22;
            simTarget.style.left = tx + "%";
            simTarget.style.top = ty + "%";
        }
    }

    document.getElementById("btnUp").addEventListener("click", function () { moveDrone(0, -8); });
    document.getElementById("btnDown").addEventListener("click", function () { moveDrone(0, 8); });
    document.getElementById("btnLeft").addEventListener("click", function () { moveDrone(-7, 0); });
    document.getElementById("btnRight").addEventListener("click", function () { moveDrone(7, 0); });

    document.addEventListener("keydown", function (e) {
        if (e.key === "w" || e.key === "W") moveDrone(0, -8);
        if (e.key === "s" || e.key === "S") moveDrone(0, 8);
        if (e.key === "a" || e.key === "A") moveDrone(-7, 0);
        if (e.key === "d" || e.key === "D") moveDrone(7, 0);
    });

    document.getElementById("btnPhoto").addEventListener("click", function () {
        photos = photos + 1;
        document.getElementById("simPhotos").textContent = photos;
        document.getElementById("simToast").textContent = "4K Photo #" + photos + " saved!";
    });

    document.getElementById("btnHome").addEventListener("click", function () {
        x = 50;
        y = 55;
        bat = 100;
        simDrone.style.left = "50%";
        simDrone.style.top = "55%";
        document.getElementById("simBat").textContent = "100";
    });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const msg = document.getElementById("formMsg");
        msg.style.display = "block";

        if (name === "") {
            msg.style.backgroundColor = "#ffe5e5";
            msg.textContent = "Please enter your name!";
        } else {
            msg.style.backgroundColor = "#e7f7c2";
            msg.textContent = "Thank you, " + name + "! Request sent.";
            contactForm.reset();
        }
    });
}

const typingText = document.getElementById("typingText");

if (typingText) {
    const words = ["Fly Higher.", "Film in 5.1K.", "See the World.", "Own the Sky."];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            charIndex = charIndex + 1;
            typingText.textContent = currentWord.slice(0, charIndex);

            if (charIndex === currentWord.length) {
                deleting = true;
                setTimeout(typeLoop, 1500);
                return;
            }
            setTimeout(typeLoop, 100);
        } else {
            charIndex = charIndex - 1;
            typingText.textContent = currentWord.slice(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                wordIndex = wordIndex + 1;
                if (wordIndex === words.length) {
                    wordIndex = 0;
                }
            }
            setTimeout(typeLoop, 55);
        }
    }

    typeLoop();
}
