// DATABASE RAHASIA (Gunakan Username & Password asli Bos)
const SECRETS = {
    user: "66740bc98db09009125649c9cb0500900082e8b40423ef56d1837c08b39d4639",
    pass: "6b4cd84fcae2d87c1b7d2c46d4a0959276dd57828421e18bf0b8d0c917dbe42a"
};

// Data Sistem
let koin = localStorage.getItem('koin') ? parseInt(localStorage.getItem('koin')) : 0;
let nickname = localStorage.getItem('nickname') || "PLAYER";
let backpack = JSON.parse(localStorage.getItem('backpack')) || [];
let winnerHistory = JSON.parse(localStorage.getItem('admin_history')) || [];

// Sistem Redeem (Simpan di LocalStorage agar tidak hilang saat refresh)
let redeemDatabase = JSON.parse(localStorage.getItem('redeem_db')) || { "FGTASQS": 100 };

document.getElementById('buyerName').value = nickname;
updateDisplay(); updateBackpack(); startFakeWinner();

// --- FITUR UNTUK BUYER ---
function redeemKoin() {
    let kode = prompt("MASUKKAN KODE REDEEM:").toUpperCase();
    if (redeemDatabase[kode]) {
        let jumlah = redeemDatabase[kode];
        koin += jumlah;
        delete redeemDatabase[kode]; // Kode hangus setelah dipakai
        localStorage.setItem('redeem_db', JSON.stringify(redeemDatabase));
        updateDisplay();
        alert("BERHASIL! + " + jumlah + " KOIN DITAMBAHKAN.");
    } else {
        alert("KODE SALAH ATAU SUDAH KADALUARSA!");
    }
}

// --- FITUR UNTUK ADMIN (KLIK OWNER: FAJAR AP) ---
function activateAdmin() {
    let u = prompt("USER:");
    let p = prompt("PASS:");
    
    if (CryptoJS.SHA256(u).toString() === SECRETS.user && CryptoJS.SHA256(p).toString() === SECRETS.pass) {
        let menu = prompt("MENU ADMIN:\n1. TAMBAH KOIN MANUAL\n2. BUAT KODE REDEEM (CUSTOM)\n3. RIWAYAT PEMENANG\n\nPilih nomor:");

        if (menu === "1") {
            let j = prompt("JUMLAH KOIN:");
            if (j) { koin += parseInt(j); updateDisplay(); alert("KOIN DITAMBAHKAN."); }
        } 
        else if (menu === "2") {
            let kCustom = prompt("BUAT KODE (CONTOH: FAJAR777):").toUpperCase();
            let nCustom = prompt("MAU KASIH BERAPA KOIN?");
            redeemDatabase[kCustom] = parseInt(nCustom);
            localStorage.setItem('redeem_db', JSON.stringify(redeemDatabase));
            alert("KODE " + kCustom + " BERHASIL DIBUAT UNTUK " + nCustom + " KOIN!");
        } 
        else if (menu === "3") {
            alert("10 PEMENANG TERAKHIR:\n" + winnerHistory.join("\n"));
        }
    } else { alert("AKSES DITOLAK!"); }
}

// --- SISTEM GACHA & FAKE WINNER ---
function spinGacha() {
    if (koin < 1) return alert("SALDO HABIS! REDEEM KODE ATAU TOP UP.");
    koin--; updateDisplay();
    // ... (Logika spin sama seperti sebelumnya) ...
    // Tambahkan log pemenang ke history
    let log = nickname + " DAPAT " + hadiah + " (" + new Date().toLocaleTimeString() + ")";
    winnerHistory.unshift(log);
    if(winnerHistory.length > 10) winnerHistory.pop();
    localStorage.setItem('admin_history', JSON.stringify(winnerHistory));
}

// Fungsi pendukung lainnya...
function updateDisplay() { document.getElementById('userKoin').innerText = koin; localStorage.setItem('koin', koin); }
