function analyzeTest() {

    let physics =
        Number(document.getElementById("physics").value);

    let chemistry =
        Number(document.getElementById("chemistry").value);

    let maths =
        Number(document.getElementById("maths").value);

    let total =
        physics + chemistry + maths;
    let verdict;

if (total > 220) {
    verdict = "Excellent";
}
else if (total >= 180) {
    verdict = "Good";
}
else if (total >= 120) {
    verdict = "Average";
}
else {
    verdict = "Needs Work";
}

    let strongest = "Physics";
    let highest = physics;

    if (chemistry > highest) {
        highest = chemistry;
        strongest = "Chemistry";
    }

    if (maths > highest) {
        highest = maths;
        strongest = "Maths";
    }

    let weakest = "Physics";
    let lowest = physics;

    if (chemistry < lowest) {
        lowest = chemistry;
        weakest = "Chemistry";
    }

    if (maths < lowest) {
        lowest = maths;
        weakest = "Maths";
    }

   document.getElementById("output").innerText =
    "Total Score: " + total +
    " | Strongest: " + strongest +
    " | Weakest: " + weakest +
    " | Verdict: " + verdict;

    let testData = {
        total: total,
        strongest: strongest,
        weakest: weakest
    };

    let tests =
        JSON.parse(localStorage.getItem("tests")) || [];

    tests.push(testData);

    localStorage.setItem(
        "tests",
        JSON.stringify(tests)
    );

    displayTests();
}

function displayTests() {

    let tests =
        JSON.parse(localStorage.getItem("tests")) || [];

    let history =
        document.getElementById("history");

    history.innerHTML = "";

    for (let test of tests) {

        let item =
            document.createElement("li");

        item.innerText =
            "Score: " + test.total +
            " | Strongest: " + test.strongest +
            " | Weakest: " + test.weakest;

        history.appendChild(item);
    }
}

displayTests();
displayGraph();
function displayGraph() {

    let tests =
        JSON.parse(localStorage.getItem("tests")) || [];

    let graph =
        document.getElementById("graph");

    graph.innerHTML = "";

    for (let test of tests) {

        let bar =
            document.createElement("div");

        bar.className = "bar";

        bar.style.width =
            test.total + "px";

        bar.innerText =
            test.total;

        graph.appendChild(bar);
    }
}
function clearHistory() {

    let answer = confirm("Are you sure?");

    if (answer) {
        localStorage.removeItem("tests");
        displayTests();
        displayGraph();
    }
}