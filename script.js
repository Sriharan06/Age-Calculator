// Load history when page opens
window.onload = () => {
    showHistory();
};

// Age Calculation
function calculateAge() {
    const birthdate = document.getElementById('birthdate').value;
    const result = document.getElementById('result');

    if (!birthdate) {
        result.textContent = "Please enter your birthdate.";
        return;
    }

    const birth = new Date(birthdate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();

    if (
        today.getMonth() < birth.getMonth() ||
        (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
    ) {
        age--;
    }

    const msg = `You are ${age} year${age !== 1 ? "s" : ""} old.`;
    result.textContent = msg;

    saveHistory(birthdate, msg);
    showHistory();
}

// Save to local storage
function saveHistory(date, message) {
    let history = JSON.parse(localStorage.getItem("ageHistory")) || [];
    history.push(`${date} ➜ ${message}`);
    localStorage.setItem("ageHistory", JSON.stringify(history));
}

// Display history
function showHistory() {
    const list = document.getElementById("history-list");
    list.innerHTML = "";
    let history = JSON.parse(localStorage.getItem("ageHistory")) || [];

    history.slice().reverse().forEach(entry => {
        let li = document.createElement("li");
        li.textContent = entry;
        list.appendChild(li);
    });
}

// Slide panel toggle
function toggleHistory() {
    const panel = document.getElementById("historyPanel");
    panel.style.right = panel.style.right === "0px" ? "-260px" : "0px";
}
