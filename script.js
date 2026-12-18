
/* ============================================
   SEMBARUTHI BIRTHDAY WEBSITE
   ROMANTIC CINEMATIC EXPERIENCE
============================================ */


/* ============================================
   1. PASSWORD
============================================ */

const correctPassword = "SHABU";

function unlock() {
  const passwordInput = document.getElementById("passwordInput");
  const entered = passwordInput.value;
  const error = document.getElementById("passwordError");

  if (entered !== correctPassword) {
    error.textContent = "Incorrect password. Try again ❤️";
    passwordInput.value = "";
    return;
  }

  error.textContent = "";

  const lockScreen = document.getElementById("lockScreen");
  lockScreen.style.opacity = "0";

  setTimeout(() => {
    lockScreen.style.display = "none";
    startLoading();
  }, 900);
}


/* ============================================
   2. LOADING ANIMATION
============================================ */

function startLoading() {
  const screen = document.getElementById("loadingScreen");
  const fill = document.getElementById("loadingFill");
  const percent = document.getElementById("loadingPercent");

  screen.style.display = "flex";

  let progress = 0;

  const timer = setInterval(() => {
    progress++;

    fill.style.width = progress + "%";
    percent.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(timer);

      setTimeout(() => {
        screen.style.opacity = "0";

        setTimeout(() => {
          screen.style.display = "none";

          const website = document.getElementById("website");
          website.style.display = "block";

          setTimeout(() => {
            website.style.opacity = "1";

            createParticles();
            createRosePetals();
            revealElements();
            setup3DTilt();
            setupHeroParallax();

            const music = document.getElementById("bgMusic");

            if (music) {
              music.play().catch(() => {
                const button = document.getElementById("musicButton");
                if (button) button.textContent = "♪";
              });
            }

          }, 100);

        }, 900);

      }, 500);
    }

  }, 25);
}


/* ============================================
   3. MOBILE MENU
============================================ */

function toggleMenu() {
  const nav = document.getElementById("nav");

  if (nav) {
    nav.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("nav")?.classList.remove("active");
    });
  });

});


/* ============================================
   4. SCROLL REVEAL
============================================ */

function revealElements() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => observer.observe(element));
}


/* ============================================
   5. GOLDEN PARTICLES
============================================ */

function createParticles() {
  const container = document.getElementById("particles");

  if (!container || container.childElementCount > 0) return;

  const count = window.innerWidth < 600 ? 25 : 55;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (8 + Math.random() * 15) + "s";
    particle.style.animationDelay =
      (-Math.random() * 20) + "s";
    particle.style.opacity = Math.random() * 0.8;
    particle.style.transform =
      `scale(${0.5 + Math.random()})`;

    container.appendChild(particle);
  }
}


/* ============================================
   6. FLOATING ROSE PETALS
============================================ */

function createRosePetals() {
  const container = document.getElementById("petals");

  if (!container || container.childElementCount > 0) return;

  const count = window.innerWidth < 600 ? 8 : 16;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "✿" : "❀";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize =
      (12 + Math.random() * 17) + "px";
    petal.style.animationDuration =
      (12 + Math.random() * 18) + "s";
    petal.style.animationDelay =
      (-Math.random() * 25) + "s";

    container.appendChild(petal);
  }
}


/* ============================================
   7. 3D MOUSE TILT
============================================ */

function setup3DTilt() {
  const cards = document.querySelectorAll(".tilt-card");

  const isTouchDevice =
    window.matchMedia("(hover: none)").matches;

  if (isTouchDevice) return;

  cards.forEach(card => {

    card.addEventListener("mousemove", event => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 8;
      const rotateX = ((centerY - y) / centerY) * 8;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

      card.style.boxShadow =
        `${-rotateY}px 18px 35px rgba(0,0,0,.3)`;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";

      card.style.boxShadow = "";

    });

  });
}


/* ============================================
   8. HERO PARALLAX
============================================ */

