let scoreValueRobot = document.getElementById("scoreValueRobot");
let robotText = scoreValueRobot.textContent;
let previousNumber = parseInt(robotText);
let scoreValueHuman = document.getElementById("scoreValueHuman")
let humanText = scoreValueHuman.textContent;
let lastNumber = parseInt(humanText);

let messageRobot = document.getElementById("messageNewRobot");

let horizontalLine = document.getElementById("line");

let message = document.getElementById("messageNew");

let tieMessage = document.getElementById("tieMessage");


function rockButton() {
    let randomNumber = Math.random(1, 3) * 10;
    let number = (Math.ceil(randomNumber));
    number = parseInt(number);
    if (number === 1) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 3) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 5) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = ""
        tieMessage.textContent = ""
    } else if (number === 7) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = ""
        tieMessage.textContent = ""
    } else if (number === 9) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = "";
        tieMessage.textContent = "";
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else {
        tieMessage.textContent = "...🤗 Tie 🤗... ";
        message.textContent = "";
        messageRobot.textContent = "";
    }
}

function paperButton() {
    let randomNumber = Math.random(1, 3) * 10;
    let number = (Math.ceil(randomNumber));
    number = parseInt(number);
    if (number === 1) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 2) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 4) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 9) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = "";
        tieMessage.textContent = "";
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 7) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber;
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = "";
        tieMessage.textContent = "";
    } else if (number === 3) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber;
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = "";
        tieMessage.textContent = "";
    } else if (number === 6) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = ""
        tieMessage.textContent = ""
    } else if (number === 8) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber;
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = "";
        tieMessage.textContent = "";
    } else {
        tieMessage.textContent = "...🤗 Tie 🤗... ";
        message.textContent = "";
        messageRobot.textContent = "";
    }
}

function scissorButton() {
    let randomNumber = Math.random(1, 3) * 10;
    let number = (Math.ceil(randomNumber));
    number = parseInt(number);
    if (number === 9) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = "";
        tieMessage.textContent = "";
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 8) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = "";
        tieMessage.textContent = "";
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 3) {
        message.textContent = "...🤩 You Win 🤩...";
        messageRobot.textContent = ""
        tieMessage.textContent = ""
        lastNumber = lastNumber + 1;
        previousNumber = previousNumber - 1;
        scoreValueRobot.textContent = previousNumber
        scoreValueHuman.textContent = lastNumber;
    } else if (number === 7) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = "";
        tieMessage.textContent = "";
    } else if (number === 6) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber;
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = ""
        tieMessage.textContent = "";
    } else if (number === 2) {
        previousNumber = previousNumber + 1;
        lastNumber = lastNumber - 1;
        scoreValueHuman.textContent = lastNumber;
        scoreValueRobot.textContent = previousNumber;
        messageRobot.textContent = "...😔 You Lose 😔...";
        message.textContent = ""
        tieMessage.textContent = "";
    } else {
        tieMessage.textContent = "...🤗 Tie 🤗... ";
        message.textContent = "";
        messageRobot.textContent = "";
    }

}

function resetButton() {
    message.textContent = "";
    messageRobot.textContent = "";
    tieMessage.textContent = "";
    scoreValueHuman.textContent = 0;
    scoreValueRobot.textContent = 0;
}

function rockRobot() {
    alert("Don't play robot game!! Play Your Game!!!");
}

function paperRobot() {
    alert("Don't play robot game!! Play Your Game!!!");
}

function scissorRobot() {
    alert("Don't play robot game!! Play Your Game!!!");
}