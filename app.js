const squares = document.querySelectorAll('.square');
const mole = document.querySelector('.mole');
const timeLeft = document.querySelector('#time-left');
const score = document.querySelector("#score");

let result = 0
let currentTime = 60
let hitPosition

function randomSquare() {
    squares.forEach(square => {
        square.classList.remove('mole');
    })

    let randomSquare = squares[Math.floor(Math.random() * 9)]
    randomSquare.classList.add('mole');

    hitPosition = randomSquare.id
}

squares.forEach(square => {
    square.addEventListener('mousedown', () => {
        if (square.id == hitPosition) {
            result++
            score.textContent = result;
            hitPosition = null;
        }
        else {
            result--
            score.textContent = result;
        }
    })
})

function countDownTimer() {
    currentTime--
    timeLeft.textContent = currentTime

    
    if (currentTime == 0) {
        clearInterval(timerId)
        clearInterval(countDownTimerId)
        alert("Congrats! You whacked Claude " + result + " times... you AI abuser.")
    }

}


let timerId = setInterval(randomSquare, 300)

let countDownTimerId = setInterval(countDownTimer, 1000)

moveMole()
countDownTimerId()