let gradesList = [15, 12, 18, 14, 160];

function findAvg(gradesList) {

    let result = 0;

    for (let i of gradesList) {
        result += i;
    }

    let average = result / gradesList.length;

    console.log("Average:", average);

    checkResult(average);
}

function checkResult(average) {

    if (average > 65) {
        console.log("You passed");
    } else {
        console.log("You failed and must repeat the course");
    }
}

findAvg(gradesList);