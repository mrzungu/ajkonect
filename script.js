// Load header
fetch("header.html")
    .then(res => res.text())
    .then(data => document.getElementById("header").innerHTML = data);

// Load footer
fetch("footer.html")
    .then(res => res.text())
    .then(data => document.getElementById("footer").innerHTML = data);

// Contact form popup
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    document.getElementById("popup").style.display = "block";
                    form.reset();
                }
            });
        });
    }
});

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
