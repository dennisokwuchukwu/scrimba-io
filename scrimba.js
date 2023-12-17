let firstCard=  getRandomCard()
let secondCard= getRandomCard()
let card= [firstCard, secondCard]
let sum= firstCard + secondCard
let hasBlackJack = false
let isAlive = true
let message= ""
let messageEl= document.getElementById("message-el")
let sumEl= document.getElementById("sum-el")
let cardEl= document.getElementById("card-el")
let dennisEl= document.getElementById("dennis-el")

let player={
    name: "Dennis",
    chips: 150
}

dennisEl.textContent= player.name + ": $" + player.chips

function getRandomCard(){
    let randomNumber= Math.floor(Math.random()*13) + 1
    if(randomNumber<10){
        return 10
    }else if(randomNumber===11){
        return 11
    }else{
        return randomNumber
    }
    return randomNumber
}
getRandomCard()

function startGame(){
    renderGame()
}

function renderGame(){
    if(sum<=20){
        message= "Do you wanna draw a new card"
    }else if(sum===21){
        message= "you have won the black jack game man"
        hasBlackJack= true
    }else{
        message= "You have lost the game"
        isAlive= false
    
    }
    messageEl.textContent = message
    sumEl.textContent= "sum: " + sum
    cardEl.textContent= "cards: " + firstCard + " " + secondCard
    }


function newCard(){
    let card= getRandomCard()
    sum += card

    

    renderGame()
}