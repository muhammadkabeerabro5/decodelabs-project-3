// Change Message

const changeBtn = document.getElementById("changeBtn");
const message = document.getElementById("message");

changeBtn.addEventListener("click", function () {
    message.innerHTML = "🎉 JavaScript Successfully Updated the Content!";
});


// Change Background Color

const colorBtn = document.getElementById("colorBtn");

const colors = [
    "#FADBD8",
    "#D6EAF8",
    "#D5F5E3",
    "#FCF3CF",
    "#F5CBA7",
    "#D2B4DE",
    "#AED6F1"
];

colorBtn.addEventListener("click", function () {

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;

});


// Dark Mode

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.innerHTML = "☀️ Light Mode";
    }else{
        darkBtn.innerHTML = "🌙 Dark Mode";
    }

});


// Greeting User

const greetBtn = document.getElementById("greetBtn");
const input = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

greetBtn.addEventListener("click", function(){

    let name = input.value.trim();

    if(name === ""){
        greeting.innerHTML = "⚠️ Please enter your name.";
    }
    else{
        greeting.innerHTML = `👋 Hello, ${name}! Welcome to DecodeLabs.`;
    }

});