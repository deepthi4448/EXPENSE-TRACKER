const form = document.getElementById("transaction-form"); 
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const transactionList = document.getElementById("transaction-list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let totalincome = 0;
let totalexpense = 0;



form.addEventListener("submit", addTransaction);

function addTransaction(event) {
    event.preventDefault();
    
    const description = text.value;
    const transactionAmount = Number(amount.value);
    const transactionType = type.value;

    const li = document.createElement("li");


    li.classList.add("transaction");
    li.classList.add(transactionType);

    li.innerHTML = `
    <span> ${description}</span>
    <span>₹${transactionAmount}</span>
    <button class="delete-btn">X</button>
    `;

      const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    transactionList.appendChild(li);

    if(transactionType === "income"){
        totalincome += transactionAmount;
    }else{
        totalexpense += transactionAmount;
    }

    income.textContent = `₹${totalincome}`;
    expense.textContent = `₹${totalexpense}`;

    const currentBalance = totalincome - totalexpense;
    balance.textContent = `₹${currentBalance}`;


    

    text.value = "income";
    amount.value = "";
    type.value = "";
}

