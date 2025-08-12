function generateTable() {
    let num1 = parseInt(document.getElementById("num1").value);
    let root = document.getElementById("root");
    let mul = "";
    
    for (let i = 1; i <= 20; i++) {
        mul += `${num1} * ${i} = ${num1 * i}<br>`;
    }
    root.innerHTML = mul;
}
