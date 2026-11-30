const amountInput = document.getElementById("amount");
const descInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const list = document.getElementById("list");
const emptyMsg = document.getElementById("empty");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

// Data localStorage mein save hota hai, refresh par delete nahi hota
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function save() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function money(n) {
  return "$" + n.toFixed(2);
}

function render() {
  list.innerHTML = "";

  transactions
    .slice()
    .reverse()
    .forEach((t) => {
      const li = document.createElement("li");
      li.className = t.type;

      const info = document.createElement("div");
      info.className = "t-info";
      const title = document.createElement("strong");
      title.textContent = t.description;
      const meta = document.createElement("small");
      meta.textContent = t.category + " • " + t.date;
      info.append(title, meta);

      const right = document.createElement("div");
      right.className = "t-right";
      const amount = document.createElement("span");
      amount.className = "t-amount";
      amount.textContent = (t.type === "income" ? "+" : "-") + money(t.amount);
      const del = document.createElement("button");
      del.className = "del";
      del.textContent = "🗑️";
      del.addEventListener("click", () => removeTransaction(t.id));
      right.append(amount, del);

      li.append(info, right);
      list.appendChild(li);
    });

  emptyMsg.style.display = transactions.length ? "none" : "block";

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  totalIncomeEl.textContent = money(income);
  totalExpenseEl.textContent = money(expense);
  balanceEl.textContent = money(income - expense);
}

function addTransaction(type) {
  const amount = parseFloat(amountInput.value);
  const description = descInput.value.trim();

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }
  if (!description) {
    alert("Please enter a description.");
    return;
  }

  transactions.push({
    id: Date.now(),
    type,
    amount,
    description,
    category: categoryInput.value,
    date: new Date().toLocaleDateString(),
  });

  save();
  render();
  amountInput.value = "";
  descInput.value = "";
}

function removeTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  save();
  render();
}

document.getElementById("addIncome").addEventListener("click", () => addTransaction("income"));
document.getElementById("addExpense").addEventListener("click", () => addTransaction("expense"));
document.getElementById("clearAll").addEventListener("click", () => {
  if (transactions.length && confirm("Saara data delete karna hai?")) {
    transactions = [];
    save();
    render();
  }
});

render();