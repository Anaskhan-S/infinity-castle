
const battleBtn = document.getElementById("battleBtn");
const battleResult = document.getElementById("battleResult");

battleBtn.addEventListener("click", function () {
    battleResult.textContent =
        "The Hashiras fight with courage, but Kokushibo is a terrifying opponent! The final winner depends on the battle conditions.";
});

const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const team = document.querySelector('input[name="team"]:checked').value;
    const rank = document.getElementById("rank").value;

    formMessage.textContent =
        "Welcome " + name + "! You have joined Team " +
        team + " as a " + rank + "!";

    registrationForm.reset();
});
