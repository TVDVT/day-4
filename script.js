function changeBackground() {
    document.body.style.background = "lightblue";
}

function showTime() {
    document.getElementById("time").textContent = new Date().toLocaleTimeString();
}

function welcome() {
    alert("Welcome to my website!");
}

welcome();