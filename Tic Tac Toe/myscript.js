let boxes=document.querySelectorAll(".box");
let reset1=document.querySelector("#reset");
let newBtn=document.querySelector("#newbtn");
let msgcon=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let trun0=true;

let arr=[ 
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]

];

const reset=()=>{
    trun0=true;
    enabledbox();
    msgcon.addEventListener.classList.add("hide");

}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("hello");
        if(trun0===true){
            box.innerText="O";
            trun0=false;
        }else{
            box.innerText="X";
            trun0=true;
        }
        box.disabled=true;

        checkWinner();
    });
});

const disabledbox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enabledbox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(Winner)=>{
    msg.innerText="Congratulations,You Won";
    msgcon.classList.remove("hide");
    disabledbox();
};

const checkWinner=()=>
{
    for(let pattern of arr)
    {
        let position0=boxes[pattern[0]].innerText;
        let position1=boxes[pattern[1]].innerText;
        let position2=boxes[pattern[2]].innerText;

        if(position0!="" && position1!="" && position2!="")
        {
            if(position0===position1&&position1===position2)
            {
                console.log("Winner",position1);
                showWinner(position1);
            }
        }
            
    }
}

reset1.addEventListener("click", reset);
newBtn.addEventListener("click",reset);