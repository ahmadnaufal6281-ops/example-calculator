function calculateIntegral() {
    const func = document.getElementById("functionInput").value;
    const a = document.getElementById("lowerLimit").value;
    const b = document.getElementById("upperLimit").value;

    if (!func) {
        alert("Masukkan fungsi terlebih dahulu");
        return;
    }

    // Parsing fungsi sederhana (polinomial)
    let terms = func.replace(/-/g, "+-").split("+");
    let integral = [];
    let resultValue = 0;

    terms.forEach(term => {
        term = term.trim();
        if (term === "") return;

        let coef = 1;
        let power = 0;

        if (term.includes("x")) {
            let parts = term.split("x");
            coef = parts[0] === "" || parts[0] === "+" ? 1 :
                   parts[0] === "-" ? -1 : parseFloat(parts[0]);
            power = parts[1]?.includes("^") ? parseInt(parts[1].replace("^","")) : 1;
        } else {
            coef = parseFloat(term);
            power = 0;
        }

        let newPower = power + 1;
        let newCoef = coef / newPower;
        integral.push(`${newCoef}x^${newPower}`);

        if (a !== "" && b !== "") {
            resultValue += newCoef * (Math.pow(b, newPower) - Math.pow(a, newPower));
        }
    });

    let resultText = `Integral: ∫ f(x) dx = ${integral.join(" + ")} + C`;

    if (a !== "" && b !== "") {
        resultText += `<br>Hasil Integral Tentu = ${resultValue.toFixed(2)}`;
    }

    document.getElementById("result").innerHTML = resultText;
}
