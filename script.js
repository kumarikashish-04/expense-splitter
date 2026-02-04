function calculate() {
    const bill = Number(document.getElementById("bill").value);
    const people = Number(document.getElementById("people").value);
    const tip = Number(document.getElementById("tip").value);
    const result = document.getElementById("result");
  
    if (bill <= 0 || people <= 0) {
      result.textContent = "❌ Please enter valid values";
      return;
    }
  
    let totalBill = bill;
  
    if (tip > 0) {
      totalBill += (bill * tip) / 100;
    }
  
    const perPerson = (totalBill / people).toFixed(2);
  
    result.textContent = `Each person pays ₹${perPerson}`;
  }
  