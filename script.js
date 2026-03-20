let isDrawing = false;
document.addEventListener("mousedown",  function(){
    isDrawing = true;
});
document.addEventListener("mouseup", function(){
    isDrawing = false
})


const createGrid = function(size){
    for(let i = 0; i < size; i++ ){
    const row = document.createElement("div");
    row.classList.add("row");
    document.getElementById("container").appendChild(row);
    for(let o = 0; o < size; o++){
        const cell = document.createElement("div");
        cell.classList.add("cell")
        row.appendChild(cell);
        cell.addEventListener("mouseenter", function(){
            if(isDrawing){
                cell.style.backgroundColor = "green";
            }
        })
    }
}
}

createGrid(16);

let currentSize = 16;

const container = document.getElementById("container");

const btn = document.createElement("button");
btn.textContent = "Resize";
btn.classList.add("btn");
document.body.appendChild(btn);

const clearButton = document.createElement("button");
clearButton.textContent = "Clear";
clearButton.classList.add("clear-btn")
document.body.appendChild(clearButton);


btn.addEventListener("click", function(){
    let input = prompt("Enter your grid size: ");
    let resizer = parseInt(input);
    currentSize = resizer;

    if(isNaN(resizer)){
        alert("Enter a NUMBER!")
        return;
    }else if(resizer > 100){
        alert("Enter a number, that is less than 100!");
        return;
    }else if(resizer <= 0){
        alert("Enter a number, that is bigger than 0!")
    } else {
        container.innerHTML = "";
        createGrid(resizer);
    }
})

clearButton.addEventListener("click", function(){
    container.innerHTML = ""
    createGrid(currentSize);
})
