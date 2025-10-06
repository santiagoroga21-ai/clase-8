let button = document.querySelector("#button");
let input = document.querySelector("#input");
let output = document.querySelector("#output");

button.addEventListener("click", function(){
    let operation = input.value;
    let components = operation.split(' ')
    console.log(components)
    let result 
    if(components.length === 3){
        let [num1, operator, num2] = components;
        switch(operator){
            case'+':
                result = parseFloat(num1) + parseFloat(num2);
                break;
            case'-':
                result = parseFloat(num1) - parseFloat(num2);
                break;
            case'*':
                result = parseFloat(num1) * parseFloat(num2);
                break;
            case'/':
                if(parseFloat(num2) === 0){
                    output.textContent = "Error: division por cero"
                }
                else{
                    result = parseFloat(num1) / parseFloat(num2);
                }
                break;
            case'sen':
                result = Math.sin(parseFloat(num2));
                break;
            case'cos':
                result = Math.cos(parseFloat(num2));
                break;
            case'tan':
                result = Math.tan(parseFloat(num2));
                break;
            case'sqrt':
                result = Math.sqrt(parseFloat(num2));
                break;
            case'pow':
                result = Math.pow(parseFloat(num1), parseFloat(num2));
                break;
            default:
                output.textContent = "Error: operacion no valida"
                return;
        }
        output.textContent = "Resultado: " + result.toFixed(2);
    

    }
    else{
        output.textContent = "Error: operacion no valida"
    }
})
