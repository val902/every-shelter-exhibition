const video = document.querySelector(".video-player");
const counterSection = document.querySelector(".counter-section");
const headline = document.querySelector(".headline");
//const counter = document.querySelector(".counter");
const description= document.querySelector(".description");
const calltoaction= document.querySelector(".call-to-action");
const qrcode = document.querySelector(".qrcode");
const donationCounter = document.querySelector("#donation-counter");
const startScreen= document.querySelector(".start-screen");

//Global label to identify donor count

const TOTAL= "total members";
const SHEET_LINK= "https://docs.google.com/spreadsheets/d/e/2PACX-1vTaAseoVjf55xZxv-6bLvREYRTrVeIM7oEWLT1kMiZkHHdMnt2OoFsyy3udiPNcvyFDhU7GMfiRVCok/pub?output=csv";
//memory of latest member count
let latestCount = 0;


startScreen.addEventListener("click",function() {

    startScreen.style.display = "none";
    loadDonationCount(); //start reading the google spreadhseet once it starts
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
        if (latestCount !== 0){
           donationCounter.style.opacity = "1";
           animateCounter(latestCount);
        }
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
    try{
        const response = await fetch(
        SHEET_LINK + "&t=" + Date.now()); //gives most recent link
        if(!response.ok){
            throw new Error("failed loading sheet" + response.status);
        }
        const csv = await response.text();
        const rows = read_csv(csv);//function that receives the csv as text
        const total= total_count(rows);//new function that will find total of members

        if (total == null) {
            throw new Error("Couldn't find the total in the Sheet");
        }

        latestCount = total;
        console.log("total donors from Sheet:", total);//message if everything went correctly

    } catch(error) {
        console.warn("could not update count:", error.message);
    }
}

//function that returns a list of lists (rows in spreadsheet)
function read_csv(csv){
    const lines= csv.replace(/\r/g, "").split("\n");

    return lines.map(function(line){
        return line.split(",");
    });
}

function total_count(rows){
    for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < rows[r].length; c++) {

            const text = rows[r][c].trim().toLowerCase();

            if (text.startsWith(TOTAL)){
                const next = rows[r][c+1];
                if (next){
                    // total should be to the right of label
                    // function will return number value
                    return to_num(next);
                }
            }
        }
    }

    return null;
}

function to_num (text) {
    if (text === undefined) return null;

    text=text.trim();
    if (text==="") return null;

    const number= Number(text);
    if (Number.isNaN(number))return null;//checks if value is not a number

    return number;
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
    loadDonationCount(); //update count before restarting exhibition
    video.play();

}
