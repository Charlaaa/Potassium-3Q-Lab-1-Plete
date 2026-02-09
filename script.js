const e = 2.7183; 
const r = 8.4611*10**-5;

function calculateRateOfGrowth() {
    
    let intialPopulation = Number(document.getElementById("number1").value); 
    let time = Number(document.getElementById("number2").value);
    let finalPopulation = (intialPopulation)*(e)**(r*time); 

    document.getElementById("result").innerText = `The final population is ${finalPopulation}`;
}