let display = ["","","","","","","","",""]
let turn = "X"
let winner;
let tie;

const message = document.querySelectorAll("#message")
const buttons = document.querySelectorAll(".sqr")
const resetButton = document.querySelector("#reset")
function gamestarted(){


}

const placePiece = (index) => {
  display[index] = turn
  result()
}

const handleClick = (event) => {
  const squareIndex = event.target.id
  if (display[squareIndex] || winner) return
  placePiece(squareIndex)
  switchTurn()
  render()
}
buttons.forEach((square) => {
  square.addEventListener('click', handleClick)
})

function select(event){
    let selectedIndex = event.target.id
    if(display[selectedIndex] === "X"){
        display.forEach((index) =>{
            buttons[index].textContent = "X"
        })
    }
    
}

function render(){
updateBoard()
}

function switchTurn(){
    if(turn === "X"){
        message[0].textContent = "It's O's turn"
    } else{
        message[0].textContent = "It's X's turn"
    }
    result()
    turn = turn === "X" ? "O" : "X"
}

const updateBoard = () => {
  display.forEach((square, index) => {
    buttons[index].textContent = square
  })
}


for(let button of buttons){
    if(button.textContent == "O" || button.textContent == "X"){
        computerSelect()

    }
    else{
    }
}
function result(){
if(display[0] === display[1] && display[1] === display[2] && display[2] === "X"  || display[3] === display[4] && display[4] === display[5] && display[4] === "X"|| display[6] === display[7] && display[7] === display[8] && display[6] === "X"|| display[0] === display[3] && display[3] === display[6] && display[6] === "X"|| display[1] === display[4] && display[4] === display[7] && display[4] === "X" || display[2] === display[5] && display[5] === display[8] && display[2] === "X" || display[0] === display[4] && display[4] === display[8] && display[4] === "X" || display[2] === display[4] && display[4] === display[6] && display[4] === "X"){
        message[0].textContent = "X wins!"

} else if(display[0] === display[1] && display[1] === display[2] && display[2] === "O"  || display[3] === display[4] && display[4] === display[5] && display[4] === "O"|| display[6] === display[7] && display[7] === display[8] && display[6] === "O"|| display[0] === display[3] && display[3] === display[6] && display[6] === "O"|| display[1] === display[4] && display[4] === display[7] && display[4] === "O" || display[2] === display[5] && display[5] === display[8] && display[2] === "O" || display[0] === display[4] && display[4] === display[8] && display[4] === "O" || display[2] === display[4] && display[4] === display[6] && display[4] === "O"){
message[0].textContent = "O wins!"
} else if(!display.includes("")){
message[0].textContent = "no one wins"
}

}

const reset = () => {
  display = ['', '', '', '', '', '', '', '', '']
  turn = 'X'
  winner = false
  tie = false
  render()
}
resetButton.addEventListener("click",reset)
