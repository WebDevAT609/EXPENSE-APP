// data stored here
let expense = JSON.parse(localStorage.getItem("expense")) || [];

// select elements
let form = document.getElementById("expense-form");
let expTitle = document.getElementById("expense-title");
let expAmount = document.getElementById("amount");
let submitBtn = document.getElementById("submit");
let expList = document.getElementById("expense-list");
let totalExp = document.getElementById("total");

// add expenses

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newExpense = {
    id: Date.now(),
    title: expTitle.value,
    amount: Number(expAmount.value),
  };
  expense.push(newExpense);
  localStorage.setItem("expense", JSON.stringify(expense));
  renderExpense();
  form.reset();
});

// render Expense

function renderExpense(){
    expList.innerHTML = "";
    let total = 0;

    expense.forEach((expense) => {
       const li = document.createElement("li");
       li.innerHTML = `${expense.title} - ₹${expense.amount}
       <button id="delBtn" onclick = "deleteExpense(${expense.id})">X</button>` ;
       expList.appendChild(li)      
       total += expense.amount
    });

    totalExp.textContent = total;
}

// Delete Expense
function deleteExpense(id){
    expense = expense.filter(exp => exp.id !== id);
    localStorage.setItem("expense", JSON.stringify(expense));
    renderExpense()
}

renderExpense(expense)
