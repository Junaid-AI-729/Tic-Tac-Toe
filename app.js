let boxed = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO= true; //playerx, Player0

const winpattern = [
    [0, 1, 2], 
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
const resetGame = () => {

    turnO = true;
    EnableBoxes();
    msgContainer.classList.add("hide");

};

boxed.forEach((box) =>{
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X"
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
 });

 const disableBoxes = () => {
    for (let box of boxed){
        box.disabled = true;
    }
 };
 
 const EnableBoxes = () => {
    for (let box of boxed){
        box.disabled = false;
        box.innerText = "";
    }
 };


 const showWinner = (Winner) => {
    msg.innerText = `Congratulation, Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
 }

 const checkWinner= () => {
    for(let pattern of winpattern){
        let pos1Val = boxed [pattern[0]].innerText;
        let pos2Val = boxed [pattern[1]].innerText;
        let pos3Val = boxed [pattern[2]].innerText;
        
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("Winner", pos1Val);
                                showWinner(pos1Val);
            }
        }
    }
 };
 
 newGameBtn.addEventListener("click", resetGame);
 resetbtn.addEventListener("click", resetGame);