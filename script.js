let uscore=0;
let cscore=0;
let msg=document.querySelector("#msg");
let us=document.querySelector("#user");
let cs=document.querySelector("#comp");

//computer choice function
const GneComputerChoice =() =>{
    const opt =["rock","paper","scissors"]
     const optidx = Math.floor(Math.random()*3);
     return opt[optidx];
}


 let draw =()=>{
   // console.log("game was draw")
    msg.innerText="Draw game!!"
    msg.style.backgroundColor ="beige";

 }



 let show_win =(U_win , userchoice , ComChoice)=>{
       if(U_win)
       {
        uscore++;
        us.innerText = uscore;
        //console.log("you win")
         msg.innerText =`YOU WIN , Your choice is ${userchoice} , Its beats computer choice ${ComChoice}`;
         msg.style.backgroundColor ="green";

       }
       else{
        cscore++;
        cs.innerText= cscore;
       // console.log("you lost")
         msg.innerText =`YOU LOST!, Computer choice is ${ComChoice} , Its beats your choice ${userchoice}`;
        msg.style.backgroundColor ="red";

       }
 }



const playgame = (userchoice)=>{
//user choice
    //console.log( "user choice=",userchoice);
//computer choice
    const ComChoice =GneComputerChoice();
   // console.log("computer choice =",ComChoice);

    if( userchoice === ComChoice)
    {
       draw();
    }
    else {
        let U_win= true;
        if(userchoice === "rock")
        {
             //tham com choice scissors or paper
           U_win = ComChoice === "paper" ? false : true;
        }
        else if(userchoice === "paper")
        {
             //tham com choice scissors or rock
           U_win = ComChoice === "scissors" ? false : true;
        }
        else{
            // compuetr have rock and paper
            U_win = ComChoice === "rock" ? false : true;

        }
       show_win (U_win,userchoice,ComChoice);
    }
};
//user choice click event
const choices = document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        //console.log("choice was clicked", choiceid);
        playgame(userchoice); 
    });    
});

