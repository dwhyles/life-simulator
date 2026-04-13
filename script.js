document.addEventListener("DOMContentLoaded", function() {

let year = 2026;
let track = 50;
let academics = 50;
let programming = 20;
let money = 0;
let happiness = 70;
let actions = 3;
let popup = document.getElementById("popup");
let optionOneBtn = document.getElementById("optionOneBtn");
let optionTwoBtn = document.getElementById("optionTwoBtn");
let popupText = document.getElementById("popupText");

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
    
    if (year > 2036) {
        endGame();
        return;
    }
    
    showPopup();
    randomEvent();
}

function endGame() {
   popup.style.display = "block";
    popupText.textContent = "Congratulations! You've completed the game. Your final stats are: Track: " + track + ", Academics: " + academics + ", Programming: " + programming + ", Money: " + money + ", Happiness: " + happiness;
    optionOneBtn.style.display = "none";
    optionTwoBtn.style.display = "none";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("choices").style.display = "none";

    let endingText = "";

    if (programming >= 100 && money >= 100 && academics >= 100) {
        endingText = "You had a very successful career in software engineering and lived a fulfilling life!";
    }
    else if (happiness >= 100 && money >= 100) {
        endingText = "You lived a happy and fufilling life full of experiences and memories!";
    }
    else if (track >= 100 && happiness >= 100) {
        endingText = "You became a famous athlete and lived a healthy and happy life!";
    }
    else if (academics >=100) {
        endingText = "You had a successful academic career and lived a fulfilling life!";
    }
    else {
        endingText = "You lived an average life with its ups and downs.";
    }
    endingText = endingText + " Your final stats are: " + "\n" + "Track: " + track + " | Academics: " + academics + " | Programming: " + programming + " | Money: " + money + " | Happiness: " + happiness;
    popupText.textContent = endingText;
    yearEl.textContent = "Your life summary";
}

document.getElementById("nextBtn").onclick = nextYear;

function randomEvent() {
    let rand = Math.floor(Math.random() * 8);
    console.log(rand);
    if (rand == 0) {
        track -= 50;
        eventTextEl.textContent = "You got an injury and lost some fitness.";
    }
    else if (rand == 1) {
        programming += 15;
        money += 10;
        eventTextEl.textContent = "You got coding opportunity and gained some money!";
    }
    else if (rand == 2) {
        happiness += 10;
        eventTextEl.textContent = "You made friends and gained some happiness!"
    }
    else if (rand == 3) {
        academics -= 20;
        eventTextEl.textContent = "You got a bad grade on an exam and lost some academics.";
    }
    else if (rand == 4) {
        money -= 20;
        eventTextEl.textContent = "You had an unexpected expense and lost some money.";
    }
}

function showPopup() {
    yearChoices();
    popup.style.display = "block";
    document.getElementById("choices").style.display = "none";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("overlay").style.display = "block";
}


function closePopup() {
    popup.style.display = "none";
    document.getElementById("choices").style.display = "block";
    document.getElementById("nextBtn").style.display = "block";
    document.getElementById("overlay").style.display = "none";
    updateStats();
}

function yearChoices() {
    if (year == 2026) {
        popupText.textContent = "What do you want to do after junior year?";
        optionOneBtn.textContent = "Vonteer at a local charity"
        optionTwoBtn.textContent = "Chud with friends"
    }

    else if (year == 2027) {
        popupText.textContent = "What do you want to do after graduating and starting college for a software engineering degree?";
        optionOneBtn.textContent = "Go to an in state college and get a part-time job"
        optionTwoBtn.textContent = "Go out of state and focus on making new friends and having fun"
    }

    else if (year == 2028) {
        popupText.textContent = "where do you want to be freshman year transitioning into sophmore year?";
        optionOneBtn.textContent = "Starting engineering internships, maintaing good grades, and having fun with friends"
        optionTwoBtn.textContent = "Start major coding projects, join clubs, and make money on the side"
    }

    else if (year == 2029) {
        popupText.textContent = "What do you want to do sophmore year transitioning into junior year?";
        optionOneBtn.textContent = "Intern at a big tech company, maintain good grades, and start taking trips outside of the state"
        optionTwoBtn.textContent = "Study abroad, get a part-time job, and have fun with friends"
    }

    else if (year == 2030) {
        popupText.textContent = "What do you want to do junior year transitioning into senior year?";
        optionOneBtn.textContent = "Stay local and focus on school, get major internships, and train more for track"
        optionTwoBtn.textContent = "Start leading clubs and projects, potentially doing fun things like hiking while maintaing good grades"
    }

    else if (year == 2031) {
        popupText.textContent = "What do you want to do your last year of college and receiving your software engineering degree?";
        optionOneBtn.textContent = "Enjoy senior year, get a good internship, and prepare for job searching"
        optionTwoBtn.textContent = "Start looking for jobs and a place to live in a city and focus on self care"
    }

    else if (year == 2032) {
        popupText.textContent = "What do you want to do first year out of college?";
        optionOneBtn.textContent = "Find a job in your field and settle into the workforce and start budgeting and finance plans"
        optionTwoBtn.textContent = "Take some time to travel and explore different opportunities"
    }

    else if (year == 2033) {
        popupText.textContent = "What do you want to do at 24 years old?";
        optionOneBtn.textContent = "Aim to get a promotion at work and start investing in stocks while training for and completing a marathon"
        optionTwoBtn.textContent = "Lead team projects at work and start a fun side hustle while maintaining a good social life"
    }

    else if (year == 2034) {
        popupText.textContent = "What do you want to do at 25 years old?";
        optionOneBtn.textContent = "Consider grad school while maintaining software engineering job and start training for and doing an ultramarathon"
        optionTwoBtn.textContent = "Maintain life at work while taking time to travel and do things I never did before"
    }

    else if (year == 2035) {
        popupText.textContent = "What do you want to do at 26 years old?";
        optionOneBtn.textContent = "Target lead roles at work and start training for and completing an ironman triathlon"
        optionTwoBtn.textContent = "If in grad school, focus on research and enjoy the experience. If not in grad school, potentially start mentoring or teaching to build reputation"
    }

    else if (year == 2036) {
        popupText.textContent = "What do you want to do at 27 years old?";
        optionOneBtn.textContent = "Start a business while maintaining a good job and continue training for endurance events"
        optionTwoBtn.textContent = "Maintain a senior position at work and consider new life experiences"
    }
 
}

function optionOne() {
    if (year == 2026) {
       //volunteering
       //stats
       eventTextEl.textContent = "You decide to volunteer at a local charity. You gain some happiness.";
       happiness += 10;
    }

    else if (year == 2027) {
       //in state college
       //stats
       eventTextEl.textContent = "You decide to go to an in state college and get a part-time job. You gain some money but lose some happiness.";
       money += 10;
       happiness -= 10;
    }

    else if (year == 2028) {
       //internships, good grades, fun
       //stats
       eventTextEl.textContent = "You decide to pursue internships and maintain good grades while also having fun. You gain some happiness and academics.";
       happiness += 10;
       academics += 10;
    }

    else if (year == 2029) {
       //intern at big tech, good grades, trips
       //stats
       eventTextEl.textContent = "You decide to intern at a big tech company and maintain good grades while also taking trips. You gain some happiness and academics.";
       happiness += 10;
       academics += 10;
    }

    else if (year == 2030) {
       //stay local, focus on school, major internships, train for track
       //stats
       eventTextEl.textContent = "You decide to stay local, focus on school, pursue major internships, and train for track. You gain some academics and fitness.";
       academics += 10;
       track += 10;
    }

    else if (year == 2031) {
      //enjoy senior year, good internship, prepare for job searching
       //stats
       eventTextEl.textContent = "You decide to enjoy your senior year, secure a good internship, and prepare for job searching. You gain some academics and happiness.";
       academics += 10;
       happiness += 10;
    }

    else if (year == 2032) {
       //find a job in field, settle into workforce, start budgeting and finance plans
       //stats
       eventTextEl.textContent = "You decide to find a job in your field, settle into the workforce, and start budgeting and finance plans. You gain some money and happiness.";
       money += 10;
       happiness += 10;
    }

    else if (year == 2033) {
      //get promotion, start investing in stocks, train for and complete marathon
       //stats
       eventTextEl.textContent = "You decide to aim for a promotion at work, start investing in stocks, and train for and complete a marathon. You gain some money, happiness, and fitness.";
       money += 10;
       happiness += 10;
       track += 10;
    }

    else if (year == 2034) {
       //consider grad school, maintain software engineering job, start training for and doing an ultramarathon
       //stats
       eventTextEl.textContent = "You decide to consider grad school while maintaining your software engineering job and start training for and doing an ultramarathon. You gain some academics, happiness, and fitness.";
       academics += 10;
       happiness += 10;
         track += 10;
    }

    else if (year == 2035) {
       //target lead roles at work, start training for and completing an ironman triathlon
       //stats
       eventTextEl.textContent = "You decide to target lead roles at work and start training for and completing an ironman triathlon. You gain some happiness and fitness.";
       happiness += 10;
       track += 10;
    }

    else if (year == 2036) {
      //start a business, maintain a good job, continue training for endurance events
       //stats
       eventTextEl.textContent = "You decide to start a business while maintaining a good job and continue training for endurance events. You gain some money, happiness, and fitness.";
       money += 10;
       happiness += 10;
       track += 10;
    }
 closePopup();
}

function optionTwo() {
    if (year == 2026) {
       //lazy
       //stats
       eventTextEl.textContent = "You decide to stay lazy and not do anything productive. You lose fitness, smarts, and money but gain some happiness.";
       happiness += 10;
       track -= 10;
       academics -= 10;
       money -= 10;
    }

    else if (year == 2027) {
       //out of state, focus on fun and friends
       //stats
       eventTextEl.textContent = "You decide to go out of state and focus on having fun and spending time with friends. You gain some happiness but lose some academics and money.";
       happiness += 10;
       academics -= 10;
       money -= 10;
    }

    else if (year == 2028) {
       //start major coding projects, join clubs, make money on the side
       //stats
       eventTextEl.textContent = "You decide to start major coding projects, join clubs, and make money on the side. You gain some happiness and money but lose some academics and fitness.";
       happiness += 10;
       money += 10;
       academics -= 10;
       track -= 10;
    }

    else if (year == 2029) {
       //study abroad, get a part-time job, have fun with friends
       //stats
       eventTextEl.textContent = "You decide to study abroad, get a part-time job, and have fun with friends. You gain some academics and happiness but lose some money.";
       academics += 10;
       happiness += 10;
       money -= 10;
    }

    else if (year == 2030) {
       //start leading clubs and projects, potentially doing fun things like hiking while maintaining good grades
       //stats
       eventTextEl.textContent = "You decide to start leading clubs and projects, potentially doing fun things like hiking while maintaining good grades. You gain some happiness and academics.";
       happiness += 10;
       academics += 10;
    }

    else if (year == 2031) {
      //start looking for jobs and a place to live in a city, focus on self care
       //stats
       eventTextEl.textContent = "You decide to start looking for jobs and a place to live in a city, focusing on self care. You gain some happiness";
       happiness += 10;
    }

    else if (year == 2032) {
       //take some time to travel and explore different opportunities
       //stats
       eventTextEl.textContent = "You decide to take some time to travel and explore different opportunities. You gain some happiness but lose some money.";
       happiness += 10;
       money -= 10;
    }

    else if (year == 2033) {
      //lead team projects at work, start a fun side hustle while maintaining a good social life
       //stats
       eventTextEl.textContent = "You decide to lead team projects at work and start a fun side hustle while maintaining a good social life. You gain some happiness but lose some money.";
        happiness += 10;
        money -= 10;
    }

    else if (year == 2034) {
       //maintain life at work while taking time to travel and do things I never did before
       //stats
       eventTextEl.textContent = "You decide to maintain your life at work while taking time to travel and do things you never did before. You gain some happiness but lose some money.";
       happiness += 10;
       money -= 10;
    }

    else if (year == 2035) {
       //if in grad school, focus on research and enjoy the experience. If not in grad school, potentially start mentoring or teaching to build reputation
       //stats
       eventTextEl.textContent = "You decide to focus on research and enjoy the experience if in grad school, or potentially start mentoring or teaching to build reputation if not in grad school. You gain some happiness but lose some money.";
       happiness += 10;
       money -= 10;
    }

    else if (year == 2036) {
      //maintain a senior position at work and consider new life experiences
       //stats
       eventTextEl.textContent = "You decide to maintain a senior position at work and consider new life experiences. You gain some happiness but lose some money.";
       happiness += 10;
       money -= 10;
    }
 closePopup();
}

optionOneBtn.onclick = optionOne;
optionTwoBtn.onclick = optionTwo;

showPopup();
console.log("popup element: ", popup);
});