function setupHeroParallax() {
  const hero = document.querySelector(".hero-content");

  if (!hero || window.matchMedia("(hover: none)").matches) return;

  document.addEventListener("mousemove", event => {

    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    hero.style.transform =
      `rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;

  });

  document.addEventListener("mouseleave", () => {
    hero.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}


/* ============================================
   9. BACKGROUND MUSIC
============================================ */

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const button = document.getElementById("musicButton");

  if (!music || !button) return;

  if (music.paused) {

    music.play()
      .then(() => {
        button.textContent = "♫";
      })
      .catch(() => {
        button.textContent = "♪";
        alert("Music could not play. Check your cinematic.mp3 file.");
      });

  } else {

    music.pause();
    button.textContent = "♪";

  }
}


/* ============================================
   10. SEVEN GIFT CONTENT
============================================ */

const gifts = {

  rose: `
    <div style="font-size:65px">💐🌹</div>
    <h2>A Bouquet For You</h2>
    <p>
      இந்த ரோஜாக்கள் எல்லாம் உன்னுடைய அழகான சிரிப்புக்காக.
      ஒவ்வொரு பூவும் ஒரு அன்பின் அடையாளம்.
      Happy Birthday! ❤️
    </p>
  `,

  letter: `
    <div style="font-size:60px">💌</div>
    <h2>My Secret Letter</h2>
    <p>
      Dear Sembaruthi,<br><br>
      உன்னிடம் சொல்ல நிறைய விஷயங்கள் இருக்கின்றன.
      ஆனால் எல்லாவற்றையும் விட முக்கியமானது,
      நீ எனக்கு மிகவும் ஸ்பெஷல்.
      எப்போதும் சிரித்துக்கொண்டே இரு.
      With love, Sanjay ❤️
    </p>
  `,

  memory: `
    <div style="font-size:60px">📸</div>
    <h2>Our Memory Box</h2>
    <p>
      ஆறு வருடங்கள். எண்ணற்ற நினைவுகள்.
      ஒவ்வொரு புகைப்படமும் ஒரு அழகான கதை.
      நம் கதையின் அடுத்த பக்கத்திற்காக காத்திருக்கிறேன்.
    </p>
  `,

  coupons: `
    <div style="font-size:55px">🎟️</div>
    <h2>Love Coupons</h2>
    <p>
      🎟️ One unlimited hug<br><br>
      🎟️ One special date<br><br>
      🎟️ One favourite food treat<br><br>
      🎟️ One day full of smiles<br><br>
      🎟️ Unlimited care and love ❤️
    </p>
  `,

  teddy: `
    <div style="font-size:70px">🧸</div>
    <h2>A Teddy For You</h2>
    <p>
      இந்த Teddy உன்னுடன் இருக்கும்போது,
      என்னுடைய அன்பையும் நினைவுபடுத்தட்டும்.
      உனக்காக ஒரு real teddy bear surprise-ம் காத்திருக்கிறது! ❤️
    </p>
  `,

  birthday: `
    <div style="font-size:65px">🎁🎂</div>
    <h2>Your Birthday Surprise</h2>
    <p>
      இன்று உனக்காக ஒரு உண்மையான birthday gift காத்திருக்கிறது.
      அதை நேரில் கொடுக்கும் அந்த அழகான தருணத்திற்காக
      காத்திருக்கிறேன்! ❤️
    </p>
  `,

  final: `
    <div style="font-size:65px">🔑❤️</div>
    <h2>The Final Surprise</h2>
    <p>
      இந்த website ஒரு சின்ன gift மட்டும்தான்.
      ஆனால் உனக்காக நான் உருவாக்கிய ஒவ்வொரு நினைவிலும்
      நிறைய அன்பு இருக்கிறது.
      Happy Birthday, my favourite person! ❤️
    </p>
  `

};


/* ============================================
   11. OPEN SEVEN GIFTS
============================================ */

function openGift(type) {

  const modal = document.getElementById("giftModal");
  const body = document.getElementById("giftBody");

  if (!modal || !body || !gifts[type]) return;

  body.innerHTML = gifts[type];

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";

}


/* ============================================
   12. CLOSE GIFT POPUP
============================================ */

function closeGift() {

  const modal = document.getElementById("giftModal");

  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

}


function closeGiftOutside(event) {

  if (event.target.id === "giftModal") {
    closeGift();
  }

}


/* ============================================
   13. SPECIAL GIFT BOX OPENING
============================================ */

function openGiftLetter() {

  const gift = document.getElementById("giftContainer");
  const button = document.getElementById("giftOpenButton");
  const hint = document.getElementById("giftHint");

  if (!gift || gift.classList.contains("open")) return;

  gift.classList.add("open");

  if (button) {
    button.style.display = "none";
  }

  if (hint) {
    hint.textContent = "A little letter from my heart ❤️";
  }

}


/* ============================================
   14. GIFT BOX SWIPE INTERACTION
============================================ */

function setupGiftSwipe() {

  const gift = document.getElementById("giftContainer");

  if (!gift) return;

  let startY = 0;
  let startX = 0;

  // Mobile touch start
  gift.addEventListener("touchstart", event => {

    startY = event.changedTouches[0].screenY;
    startX = event.changedTouches[0].screenX;

  }, { passive: true });


  // Mobile swipe up
  gift.addEventListener("touchend", event => {

    const endY = event.changedTouches[0].screenY;
    const endX = event.changedTouches[0].screenX;

    const verticalDistance = startY - endY;
    const horizontalDistance = Math.abs(startX - endX);

    if (
      verticalDistance > 30 &&
      verticalDistance > horizontalDistance
    ) {
      openGiftLetter();
    }

  }, { passive: true });


  // Desktop mouse drag
  let mouseStartY = 0;
  let mouseStartX = 0;
  let mouseDown = false;

  gift.addEventListener("mousedown", event => {

    mouseDown = true;
    mouseStartY = event.clientY;
    mouseStartX = event.clientX;

  });

  document.addEventListener("mouseup", event => {

    if (!mouseDown) return;

    mouseDown = false;

    const verticalDistance = mouseStartY - event.clientY;
    const horizontalDistance = Math.abs(mouseStartX - event.clientX);

    if (
      verticalDistance > 30 &&
      verticalDistance > horizontalDistance
    ) {
      openGiftLetter();
    }

  });

}


/* ============================================
   15. ESCAPE KEY
============================================ */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeGift();
  }

});


/* ============================================
   16. INITIAL PAGE SETUP
============================================ */

document.addEventListener("DOMContentLoaded", () => {

  const website = document.getElementById("website");

  if (website) {
    website.style.display = "none";
  }

  // Set up gift swipe only after HTML is ready.
  setupGiftSwipe();

});
function openGiftLetter() {
  const gift = document.getElementById("giftContainer");

  if (!gift || gift.classList.contains("open")) return;

  gift.classList.add("open");
}
function sendLove() {
  const animation = document.getElementById("loveAnimation");
  const emoji = document.getElementById("loveEmoji");

  animation.classList.remove("show");
  void animation.offsetWidth;
  animation.classList.add("show");

  emoji.textContent = "😘";

  const kisses = ["💋", "😘", "❤️", "💕", "💗", "😍"];

  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const kiss = document.createElement("div");
      kiss.className = "flying-kiss";
      kiss.textContent = kisses[Math.floor(Math.random() * kisses.length)];

      kiss.style.left = Math.random() * 100 + "vw";
      kiss.style.top = (50 + Math.random() * 40) + "vh";

      document.body.appendChild(kiss);

      setTimeout(() => kiss.remove(), 2200);
    }, i * 100);
  }

  setTimeout(() => {
    emoji.textContent = "😉";
  }, 2500);
}