// ===== TYPING EFFECT =====
let text = "Learn Anytime, Anywhere";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 80);
    }
}

typing();


// ===== BUTTON ALERT =====
function showAlert() {
    alert("Welcome to EduLearn 🚀");
}


// ===== DARK MODE TOGGLE =====
function toggleMode() {
    document.body.classList.toggle("dark");
}


