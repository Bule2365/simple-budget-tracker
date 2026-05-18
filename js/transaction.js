import { showToast } from "./ui.js";

export function validateTransaction(data) {
    if (!data.title) {
        showToast("Title wajib diisi", "error");
        return false;
    }
    if (!data.amount || data.amount <= 0) {
        showToast("Amount harus lebih dari 0", "error");
        return false;
    }
    if (!data.category) {
        showToast("Category wajib dipilih", "error");
        return false;
    }
    return true;
}

export function filterTransactions(transactions, categoryValue, searchValue) {
    let filtered = transactions;

    if (categoryValue !== "all") {
        filtered = filtered.filter((item) => item.category === categoryValue);
    }

    if (searchValue) {
        const searchLower = searchValue.toLowerCase();
        filtered = filtered.filter((item) => item.title.toLowerCase().includes(searchLower));
    }

    return filtered;
}

export function exportToCSV(transactions) {
    const headers = ["Title", "Amount", "Category"];
    const rows = transactions.map((item) => [item.title, item.amount, item.category]);
    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
}