let momentum = 50;
let streak = 0;
let lastBand = 0;

// Daily Micro-Goal completion

function completeGoal(){

streak++;

momentum += 3;

updateMomentum();

updateAI("Goal completed. Momentum increased.");

}

// Band calculation

function calculateBand(){

let l = parseFloat(listening.value);
let r = parseFloat(reading.value);
let w = parseFloat(writing.value);
let s = parseFloat(speaking.value);
let targetBand = parseFloat(target.value);

if(isNaN(l)||isNaN(r)||isNaN(w)||isNaN(s)){

alert("Enter all bands");
return;

}

let band = (l+r+w+s)/4;

band = Math.round(band*2)/2;

bandResult.innerText =
"Overall Band: "+band;

// Readiness calculation

let readinessPercent =
Math.round((band/targetBand)*100);

readiness.innerText =
"Readiness: "+readinessPercent+"%";

// Momentum Engine logic

let improvement = band - lastBand;

if(improvement>0)
momentum += 5;

momentum += readinessPercent*0.05;

updateWeakAreas(l,r,w,s);

updateMomentum();

lastBand = band;

updateAI("Progress updated. Focus on weak areas.");

}

// Weak area detection

function updateWeakAreas(l,r,w,s){

weakAreas.innerHTML = "";

weakAreas.innerHTML += analyze("Listening",l);
weakAreas.innerHTML += analyze("Reading",r);
weakAreas.innerHTML += analyze("Writing",w);
weakAreas.innerHTML += analyze("Speaking",s);

}

function analyze(name,score){

if(score<6)
return `<p class="weak">${name} weak</p>`;

if(score<7)
return `<p class="moderate">${name} moderate</p>`;

return `<p class="strong">${name} strong</p>`;

}

// Momentum protection

function protectMomentum(){

momentum -= 2;

if(momentum<0)
momentum=0;

protectionMsg.innerText =
"Momentum protected. Resume slowly.";

updateMomentum();

}

// Update UI

function updateMomentum(){

if(momentum>100)
momentum=100;

momentumScore.innerText =
Math.round(momentum);

momentumBar.style.width =
momentum+"%";

streak.innerText =
"Streak: "+streak+" days";

}

// AI Companion

function updateAI(msg){

aiMessage.innerText = msg;

}
