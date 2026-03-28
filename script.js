function checkPassword() {
    let password = document.getElementById("password").value;
    let strengthText = document.getElementById("strength");
    let suggestions = document.getElementById("suggestions");

    suggestions.innerHTML = "";

    let score = 0;

    if (password.length >= 8) score++;
    else addSuggestion("Use at least 8 characters");

    if (/[A-Z]/.test(password)) score++;
    else addSuggestion("Add uppercase letters");

    if (/[a-z]/.test(password)) score++;
    else addSuggestion("Add lowercase letters");

    if (/[0-9]/.test(password)) score++;
    else addSuggestion("Include numbers");

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else addSuggestion("Use special characters");

    if (score <= 2) {
        strengthText.innerText = "Strength: Weak ❌";
        strengthText.style.color = "red";
    } else if (score <= 4) {
        strengthText.innerText = "Strength: Medium ⚠️";
        strengthText.style.color = "orange";
    } else {
        strengthText.innerText = "Strength: Strong ✅";
        strengthText.style.color = "green";
    }
}

function addSuggestion(text) {
    let li = document.createElement("li");
    li.innerText = text;
    document.getElementById("suggestions").appendChild(li);
}
