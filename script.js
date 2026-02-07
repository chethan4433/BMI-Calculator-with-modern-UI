function calculateBMI() {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);
    const result = document.getElementById("result");

    if (!weight || !height) {
        result.textContent = "Please enter valid values";
        result.className = "result";
        return;
    }

    const heightM = height / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(2);

    let category = "";
    let className = "";

    if (bmi < 18.5) {
        category = "Underweight";
        className = "underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
        className = "normal";
    } else if (bmi < 30) {
        category = "Overweight";
        className = "overweight";
    } else {
        category = "Obese";
        className = "obese";
    }

    result.textContent = `BMI: ${bmi} (${category})`;
    result.className = `result ${className}`;

    showCalories(weight);
}

function showCalories(weight) {
    // Simple estimation (interview-friendly logic)
    const maintain = Math.round(weight * 30);
    const reduce = maintain - 500;
    const gain = maintain + 500;

    document.getElementById("maintain").textContent = maintain + " kcal";
    document.getElementById("reduce").textContent = reduce + " kcal";
    document.getElementById("gain").textContent = gain + " kcal";

    document.getElementById("caloriesSection").style.display = "block";
}
