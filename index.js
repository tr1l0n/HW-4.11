// 1
let hours = document.getElementById('hours');
let minutes = document.getElementById('minutes');
let hoursNum = 1;
let minutesNum = 0;
document.addEventListener('DOMContentLoaded', () => {
    let timer = setInterval(() => {
        if (minutesNum === 30) {
            console.log('Залишилась половина');
            minutesNum--;
            hours.textContent = hoursNum;
            minutes.textContent = minutesNum;
        }
        else if (minutesNum === 0) {
            hoursNum--;
            minutesNum = 59;
            hours.textContent = hoursNum;
            minutes.textContent = minutesNum;
        }
        else if (hoursNum === 0 && minutesNum === 1) {
            minutesNum--;
            minutes.textContent = minutesNum;
            console.log("Час вийшов");
            clearInterval(timer);
            }
        else {
            minutesNum--;
            hours.textContent = hoursNum;
            minutes.textContent = minutesNum;
        }
    }, 60000)
});


let seconds2 = document.getElementById('seconds2');
let milisec = document.getElementById('milisec');
let box = document.getElementById('box');
let seconds = 30;
let mili = 0;
let startBtn = document.getElementById('start');
startBtn.addEventListener('click', () => {
    let secund = setInterval(() => {
        if (seconds === 10) {
            box.style.backgroundColor = 'blue';
            mili--;
            seconds2.textContent = seconds;
            milisec.textContent = mili;
            if (mili === 0) {
                seconds--;
                mili = 100;
                seconds2.textContent = seconds;
                milisec.textContent = mili;
            }
        }
        else if (seconds === 0 && mili === 1) {
            mili = 0;
            seconds2.textContent = seconds;
            milisec.textContent = mili;
            box.style.width = '400px';
            box.style.height = '400px';
            clearInterval(secund);
        }
        else if (mili === 0) {
            seconds--;
            mili = 100;
                        seconds2.textContent = seconds;
            milisec.textContent = mili;
        }
        else {
            mili--;
                        seconds2.textContent = seconds;
            milisec.textContent = mili;
        }
    },10)
})