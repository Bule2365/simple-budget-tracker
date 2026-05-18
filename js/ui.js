export function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0 // Tambahan untuk mencegah desimal yang tidak perlu
    }).format(angka);
}

export function renderTransactions(data, transactionListElement) {
    // Bersihkan kontainer jika ada re-render
    transactionListElement.innerHTML = "";

    // Menerapkan Empty State yang sesuai dengan CSS .empty-state
    if (data.length === 0) {
        transactionListElement.innerHTML = `
            <div class="empty-state">
                <span style="font-size: 2.5rem; display: block; margin-bottom: 10px;">📭</span>
                <p>Belum ada transaksi. Yuk, catat pengeluaranmu!</p>
            </div>
        `;
        return;
    }

    // PERFOMANCE FIX: Menggunakan map().join('') alih-alih innerHTML += di dalam loop
    // Ini mencegah browser melakukan "reflow/repaint" berulang kali
    const htmlContent = data.map((item, index) => `
        <div class="transaction ${item.category.toLowerCase()}" style="animation-delay: ${index * 0.08}s">
            
            <div class="transaction-info">
                <h3>${item.title}</h3>
                <p>${formatRupiah(item.amount)}</p>
                <small>${item.category}</small>
            </div>

            <div class="transaction-actions">
                <button class="btn-edit" onclick="window.appEditTransaction(${item.id})">✏️ Edit</button>
                <button class="btn-delete" onclick="window.appDeleteTransaction(${item.id})">🗑️ Delete</button>
            </div>

        </div>
    `).join("");

    // Sisipkan sekaligus ke DOM
    transactionListElement.innerHTML = htmlContent;
}

export function updateSummary(transactions, totalAmountElement) {
    const total = transactions.reduce((sum, item) => sum + Number(item.amount), 0);

    // Memberikan trigger animasi scale yang sudah Anda buat di CSS
    totalAmountElement.style.transform = "scale(1.08)";
    totalAmountElement.textContent = formatRupiah(total);

    // Kembalikan ukuran ke normal setelah beberapa milidetik (efek detak jantung / pop)
    setTimeout(() => {
        totalAmountElement.style.transform = "scale(1)";
    }, 200);
}

export function resetForm(titleInput, amountInput, categoryInput, submitBtn) {
    titleInput.value = "";
    amountInput.value = "";
    categoryInput.value = ""; // Mengembalikan ke "Choose Category"
    submitBtn.textContent = "Add Transaction";
}

export function showToast(message, type = "info") {
    // 1. Cek apakah container toast sudah ada, jika belum, buat baru
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    // 2. Buat elemen toast
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    // Tentukan ikon berdasarkan tipe
    const icons = {
        success: "✅",
        error: "🚨",
        info: "💡"
    };

    // 3. Susun struktur HTML di dalam toast
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
    `;

    // 4. Masukkan ke dalam container agar tampil di layar
    container.appendChild(toast);

    // 5. Autodelete & Animasi Keluar (Performance Optimization)
    // Hapus elemen dari layar setelah 3 detik
    setTimeout(() => {
        // Trigger animasi keluar
        toast.style.animation = "slideOutRight 0.4s ease forwards";

        // Dengarkan kapan animasi selesai, baru hapus node HTML-nya
        toast.addEventListener("animationend", () => {
            toast.remove();

            // Bersihkan container jika sudah tidak ada toast lagi
            if (container.childNodes.length === 0) {
                container.remove();
            }
        });
    }, 3000);
}