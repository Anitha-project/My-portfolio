// Contact button
const contactBtn = document.getElementById("contactBtn");
const message = document.getElementById("msg");

contactBtn.addEventListener("click", function () {
    message.textContent =
        "Thank you for visiting my portfolio! Have a great day.";

    contactBtn.textContent = "Thank You!";
});