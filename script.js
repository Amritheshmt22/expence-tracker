async function addExpense() {

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;

    if (title === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    const expense = {
        title: title,
        amount: amount
    };

    await fetch('/add_expense', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(expense)
    });

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    loadExpenses();
}

async function loadExpenses() {

    const response = await fetch('/get_expenses');
    const expenses = await response.json();

    const list = document.getElementById("expense-list");
    const total = document.getElementById("total");

    list.innerHTML = "";

    let totalAmount = 0;

    expenses.forEach(expense => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.title} - ₹${expense.amount}
        `;

        list.appendChild(li);

        totalAmount += parseFloat(expense.amount);
    });

    total.innerText = totalAmount;
}

loadExpenses();