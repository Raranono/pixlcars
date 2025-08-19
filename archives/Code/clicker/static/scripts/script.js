//Display

let score = 0; //Define initial score
let scorePerSecond = 0; //Define initial score per second
let clickPower = 1; //Define initial click power

const scoreDisplay = document.querySelector('#scoreDisplay');
const scorePerSecondDisplay = document.querySelector('#scorePerSecondDisplay')
const throttle = document.querySelector('#throttle');

//Cruise control

let cruiseControlCost = 15; //Define initial cost
let cruiseControlOwned = 0; //Define initial number owned

const cruiseControlBuy = document.querySelector('#cruiseControlBuy')
const cruiseControlCostDisp = document.querySelector('#cruiseControlCost')
const cruiseControlOwnedDisp = document.querySelector('#cruiseControlOwned')

cruiseControlCostDisp.innerText = cruiseControlCost;
cruiseControlOwnedDisp.innerText = cruiseControlOwned;

//Weight reduction

let weightReductionCost = 100; //Define initial cost
let weightReductionOwned = 0; //Define initial number owned

const weightReductionBuy = document.querySelector('#weightReductionBuy')
const weightReductionCostDisp = document.querySelector('#weightReductionCost')
const weightReductionOwnedDisp = document.querySelector('#weightReductionOwned')

weightReductionCostDisp.innerText = weightReductionCost;
weightReductionOwnedDisp.innerText = weightReductionOwned;

//Add the specified amount to the current score

function addToScore(amount) {
    score = score + amount;
    scoreDisplay.innerText = score;
}

document.title = score + " miles | Pixlcars clicker";

throttle.addEventListener('click', () => addToScore(clickPower)); //Add 1 to the score for every click on the throttle

/* let odds = Math.random()*1000
    console.log(odds);
    if (odds < 0.3) {
        console.log("CAR");
    } */ //USE MUTATION OBSERVERS

//Handle the buying process

function buyCruiseControl() {
    if(score >= cruiseControlCost) {
        score = score - cruiseControlCost; //Remove the cost from the current score
        cruiseControlOwned = cruiseControlOwned + 1; //Add 1 to the number owned
        cruiseControlCost = Math.round(cruiseControlCost * 1.2); //Increase the cost

        scoreDisplay.innerText = score; //Update score display
        cruiseControlCostDisp.innerText = cruiseControlCost; //Update cost display
        cruiseControlOwnedDisp.innerText = cruiseControlOwned; //Update owned display
        updateScorePerSecond(); //Update score per second display
    }
}

function buyWeightReduction() {
    if(score >= weightReductionCost) {
        score = score - weightReductionCost; //Remove the cost from the current score
        weightReductionOwned = weightReductionOwned + 1; //Add 1 to the number owned
        weightReductionCost = Math.round(weightReductionCost * 1.2); //Increase the cost

        scoreDisplay.innerText = score; //Update score display
        weightReductionCostDisp.innerText = weightReductionCost; //Update cost display
        weightReductionOwnedDisp.innerText = weightReductionOwned; //Update owned display
        updateScorePerSecond(); //Update score per second display
    }
}

cruiseControlBuy.addEventListener('click', buyCruiseControl) //Execute buyCruiseControl when the button is clicked
weightReductionBuy.addEventListener('click', buyWeightReduction) //Execute buyCruiseControl when the button is clicked

//Increment score automatically according to owned assets (1s)

setInterval(() => {
    score = score + scorePerSecond
    scoreDisplay.innerText = score; //Update score display
    document.title = score + " miles | Pixlcars clicker";
}, 1000); 

//Update tab title (1ms)

setInterval(() => {
    //document.title = score + " miles | Pixlcars clicker";
}, 1)

//Check for assets availability (100ms)

setInterval(() => {
    if(score >= cruiseControlCost) {
        cruiseControlBuy.removeAttribute("disabled");
    } 
    else if(score < cruiseControlCost) {
        cruiseControlBuy.setAttribute("disabled", true);
    }

    if(score >= weightReductionCost) {
        weightReductionBuy.removeAttribute("disabled");
    } 
    else if(score < weightReductionCost) {
        weightReductionBuy.setAttribute("disabled", true);
    }
}, 100);

//Update the score per second according to the player's assets

function updateScorePerSecond() {
    scorePerSecond = cruiseControlOwned + weightReductionOwned*5;
    scorePerSecondDisplay.innerText = scorePerSecond;
}
