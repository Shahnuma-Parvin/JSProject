const form = document.querySelector('form');
const result = document.getElementById('result');
form.addEventListener('submit', function(event) {
  event.preventDefault();
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value) / 100;
  // validation
  if (height== "" || height <= 0 || isNaN(height)) {
    result.innerHTML = "Please enter a valid height.";
  }
  if (weight == "" || weight <= 0 || isNaN(weight)) {
    results.innerHTML = "Please enter a valid weight.";
  }
  else{
    // BMI calculator
    let bmi = (weight / (height * height)/10000).toFixed(2);
     //  show result
     let category = "";
     if (bmi < 18.6) {
       category = "Underweight";
     } 
     else if (bmi >= 18.6 && bmi <= 24.9){
       category = "Normal weight";
     } 
     else {
       category = "overweight";
     }
  
    results.innerHTML = `Your BMI is ${bmi} and you are ${category}.`;
    }
});
