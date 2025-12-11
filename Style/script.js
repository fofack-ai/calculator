const calculer = document.getElementById('calculer');
const clearAll = document.getElementById('clearAll');
const interfaceVide = document.getElementById('interface-vide');
const interfaceResult = document.getElementById('interface-result');

calculer.addEventListener('click', function (e) {
    e.preventDefault();

    const montantInput = document.getElementById('montant');
    const montantError = document.getElementById('euro-error');
    const euroSpan = document.getElementById('span_euro');

    const yearInput = document.getElementById('year');
    const pourcentInput = document.getElementById('pourcent');
    const yearPourcentError = document.getElementById('year_pourcent_error');
    const yearSpan = document.getElementById('span_year');
    const pourcentSpan = document.getElementById('span_pourcent');

    const radios = document.getElementsByName('query');
    const radioError = document.getElementById('radio-error');

    // Reset erreurs
    montantError.style.display = "none";
    yearPourcentError.style.display = "none";
    radioError.style.display = "none";

    const resetStyle = (input, span) => {
        input.style.border = "1px solid var(--Slate-500)";
        span.style.backgroundColor = "var(--Slate-500)";
    };
    resetStyle(montantInput, euroSpan);
    resetStyle(yearInput, yearSpan);
    resetStyle(pourcentInput, pourcentSpan);

    let isValid = true;

    // Vérifications
    if (montantInput.value.trim() === "") {
        montantError.style.display = "block";
        montantInput.style.border = "2px solid var(--Red)";
        euroSpan.style.backgroundColor = "var(--Red)";
        isValid = false;
    }

    if (yearInput.value.trim() === "" || pourcentInput.value.trim() === "") {
        yearPourcentError.style.display = "block";
        if (yearInput.value.trim() === "") {
            yearInput.style.border = "2px solid var(--Red)";
            yearSpan.style.backgroundColor = "var(--Red)";
        }
        if (pourcentInput.value.trim() === "") {
            pourcentInput.style.border = "2px solid var(--Red)";
            pourcentSpan.style.backgroundColor = "var(--Red)";
        }
        isValid = false;
    }

    let checkedValue = null;
    for (let r of radios) {
        if (r.checked) checkedValue = r.value;
    }
    if (!checkedValue) {
        radioError.style.display = "block";
        isValid = false;
    }

    if (!isValid) return;

    // --- Calcul du remboursement ---
    const principal = parseFloat(montantInput.value);
    const years = parseFloat(yearInput.value);
    const rate = parseFloat(pourcentInput.value) / 100 / 12;
    const months = years * 12;

    let monthlyPayment, totalRepay;

    if (checkedValue === "repayment") {
        monthlyPayment = (principal * rate) / (1 - Math.pow(1 + rate, -months));
        totalRepay = monthlyPayment * months;
    } else {
        monthlyPayment = principal * rate;
        totalRepay = monthlyPayment * months;
    }

    // --- Affichage du résultat ---
    document.getElementById('monthly-payment').textContent = "£" + monthlyPayment.toFixed(2);
    document.getElementById('total-repay').textContent = "£" + totalRepay.toFixed(2);

    interfaceVide.style.display = "none";
    interfaceResult.style.display = "flex";
});

// Réinitialiser tout
clearAll.addEventListener('click', () => {
    document.querySelectorAll("input[type='text']").forEach(i => i.value = "");
    document.querySelectorAll(".error").forEach(e => e.style.display = "none");
    document.querySelectorAll(".none").forEach(r => r.checked = false);

    interfaceVide.style.display = "flex";
    interfaceResult.style.display = "none";
});
