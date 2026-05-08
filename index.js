let boxes = document.querySelectorAll("#box");
let resetbtn = document.querySelector("#reset-btn");
let firstShow = document.querySelector(".first-show");
let strbtn = document.querySelector("#str-btn");
let msgcontainer = document.querySelector(".msg-container");
let newGamebtn = document.querySelector("#newgame-btn");
let msg = document.querySelector("#msg-text");
let topshow = document.querySelector(".top");
let reset = document.querySelector(".reset");
let container = document.querySelector(".container");

let turn = true;


const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


const resetGame = () => {
    turn = true;
    boxenable();
    msgcontainer.classList.add("hide");
    topshow.classList.remove("hide");
    reset.classList.remove("hide");
    container.classList.remove("hide");
}

const boxdisable = () => {
    for(let box of boxes){
        box.disabled = true ;
    }
};

const boxenable = () => {
    for(let box of boxes){
        box.disabled = false ;
        box.innerText = "";
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turn === true){
            box.innerText = "O";
            turn = false ;
        } else {
            box.innerText = "X";
            turn = true ;
        }
        box.disabled = true ;
        checkwinner();
    });
});



const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}` ;
    msgcontainer.classList.remove("hide");
    boxdisable();
    topshow.classList.add("hide");
    reset.classList.add("hide");
    container.classList.add("hide");

};


const checkwinner = () => {
    for(patter of winPatterns){
        let pos1 = boxes[patter[0]].innerText ;
        let pos2 = boxes[patter[1]].innerText ;
        let pos3 = boxes[patter[2]].innerText ;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
            }
        }
    }
};



newGamebtn.addEventListener("click" , resetGame);
resetbtn.addEventListener("click",resetGame);
strbtn.addEventListener("click", () =>{
    firstShow.classList.add("hide");
    topshow.classList.remove("hide");
    reset.classList.remove("hide");
    container.classList.remove("hide");
});

