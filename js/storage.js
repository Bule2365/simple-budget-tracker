export function getSavedTransactions() {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
}

export function saveToLocalStorage(transactions) {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}