
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#btn");
let winner2 = document.querySelector(".winner");
let msg = document.querySelector("#msg");
let count = 0;

let turn = "O";
let turn0 = true;
const winner = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
     


];

boxes.forEach((box) => {
    box.addEventListener("click", function() {
             console.log("box was clicked!");
             

             if(turn0){
                box.innerHTML = "O";
                turn0 = false;
             }
             else{
                box.innerHTML = "X";
                turn0 = true;
             }
             box.disabled = true;
             count++;

             CheckWinner(); 
    })
})
const disablebox = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enablebox = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showwinner = (winner) => {
      msg.innerText =  `CONGRATULATIONS, Winner is ${winner}`;
      winner2.classList.remove("hide");
        disablebox();
}
 const showDraw = () => {
    msg.innerText = "🤝 IT'S A DRAW!";
    winner2.classList.remove("hide");
    disablebox();
}
const CheckWinner = () => {
    let isWinner = false;
    for(let patterns of winner){
        console.log(patterns[0],patterns[1],patterns[2] );
        let pos1=boxes[patterns[0]].innerText;
            let pos2= boxes[patterns[1]].innerText;
            let pos3= boxes[patterns[2]].innerText;

            if(pos1 != "" && pos2 != "" && pos3 != "" ){
                if(pos1 === pos2 && pos2 === pos3){
                    isWinner = true;
                    showwinner(pos1);
                    return;

                } 


    }
    if(count === 9 && !isWinner){
        showDraw();
} }}


reset.addEventListener("click", () => {
    

    turn0 = true;
    count=0;
  enablebox();
  winner2.classList.add("hide");
})

newgame.addEventListener("click", () => {
    

    turn0 = true;
    count=0;
  enablebox();
  winner2.classList.add("hide");
})
