const video = document.querySelector(".video-player");
const counterSection = document.querySelector(".counter-section");
const headline = document.querySelector(".headline");
//const counter = document.querySelector(".counter");
const description= document.querySelector(".description");
const calltoaction= document.querySelector(".call-to-action");
const qrcode = document.querySelector(".qrcode");
const donationCounter = document.querySelector("#donation-counter");
const startScreen= document.querySelector(".start-screen");

startScreen.addEventListener("click",function() {

    startScreen.style.display = "none";
    video.play();
});

video.addEventListener("ended", function() {

    console.log("Video finished.");
    
    setTimeout(function(){
        video.style.opacity = "0";

        counterSection.style.opacity = "1";
        
        headline.style.opacity = "1";

    }, 1500);

    setTimeout(function(){
        donationCounter.style.opacity = "1";

        loadDonationCount();
    },3500);
    
    setTimeout(function(){
        description.style.opacity = "1";
    },6500);

    setTimeout(function(){
        calltoaction.style.opacity = "1";
    },7500);

    setTimeout(function(){
        qrcode.style.opacity = "1";
    },8500);

    setTimeout(function(){
        headline.style.opacity = "0";
        donationCounter.style.opacity= "0";
        description.style.opacity = "0";
        calltoaction.style.opacity = "0";
        qrcode.style.opacity = "0";
    }, 15500);
    
    setTimeout(function(){
        resetExhibition();
    },16500);
});

async function loadDonationCount() {

    const response = await fetch(
        "https://docs.google.com/spreadsheets/d/e/2PACX-1vTj_tZYO9_URsCfzJjR_icA_O1FidPUgPlrKCvsrDXIhNlFemMS6zG-YNFWzDPqTjSThkPtegSYaZFa/pub?output=csv" + Date.now()
    );

    const csv  = await response.text();
    console.log(csv)
    const rows = csv.split("\n");

    rows.forEach((row, index) => {
    console.log(index, `"${row}"`);
    });

    const supporters = rows.map(row => row.trim()).filter(row => row !== "" && row !== "Supporter");
    console.log(supporters.length);
    animateCounter(supporters.length - 2);

}

function animateCounter(finalNumber){

    let currentNumber = 0;
    const increment = finalNumber / 100;

    const timer = setInterval(function() {
        currentNumber += increment;

        donationCounter.textContent = Math.floor(currentNumber);

        if(currentNumber >= finalNumber) {

            donationCounter.textContent = finalNumber;

            clearInterval(timer);
        }

    },15);
}

function resetExhibition() {

    headline.style.opacity = "0";
    donationCounter.style.opacity = "0";
    description.style.opacity = "0";
    calltoaction.style.opacity = "0";
    qrcode.style.opacity = "0";

    counterSection.style.opacity = "0";

    video.currentTime = 0;
    video.style.display = "block";
    video.style.opacity = "1";
    
    video.play();

}
