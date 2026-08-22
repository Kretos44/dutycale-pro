async function calculatePro() {
    let fob = document.getElementById("fob").value || 0;
    let freight = document.getElementById("freight").value || 0;
    let insurance = document.getElementById("insurance").value || 0;
    let rate = document.getElementById("rate").value || 1500;
    let itemType = document.getElementById("itemType").value;

    let dutyRate = 20;
    if (itemType.includes("35")) dutyRate = 35;
    if (itemType.includes("30")) dutyRate = 30;
    if (itemType.includes("10")) dutyRate = 10;

    // THIS IS THE MAGIC - Send data to Python
    let response = await fetch('/calculate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            fob: fob,
            freight: freight,
            insurance: insurance,
            duty_rate: dutyRate,
            exchange_rate: rate
        })
    });

    // Python will return answer
    let data = await response.json();

    // Show answer from Python
    let totalNaira = data.total_dollar * rate;
    
    document.getElementById("result").innerText = "TOTAL: ₦" + totalNaira.toLocaleString();
    document.getElementById("breakdown").innerHTML = 
        `CIF: $${data.cif}<br>
         Duty (${dutyRate}%): $${data.duty.toFixed(2)}<br>
         VAT: $${data.vat.toFixed(2)}<br>
         Levy: $${data.levy.toFixed(2)}<br>
         <b>Total $: $${data.total_dollar.toFixed(2)}</b><br>
         <small style="color:green;">Calculated by Python Backend ✓</small>`;
}

function shareWhatsApp() {
    let resultText = document.getElementById("result").innerText;
    let breakdownText = document.getElementById("breakdown").innerText;
    let msg = `NCS DutyCalc PRO Result\n${resultText}\n\n${breakdownText}`;
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank");
}