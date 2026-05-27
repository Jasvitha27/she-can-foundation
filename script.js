// Join Button

const joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", () => {
    alert("Thank you for supporting She Can Foundation!");
});


// Dark Mode

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkModeBtn.innerText = "☀️";
    }
    else{
        darkModeBtn.innerText = "🌙";
    }

});


// Scroll Animation

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));