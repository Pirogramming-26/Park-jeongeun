let attempts;
let answer;

const inputs = [
    document.getElementById('number1'),
    document.getElementById('number2'),
    document.getElementById('number3')
];
const attemptsText = document.getElementById('attempts');
const results = document.getElementById('results');
const resultImg = document.getElementById('game-result-img');
const submitBtn = document.querySelector('.submit-button');

//게임 초기화
function init_game() {
    attempts = 9;
    answer = [];
    while (answer.length < 3) {
        const num = Math.floor(Math.random() * 10); // 0~9
        if (!answer.includes(num)) {                
            answer.push(num);
        }
    }
    attemptsText.textContent = attempts;
    results.innerHTML = '';
    results.style.width = '100%';   
    clear_inputs();
}

function clear_inputs() {
    inputs.forEach(input => input.value = '');
    inputs[0].focus();
}

//숫자 확인
function check_numbers() {
    const values = inputs.map(input => input.value);

    if (values.includes('')) {   
        clear_inputs();
        return;
    }

    const guess = values.map(Number);   
    let strike = 0;
    let ball = 0;
    for (let i = 0; i < 3; i++) {
        if (guess[i] === answer[i]) {
            strike++;                       
        } else if (answer.includes(guess[i])) {
            ball++;                         
        }
    }

    attempts--;
    attemptsText.textContent = attempts;
    show_result(guess, strike, ball);
    clear_inputs();

    if (strike === 3) {
        end_game('success.png');
    } else if (attempts === 0) {
        end_game('fail.png');
    }
}
//출력(결과 &게임 종료)
function show_result(guess, strike, ball) {
    let right;
    if (strike === 0 && ball === 0) {
        right = `<div class="num-result out">O</div>`;
    } else {
        right = `${strike} <div class="num-result strike">S</div>
                 ${ball} <div class="num-result ball">B</div>`;
    }

    const line = document.createElement('div');
    line.className = 'check-result';
    line.innerHTML = `
        <div class="left">${guess.join(' ')}</div>
        :
        <div class="right">${right}</div>
    `;
    results.appendChild(line);
}

function end_game(image) {
    resultImg.src = image;
    submitBtn.disabled = true;
}

init_game();   