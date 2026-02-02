let options=document.querySelectorAll(".options");
let message=document.querySelector(".message p");
let yourScorePara=document.querySelector("#yourScore");
let compScorePara=document.querySelector("#compScore");

let yourScore=0;
let compScore=0;

const genCompChoice=()=>{
    choices=["rock","paper","scissor"];
    const randomIndex=Math.floor(Math.random()*3);
    return choices[randomIndex];
}

const playGame=(userChoice)=>{
    const compChoice=genCompChoice();
    let userWin;
    if(userChoice===compChoice){
        message.innerText="Game was Drawn. Play again.";
        message.style.backgroundColor="black";
    }
    else {
    if(userChoice==="rock" && compChoice==="scissor")
        userWin=true;
    else if(userChoice==="paper" && compChoice==="rock")
        userWin=true;
    else if(userChoice==="scissor" && compChoice==="paper")
        userWin=true;
    else
        userWin=false;
    if(userWin)
    {
        yourScore++; yourScorePara.innerText=yourScore;
        message.innerText=`You win! ${userChoice} beats ${compChoice}`;
        message.style.backgroundColor="green";
    }
    else{
        compScore++; compScorePara.innerText=compScore;
        message.innerText=`You lost! ${compChoice} beats ${userChoice}`;
        message.style.backgroundColor="red";
    }
}
}

options.forEach((option) => {
    option.addEventListener("click",()=>{
        const userChoice=option.getAttribute("id");
        playGame(userChoice);
    })
});