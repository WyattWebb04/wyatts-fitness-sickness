// Get the calculator elements from the HTML
const setsInput = document.getElementById("sets");
const repsInput = document.getElementById("reps");
const workoutType = document.getElementById("workoutType");
const calculateBtn = document.getElementById("calculateBtn");
const results = document.getElementById("results");

function calculateTotal(sets, reps) {
    return sets * reps;
}

function displayWorkout(sets, reps) {
    results.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Your Workout Results";
    results.appendChild(heading);

    for (let i = 1; i <= sets; i++) {
        const setResult = document.createElement("p");
        setResult.textContent = "Set " + i + ": " + reps + " repetitions";
        results.appendChild(setResult);
    }
}

calculateBtn.addEventListener("click", function() {
    const sets = Number(setsInput.value);
    const reps = Number(repsInput.value);

    // Check for invalid inputs
    if (
        setsInput.value === "" ||
        repsInput.value === "" ||
        !Number.isFinite(sets) ||
        !Number.isFinite(reps) ||
        sets <= 0 ||
        reps <= 0 ||
        !Number.isInteger(sets) ||
        !Number.isInteger(reps)
    ) {
        results.textContent = "Please enter positive whole numbers for both fields.";
        return;
    }


    const total = calculateTotal(sets, reps);

function getWorkoutMessage(type) {
    if (type === "strength") {
        return "Strength Training selected. Focus on controlled movements and good technique.";
    } else {
        return "Muscular Endurance selected. Focus on consistent effort and good technique.";
    }
}

    displayWorkout(sets, reps);


    const workoutMessage = document.createElement("p");
    workoutMessage.textContent = getWorkoutMessage(workoutType.value);

    results.appendChild(workoutMessage);


    if (workoutType.value === "strength") {
        workoutMessage.textContent =
            "Strength Training selected. Focus on controlled movements and good technique.";
    } else {
        workoutMessage.textContent =
            "Muscular Endurance selected. Focus on consistent effort and good technique.";
    }

    results.appendChild(workoutMessage);

    const totalMessage = document.createElement("p");
    totalMessage.textContent = "Total Repetitions: " + total;
    results.appendChild(totalMessage);
});
