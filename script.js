let transactions = [];
const transactionList = document.querySelector('#transactionList');
const budgetForm = document.querySelector('#budgetForm');
const clearAllBtn = document.querySelector('#clearAllBtn');

function updateUI() {
    transactionList.innerHTML = '';
    let totalIncome = 0;
    let totalExpense = 0;

    if (transactions.length === 0) {
        transactionList.innerHTML = '<li>ไม่มีข้อมูลรายการ</li>';
    }

    transactions.forEach((tx, index) => {
        const li = document.createElement('li');
        const colorClass = tx.type === 'รายรับ' ? 'text-income' : 'text-expense';
        li.innerHTML = `
            ${tx.date} - ${tx.title}: <span class="${colorClass}">${tx.amount} บาท</span> (${tx.type})
            <button onclick="deleteItem(${index})">ลบ</button>
        `;
        transactionList.appendChild(li);

        if (tx.type === 'รายรับ') totalIncome += tx.amount;
        else totalExpense += tx.amount;
    });

    const balance = totalIncome - totalExpense;
    document.querySelector('#totalIncome').textContent = totalIncome;
    document.querySelector('#totalExpense').textContent = totalExpense;
    document.querySelector('#balance').textContent = balance;
    
    const alertMsg = document.querySelector('#alertMsg');
    alertMsg.textContent = balance < 0 ? "⚠️ ยอดคงเหลือติดลบ!" : "";
}

function deleteItem(index) {
    if (confirm("ยืนยันการลบรายการนี้?")) {
        transactions.splice(index, 1);
        updateUI();
    }
}

clearAllBtn.addEventListener('click', () => {
    if (confirm("ต้องการลบข้อมูลทั้งหมดใช่หรือไม่?")) {
        transactions = [];
        updateUI();
    }
});

budgetForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.querySelector('#item').value;
    if (title.length > 50) return alert("ชื่อรายการยาวเกินไป");

    transactions.push({
        title: title,
        amount: Number(document.querySelector('#amount').value),
        date: document.querySelector('#date').value,
        type: document.querySelector('#transaction').value
    });
    updateUI();
    budgetForm.reset();
});