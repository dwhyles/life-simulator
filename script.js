document.addEventListener("DOMContentLoaded", function() {

let year = 2026;
let track = 50;
let academics = 50;
let programming = 20;
let money = 0;
let happiness = 70;
let actions = 3;
let popup = document.getElementById("popup");

let trackEl = document.getElementById("track");
let academicsEl = document.getElementById("academics");
let programmingEl = document.getElementById("programming");
let moneyEl = document.getElementById("money");
let happinessEl = document.getElementById("happiness");
let yearEl = document.getElementById("year");
let actionsEl = document.getElementById("actions");
let eventTextEl = document.getElementById("eventText");

function updateStats() {
    trackEl.textContent = track;
    academicsEl.textContent = academics;
    programmingEl.textContent = programming;
    moneyEl.textContent = money;
    happinessEl.textContent = happiness;
    yearEl.textContent = "Year: " + year;
    actionsEl.textContent = "Actions: " + actions;
}

function train() {
    if (actions > 0) {
        track = track + 10;
        actions --;
        updateStats();
    }
}

function study() {
    if (actions > 0) {
        academics = academics + 10;
        actions --;
        updateStats();
    }
}

function program() {
    if (actions > 0) {    
        programming = programming + 10;
        actions --;
        updateStats();
    }
}

document.getElementById("trackBtn").onclick = train;
document.getElementById("academicsBtn").onclick = study;
document.getElementById("programmingBtn").onclick = program;

function nextYear() {
    year ++;
    actions = 3;
    updateStats();
    showPopup();
    randomEvent();
}

document.getElementById("nextBtn").onclick = nextYear;

function randomEvent() {
    let rand = Math.floor(Math.random() * 7);
    console.log(rand);
    if (rand == 0) {
        track -= 10;
        eventTextEl.textContent = "You got an injury.";
    }
    else if (rand == 1) {
        programming += 15;
        money += 10;
        eventTextEl.textContent = "You got coding opportunity!";
    }
    else if (rand == 2) {
        happiness += 10;
        eventTextEl.textContent = "You made friends!"
    }
}

function showPopup() {
    yearChoices();
    popup.style.display = "block";
    document.getElementById("choices").style.display = "none";
}


function closePopup() {
    popup.style.display ="block";
    document.getElementById("choices").style.display = "none";
    updateStats();
}

function yearChoices() {
    if (year == 2026) {
        popupText.textContent = "What do you want to do after graduating";
        optionOneBtn.textContent = "Get a part-time job"
        optionTwoBtn.textContent = "Explore with newfound freedoms"
    }

    else if (year == 2027) {
        popupText.textContent = "What do you want to do sophmore year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2028) {
        popupText.textContent = "What do you want to do junior year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2029) {
        popupText.textContent = "What do you want to do senior year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2030) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2031) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2032) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2033) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2034) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2035) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }

    else if (year == 2036) {
        popupText.textContent = "What do you want to do freshman year?";
        choiceOne.textContent = ""
        choiceTwo.textContent = ""
    }
 
}

function optionOne() {
    if (year == 2026) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2027) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2028) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2029) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2030) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2031) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2032) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2033) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2034) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2035) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2036) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }
 
}

function optionTwo() {
    if (year == 2026) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2027) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2028) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2029) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2030) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2031) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2032) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2033) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2034) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2035) {
       //the option
       //stats
       eventTextEl.textConetent = ""
    }

    else if (year == 2036) {
      //the option
       //stats
       eventTextEl.textConetent = ""
    }
 
}

optionOneBtn.onClick = optionOne();
optionTwoBtn.onClick = optionTwo();

/*
function partTimeJob() {
    money += 50;
    console.log(money)
    popup.style.display = "none";
    document.getElementById("choices").style.display = "block";
    updateStats();
}

function internship() {
    academics += 50;
    popup.style.display = "none";
    document.getElementById("choices").style.display = "block";
    updateStats();
}

document.getElementById("partTimeJobBtn").onclick = partTimeJob;
document.getElementById("internshipBtn").onclick = internship;
*/

showPopup();

});