function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('result');
    const bmiNumberEl = document.getElementById('bmiNumber');
    const bmiCategoryEl = document.getElementById('bmiCategory');
    
    // Validation
    if (!height || !weight || height <= 0 || weight <= 0) {
        alert('Please enter valid height and weight values');
        return;
    }
    
    // Convert height from cm to meters
    const heightInMeters = height / 100;
    
    // Calculate BMI: weight (kg) / (height (m))^2
    const bmi = weight / (heightInMeters * heightInMeters);
    
    // Display result
    bmiNumberEl.textContent = bmi.toFixed(1);
    
    // Determine category
    let category = '';
    let categoryClass = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'category-underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        categoryClass = 'category-normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        categoryClass = 'category-overweight';
    } else {
        category = 'Obese';
        categoryClass = 'category-obese';
    }
    
    bmiCategoryEl.textContent = category;
    bmiCategoryEl.className = 'bmi-category ' + categoryClass;
    
    // Show result
    resultDiv.classList.remove('hidden');
}

function resetForm() {
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('result').classList.add('hidden');
    document.getElementById('height').focus();
}

// Allow Enter key to calculate
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('weight').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateBMI();
        }
    });
});