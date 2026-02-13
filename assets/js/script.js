const correctPassword = "2025-05-18"; // CHANGE THIS

const passwordScreen = document.getElementById("passwordScreen");
const questionScreen = document.getElementById("questionScreen");
const finalScreen = document.getElementById("finalScreen");
const memoriesScreen = document.getElementById("memoriesScreen");
const bgMusic = document.getElementById("bgMusic");
const noBtn = document.getElementById("noBtn");
const gallery = document.getElementById("gallery");
const confessionScreen = document.getElementById("confessionScreen");
const letterScreen = document.getElementById("letterScreen");


// ADD YOUR IMAGES HERE (Easy future update)
const memories = [
    { src: "assets/images/photo1.jpg", caption: "The day our journey began ❤️" },
    { src: "assets/images/photo2.jpg", caption: "Laughing together forever 😄" },
    { src: "assets/images/photo3.jpg", caption: "Every moment is magic ✨" }
];

// Password Check
function checkPassword() {
    const input = document.getElementById("passwordInput").value;

    if (input === correctPassword) {
        passwordScreen.classList.remove("active");
        questionScreen.classList.add("active");
        bgMusic.play();
        startHearts();
    } else {
        document.getElementById("errorMsg").innerText = "OMG 😱 You forgot our marriage date?? Try again, love! 💍😂";
    }
}

// Moving No Button (Mobile Safe)
noBtn.addEventListener("click", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// Yes Click
function sayYes() {
    questionScreen.classList.remove("active");
    finalScreen.classList.add("active");

    setTimeout(() => {
        finalScreen.classList.remove("active");
        showMemories();
    }, 3000);
}

// Load Memories Dynamically
function showMemories() {
    memoriesScreen.classList.add("active");

    memories.forEach(memory => {
        const div = document.createElement("div");
        div.className = "frame";

        div.innerHTML = `
            <img src="${memory.src}">
            <p>${memory.caption}</p>
        `;

        gallery.appendChild(div);
    });
}

// Floating Hearts
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-20px";
        heart.style.fontSize = "24px";
        heart.style.animation = "float 6s linear";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }, 500);
}

function goToConfession() {
    memoriesScreen.classList.remove("active");
    confessionScreen.classList.add("active");
}

function checkLoveText() {
    const input = document.getElementById("loveInput").value.trim().toLowerCase();
   const correctText = "i love you arjun";

    if (input === correctText.toLowerCase()) {
        confessionScreen.classList.remove("active");
        letterScreen.classList.add("active");
        startTypingLetter();
    } else {
        document.getElementById("loveError").innerText =
            "Hmm… that's not the magic words 😜 Try again ❤️";
    }
}

const message =
        "My Love,<br><br>" +
        "You've been my everything since the day we met.<br>" +
        "Even after marriage, our love keeps growing stronger.<br><br>" +
        "Every laugh, every fight, every memory —<br>" +
        "I would choose you again and again.. 🥰<br><br>" +
        "Forever yours,<br><br>" +
        "<span class='signature'>Arjun ❤️</span>";

    let index = 0;
    const speed = 30;
    const typedLetter = document.getElementById("typedLetter");

    function type() {
        if (index <= message.length) {
            typedLetter.innerHTML = message.substring(0, index);
            index++;
            setTimeout(type, speed);
        }
    }

function startTypingLetter() {
    const message = "My Love,<br><br>" +    
    "You've been my everything since the day we met.<br>" +
    "Even after marriage, our love keeps growing stronger.<br>" +
    "Every laugh, every fight, every memory —" +
     "I would choose you again and again.. 🥰<br>" +
     "No matter what life brings,I promise to stand beside you,Love you,And grow old with you.<br><br>"+
     "<span class='txtallign'>Forever yours,</span>"+
    "<span class='signature'>Arjun ❤️</span>";

    let index = 0;
    const speed = 30;
    const typedLetter = document.getElementById("typedLetter");

    function type() {
        if (index <= message.length) {
            typedLetter.innerHTML = message.substring(0, index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}


// Heart Animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
    from { transform: translateY(0); opacity:1; }
    to { transform: translateY(-100vh); opacity:0; }
}`;
document.head.appendChild(style);
