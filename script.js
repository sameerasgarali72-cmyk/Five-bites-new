
// ===================================
// FIVE BITES - EXPENSE SYSTEM
// ===================================

let expenses = JSON.parse(
    localStorage.getItem("fiveBitesExpenses")
) || [];

const paidBy = document.getElementById("paidBy");
const expenseAmount = document.getElementById("expenseAmount");
const expenseDescription = document.getElementById("expenseDescription");
const splitBetween = document.getElementById("splitBetween");
const addExpenseButton = document.getElementById("addExpenseButton");
const totalExpense = document.getElementById("totalExpense");
const transactionList = document.getElementById("transactionList");
const expenseMessage = document.getElementById("expenseMessage");

function saveExpenses() {
    localStorage.setItem(
        "fiveBitesExpenses",
        JSON.stringify(expenses)
    );
}

function renderExpenses() {

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    totalExpense.textContent = total.toFixed(2);

    if (expenses.length === 0) {
        transactionList.innerHTML =
            "<p>No expenses recorded yet.</p>";
        return;
    }

    transactionList.innerHTML = "";

    [...expenses].reverse().forEach(expense => {

        const item = document.createElement("div");
        item.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("h4");
        title.textContent = expense.description;

        const details = document.createElement("p");
        details.textContent =
            "Paid by " + expense.paidBy +
            " • Split: " + expense.splitBetween.join(", ");

        const amount = document.createElement("div");
        amount.className = "transaction-amount";
        amount.textContent = "₹" + expense.amount.toFixed(2);

        info.appendChild(title);
        info.appendChild(details);
        item.appendChild(info);
        item.appendChild(amount);

        transactionList.appendChild(item);
    });
}

addExpenseButton.addEventListener("click", function () {

    const payer = paidBy.value;
    const amount = Number(expenseAmount.value);
    const description = expenseDescription.value.trim();

    const selectedFriends = Array.from(
        splitBetween.selectedOptions
    ).map(option => option.value);

    if (!payer || !amount || amount <= 0 || !description) {
        expenseMessage.textContent =
            "Please fill all expense details correctly.";
        expenseMessage.style.color = "#e31837";
        return;
    }

    if (selectedFriends.length === 0) {
        expenseMessage.textContent =
            "Please select at least one friend for splitting.";
        expenseMessage.style.color = "#e31837";
        return;
    }

    const newExpense = {
        paidBy: payer,
        amount: amount,
        description: description,
        splitBetween: selectedFriends,
        date: new Date().toLocaleDateString("en-IN")
    };

    expenses.push(newExpense);

    saveExpenses();
    renderExpenses();

    paidBy.value = "";
    expenseAmount.value = "";
    expenseDescription.value = "";

    Array.from(splitBetween.options).forEach(option => {
        option.selected = false;
    });

    expenseMessage.textContent = "Expense added successfully!";
    expenseMessage.style.color = "green";
});

renderExpenses();

// ===================================
// END OF EXPENSE SYSTEM
// ===================================
