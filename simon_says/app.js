let gameSeq =[];
let userSeq =[];
let btns = ['red', 'yellow', 'purple', 'green'];
let level = 0;
let started = false;
let span = document.querySelector('span');


document.addEventListener('keypress', function (){
    if (started == false){
        console.log("started!!")
        started = true;
        levelUp();
    }
})


function flash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);       
    }

function checkAns(idx){
    // let idx = level-1;
    if (userSeq[idx] === gameSeq[idx]){
        if (userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        } 
        
    } 
    else {
        document.querySelector('h2').innerHTML = `Game Over! <b>Your Score: ${level}</b> <br> Press any key to start...`;
        if (level > parseInt(span.innerText)){
            span.innerHTML = `${level}`;
        } 
        reset();
    }
}
function levelUp() {
    userSeq = [];   
    level++;
    document.querySelector('h2').innerText = "Level " + level;
    let randNum = Math.floor(Math.random()*4);
    let randColor = btns[randNum];
    let randbtn = document.querySelector(`.${randColor}`);
    flash(randbtn);
    gameSeq.push(randColor);
}

function btnpressed() {
    let btn = this;
    flash(btn);
    
    let btncolor = btn.getAttribute('id');
    userSeq.push(btncolor);
    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll('.btn');
for (btn of allbtns){
    btn.addEventListener('click' , btnpressed);
}


function reset(){
    started = false;
    gameSeq =[];
    userSeq =[];
    level = 0;
}