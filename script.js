$(document).ready(() => {

    $("#btn").click(calculateBmi);

    $(document).keypress(function (e) {
        if (e.key === "Enter") {
            calculateBmi();
        }
    });

    $("#height, #weight").on("input", clearResult);
});

function clearResult() {
    const height = $("#height").val();
    const weight = $("#weight").val();

    if (height === "" || weight === "") {
        $("#result").fadeOut(150, function () {
            $(this).text("");
        });
    }
}

function calculateBmi() {
    const height = parseFloat($("#height").val());
    const weight = parseFloat($("#weight").val());
    const result = $("#result");

    result.stop(true, true);

    if (!height || height <= 0) {
        showError("Enter a valid height!");
        return;
    }
    if (!weight || weight <= 0) {
        showError("Enter a valid weight!");
        return;
    }

    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    let text = "";
    let color = "";

    if (bmi < 18.5) {
        text = `Underweight: ${bmi}`;
        color = "#d29e00";
    } 
    else if (bmi < 24.9) {
        text = `Normal: ${bmi}`;
        color = "#1ca742";
    } 
    else if (bmi < 29.9) {
        text = `Overweight: ${bmi}`;
        color = "#ff7b00";
    } 
    else if (bmi < 34.9) {
        text = `Obesity (Class I): ${bmi}`;
        color = "#d9534f";
    } 
    else {
        text = `Obesity (Class II): ${bmi}`;
        color = "#c82333";
    }

    result
        .hide()
        .css("color", color)
        .text(text)
        .fadeIn(300);
}

function showError(msg) {
    $("#result")
        .stop(true, true)
        .css("color", "#c82333")
        .hide()
        .text(msg)
        .fadeIn(200);
}