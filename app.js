let usersc=0;
let compsc=0;
const uscorep=document.getElementById("usersc");
const cscorep=document.getElementById("compsc");
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
let resetbtn=document.getElementById("reset");

const showwinner=(userw, userch, compch)=>{
    if (userw){
        usersc++;
        msg.innerText=`You win! Your ${userch} beats ${compch}`;
        msg.style.backgroundColor="green";
        uscorep.innerText=usersc;
    }
    else{
        compsc++;
        msg.innerText=`You lose! ${compch} beats your ${userch}`;
        msg.style.backgroundColor="red";
        cscorep.innerText=compsc;
    }
}

const draw=()=>{
    msg.innerText="Game drawn! Play again";
    msg.style.backgroundColor="#081b31";
}

const generate=()=>{
    const opt=["rock","paper","scissors"];
    let ind=Math.floor(Math.random()*3);
    return opt[ind];
}

const playGame=(userch)=>{
    const compch=generate();
    if(userch===compch){
        draw();
    }
    else{
        let userw=true;
        if (userch==="rock"){
            if(compch==="paper"){
                userw=false;
            }
            else userw=true;
        }
        else if(userch==="paper"){
            userw=compch==="rock"?true:false;
        }
        else{
            userw=compch==="paper"?true:false;
        }
        showwinner(userw, userch,compch);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userch=choice.getAttribute("id");
        playGame(userch);
    })
})

resetbtn.addEventListener("click",()=>{
    usersc=0; compsc=0;
    msg.innerText="Play your move";
    msg.style.backgroundColor="#081b31";
    uscorep.innerText="0";
    cscorep.innerText="0";
    window.location.href="index.html";
})