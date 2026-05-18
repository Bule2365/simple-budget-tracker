import { getSavedTransactions, saveToLocalStorage } from "./js/storage.js";
import { renderChart } from "./js/chart.js";
import { renderTransactions, updateSummary, resetForm, showToast } from './js/ui.js';
import { validateTransaction, filterTransactions, exportToCSV } from "./js/transaction.js";

// DOM Selectors
const button = document.getElementById("submitBtn");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const transactionList = document.getElementById("transactionList");
const totalAmount = document.getElementById("totalAmount");
const filterCategory = document.getElementById("filterCategory");
const exportBtn = document.getElementById("exportBtn");
const expenseChart = document.getElementById("expenseChart");
const searchInput = document.getElementById("searchInput");

transactionList.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".btn-delete");
  const editBtn = e.target.closest(".btn-edit");

  if (deleteBtn) {
    const id = deleteBtn.getAttribute("data-id");
    // panggil fungsi delete Anda: deleteTransaction(id);
  }

  if (editBtn) {
    const id = editBtn.getAttribute("data-id");
    // panggil fungsi edit Anda: editTransaction(id);
  }
});

// State Management
let transactions = getSavedTransactions();
let editId = null;

// Core Function: UI Synchronization
function refreshUI() {
  const filtered = filterTransactions(transactions, filterCategory.value, searchInput.value);
  renderTransactions(filtered, transactionList);
  updateSummary(transactions, totalAmount);
  renderChart(transactions, expenseChart);
}

// Form Handlers
function handleAddTransaction() {
  const data = {
    id: editId || Date.now(),
    title: titleInput.value,
    amount: Number(amountInput.value),
    category: categoryInput.value,
  };

  if (!validateTransaction(data)) return;

  if (editId === null) {
    transactions.push(data);
  } else {
    transactions = transactions.map((item) => (item.id === editId ? data : item));
    editId = null;
  }

  saveToLocalStorage(transactions);
  refreshUI();
  resetForm(titleInput, amountInput, categoryInput, button);
}

// Kumpulan Aksi yang diekspos ke objek Window agar bisa diakses oleh atribut onclick HTML
window.appDeleteTransaction = function (id) {
  transactions = transactions.filter((item) => item.id !== id);
  saveToLocalStorage(transactions);
  refreshUI();
};

window.appEditTransaction = function (id) {
  const transaction = transactions.find((item) => item.id === id);
  if (!transaction) return;

  titleInput.value = transaction.title;
  amountInput.value = transaction.amount;
  categoryInput.value = transaction.category;
  editId = id;
  button.textContent = "Update Transaction";
};

// Event Listeners
button.addEventListener("click", handleAddTransaction);
filterCategory.addEventListener("change", refreshUI);
searchInput.addEventListener("input", refreshUI);
exportBtn.addEventListener("click", () => exportToCSV(transactions));


// document.getElementById("submitBtn").addEventListener("click", (e) => {
//   e.preventDefault(); // Mencegah reload halaman

//   const title = document.getElementById("title").value.trim();
//   const amount = document.getElementById("amount").value;
//   const category = document.getElementById("category").value;

//   // // VALIDASI: Tampilkan Error jika ada data kosong
//   // if (!title || !amount || !category) {
//   //   // showToast("Semua kolom harus diisi!", "error");
//   //   return; // Hentikan eksekusi kode di bawahnya
//   // }

//   if (amount <= 0) {
//     showToast("Nominal harus lebih dari 0!", "error");
//     return;
//   }

//   // Jika lolos validasi, masukkan ke data (Simulasi Update Data)
//   const newTransaction = {
//     id: Date.now(),
//     title,
//     amount: Number(amount),
//     category
//   };

//   // ... (proses push ke array atau simpan ke LocalStorage) ...

//   // UX: Tampilkan notifikasi sukses
//   showToast(`Transaksi "${title}" berhasil ditambahkan!`, "success");

//   // Reset form dan render ulang UI
//   // resetForm(...);
//   // renderTransactions(...);
//   // updateSummary(...);
// });

// App Initialization
refreshUI();