let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset-btn");
let win = document.querySelectorAll(".win");
let msg = document.querySelector("#msg");




let d;
let turnO = true;
click =0;


let termtowin = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];





boxes.forEach((box) => {
    box.addEventListener("click", () => {
    
    if (turnO) {
        box.innerText = "O";
        turnO = false;
        click++
        
    } else {
        box.innerText = "X";
        turnO = true;
        click++
    }
    
    box.disabled= true;
    checkwinner();

    if(click==9 & !d)
    {

        alert("Game Was Draw !");
        console.log(click);
    }

})});

let Disabledbuton = ()=>
{
    for ( let box of boxes)
    {
        box.disabled = true;
    }
}

let enablebutton = ()=>
{
    for (let box of boxes)
    {
        box.disabled=false;
        box.innerText ="";
        click=0;
    }
}



function showwinner(winner)
{
    alert( `Congratulations, Winner is ${winner}`);     
}



let checkwinner=() =>
{
    for(let pattern of termtowin)
    {
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
    
    if (pos1!=""&&pos2!=""&&pos3!="")
    {
        if (pos1===pos2 && pos2===pos3)
        {
        d = true;
            if(turnO)
            {
                showwinner("X");
                
            }
        
            else
            {
                showwinner("O");
            
            }
            Disabledbuton();
        }
    }
}
}

reset.addEventListener("click" , () =>
{
    turnO=true;
    d = false;
    enablebutton();
    
});