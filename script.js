var $ = function (id) { return document.getElementById(id); };
var bln = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];

function hari(n) { var d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + n); return d; }
function tgl(d) { return d.getDate() + " " + bln[d.getMonth()] + " " + d.getFullYear(); }
function aman(t) { return String(t).replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function kodeBaru() { return "KMB-" + Math.random().toString(36).slice(2, 8).toUpperCase(); }
function rupiah(n) { return "Rp" + n.toLocaleString("id-ID"); }
function toast(t) {
  var el = $("toast"); el.textContent = t; el.classList.add("tampil");
  clearTimeout(toast.w); toast.w = setTimeout(function () { el.classList.remove("tampil"); }, 2600);
}

// gambar rak buku (dipakai di login dan beranda)
function rakSVG() {
  var w = [26,20,30,22,28,18,32,24,20,30,22,26,18,28,24], t = [96,120,84,110,92,126,80,104,118,88,112,94,124,86,102];
  var c = ["#f0b323","#5b84c4","#e8e3d3","#2f6a8f","#c8442f","#9fb8e6","#f0b323","#e8e3d3","#5b84c4","#c8442f","#2f6a8f","#f0b323","#9fb8e6","#e8e3d3","#5b84c4"];
  var x = 14, s = '<svg viewBox="0 0 440 150" preserveAspectRatio="xMidYMax meet">';
  for (var i = 0; i < w.length; i++) {
    s += '<rect x="' + x + '" y="' + (136 - t[i]) + '" width="' + w[i] + '" height="' + t[i] + '" rx="2" fill="' + c[i] + '"/>' +
         '<rect x="' + (x + 4) + '" y="' + (146 - t[i]) + '" width="' + (w[i] - 8) + '" height="3" fill="rgba(0,0,0,.2)"/>';
    x += w[i] + 4;
  }
  return s + '<rect x="0" y="136" width="440" height="14" fill="#f0b323"/></svg>';
}
$("rakLogin").innerHTML = rakSVG();
$("rakHero").innerHTML = rakSVG();

// data buku
var buku = [
  { id: 1, judul: "Pemrograman Web Dasar", penulis: "Rina Wulandari", kat: "Teknologi", thn: 2022, warna: "#1b3f7a" },
  { id: 2, judul: "Basis Data Relasional", penulis: "Budi Santoso", kat: "Teknologi", thn: 2021, warna: "#2f6a8f" },
  { id: 3, judul: "Desain Antarmuka Pengguna", penulis: "Dewi Anggraini", kat: "Desain", thn: 2023, warna: "#7a3b57" },
  { id: 4, judul: "Pengantar Ekonomi Mikro", penulis: "Hadi Prasetyo", kat: "Ekonomi", thn: 2020, warna: "#7a6420" },
  { id: 5, judul: "Statistika untuk Penelitian", penulis: "Sari Nugraha", kat: "Sains", thn: 2019, warna: "#3d6b4a" },
  { id: 6, judul: "Manajemen Perpustakaan Digital", penulis: "Agus Setiawan", kat: "Ilmu Perpustakaan", thn: 2022, warna: "#55467f" },
  { id: 7, judul: "Hukum Hak Cipta", penulis: "Lestari Mahendra", kat: "Hukum", thn: 2021, warna: "#8a5a2b" },
  { id: 8, judul: "Algoritma dan Struktur Data", penulis: "Fajar Ramadhan", kat: "Teknologi", thn: 2023, warna: "#1f6f78" }
];

// data peminjam (anggota kelompok)
// proses = sudah ajukan pengembalian (menunggu petugas), kembali = sudah dikonfirmasi petugas
var pinjam = [
  { nama: "Rausan Fikar", npm: "4525210064", email: "", buku: 1, tgl: hari(-3), tempo: hari(4), proses: false, kembali: false },
  { nama: "Mohammad Ekrima Ilham", npm: "4525210039", email: "", buku: 2, tgl: hari(-10), tempo: hari(-3), proses: false, kembali: false },
  { nama: "Muhammad Bryant Ramadhan", npm: "4525210044", email: "", buku: 3, tgl: hari(-12), tempo: hari(-5), proses: false, kembali: true, kode: "KMB-7QX2LA", denda: 0, terkirim: false },
  { nama: "Rassya Wicaksana", npm: "4525210062", email: "", buku: 4, tgl: hari(-2), tempo: hari(5), proses: false, kembali: false },
  { nama: "Adityawan Syahputra", npm: "4525210001", email: "", buku: 5, tgl: hari(-20), tempo: hari(-6), proses: false, kembali: false },
  { nama: "Muhammad Triyana Rojin", npm: "4525210082", email: "", buku: 6, tgl: hari(-5), tempo: hari(2), proses: false, kembali: false },
  { nama: "Rizki Nurfajri Abdillah", npm: "4524210093", email: "", buku: 7, tgl: hari(-9), tempo: hari(-2), proses: false, kembali: true, kode: "KMB-M4T9ZE", denda: 0, terkirim: false }
];

function cariBuku(id) { return buku.filter(function (b) { return b.id == id; })[0]; }
function aktif(id) { return pinjam.filter(function (p) { return p.buku == id && !p.kembali; })[0]; }
function status(p) {
  if (p.kembali) return "Dikembalikan";
  if (p.proses) return "Proses Kembali";
  return p.tempo < hari(0) ? "Terlambat" : "Dipinjam";
}
function kelas(s) {
  return { "Dikembalikan": "t-kembali", "Proses Kembali": "t-proses", "Terlambat": "t-telat" }[s] || "t-pinjam";
}
function hitungDenda(p) {
  var telat = Math.round((hari(0) - p.tempo) / 86400000);
  return telat > 0 ? telat * 1000 : 0;
}

// login (admin / admin)
// akun (disimpan di browser)
var akun = [
  { nama: "Administrator", user: "admin", pass: "admin", role: "admin" },
  { nama: "Rausan Fikar", user: "mahasiswa", pass: "mahasiswa", role: "mahasiswa", npm: "4525210064" }
];
try { akun = akun.concat(JSON.parse(localStorage.getItem("akunBaru") || "[]")); } catch (x) {}
var user = null;
function cariAkun(u) { return akun.filter(function (a) { return a.user == u.toLowerCase(); })[0]; }
function lihat() { return user && user.role != "admin" ? pinjam.filter(function (p) { return p.npm == user.npm; }) : pinjam; }
function masuk(a) {
  user = a;
  var adm = a.role == "admin";
  document.body.className = adm ? "r-a" : "r-m";
  $("uInfo").innerHTML = "Masuk sebagai <b>" + aman(a.nama) + "</b><em class='peran'>" + (adm ? "Admin" : "Mahasiswa") + "</em>";
  $("uAv").textContent = a.nama.charAt(0).toUpperCase();
  $("jData").textContent = adm ? "Data Peminjam" : "Pinjaman Saya";
  $("kData").textContent = adm ? "Daftar semua peminjaman beserta statusnya." : "Daftar buku yang kamu pinjam.";
  $("nama").value = adm ? "" : a.nama; $("npm").value = adm ? "" : a.npm;
  $("nama").readOnly = $("npm").readOnly = !adm;
  $("login").classList.add("hidden"); $("app").classList.remove("hidden");
  buka("beranda"); segarkan();
}
$("keDaftar").onclick = function () { $("fLogin").classList.add("hidden"); $("fDaftar").classList.remove("hidden"); };
$("keLogin").onclick = function () { $("fDaftar").classList.add("hidden"); $("fLogin").classList.remove("hidden"); };
$("fDaftar").onsubmit = function (e) {
  e.preventDefault();
  var nama = $("dNama").value.trim(), npm = $("dNpm").value.trim(), u = $("dUser").value.trim().toLowerCase(), p = $("dPass").value;
  var salah = !nama || !npm || !u || !p ? "Semua kolom harus diisi."
    : !/^[0-9]{10}$/.test(npm) ? "NPM harus 10 digit angka."
    : !/^[a-z0-9_.]{3,20}$/.test(u) ? "Username 3-20 karakter: huruf, angka, titik, atau garis bawah."
    : p.length < 4 ? "Password minimal 4 karakter."
    : cariAkun(u) ? "Username sudah dipakai."
    : akun.some(function (a) { return a.npm == npm; }) ? "NPM sudah terdaftar."
    : "";
  if (salah) { $("dErr").textContent = salah; return; }
  var baru = { nama: nama, user: u, pass: p, role: "mahasiswa", npm: npm };
  akun.push(baru);
  try { localStorage.setItem("akunBaru", JSON.stringify(akun.slice(2))); } catch (x) {}
  $("fDaftar").reset(); $("dErr").textContent = "";
  try { sessionStorage.setItem("login", u); } catch (x) {}
  masuk(baru);
  toast("Akun dibuat. Selamat datang, " + nama + "!");
};
$("mata").onclick = function () {
  $("pass").type = $("pass").type == "password" ? "text" : "password";
};
$("fLogin").onsubmit = function (e) {
  e.preventDefault();
  var a = cariAkun($("user").value.trim());
  if (a && a.pass == $("pass").value) {
    try { sessionStorage.setItem("login", a.user); } catch (x) {}
    $("err").textContent = "";
    masuk(a);
  } else {
    $("err").textContent = "Username atau password salah.";
    $("fLogin").classList.remove("geser");
    void $("fLogin").offsetWidth;
    $("fLogin").classList.add("geser");
  }
};
$("keluar").onclick = function (e) {
  e.preventDefault();
  try { sessionStorage.removeItem("login"); } catch (x) {}
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
  $("fLogin").reset(); user = null; document.body.className = "";
  $("fDaftar").classList.add("hidden"); $("fLogin").classList.remove("hidden");
  $("err").textContent = "";
};
try { var su = sessionStorage.getItem("login"); if (su && cariAkun(su)) masuk(cariAkun(su)); } catch (x) {}

// pindah halaman
function buka(h) {
  document.querySelectorAll(".hal").forEach(function (s) { s.classList.remove("tampil"); });
  $("h-" + h).classList.add("tampil");
  document.querySelectorAll("#menu a[data-h]").forEach(function (a) {
    a.classList.toggle("aktif", a.dataset.h == h);
  });
  $("menu").classList.remove("buka");
  window.scrollTo(0, 0);
}
document.querySelectorAll("#menu a[data-h]").forEach(function (a) {
  a.onclick = function (e) { e.preventDefault(); buka(a.dataset.h); };
});
$("tbMenu").onclick = function () { $("menu").classList.toggle("buka"); };
$("fCari").onsubmit = function (e) {
  e.preventDefault();
  $("cari").value = $("cariB").value;
  tampilBuku();
  buka("katalog");
};

// chip filter
var fKat = "", fSt = "", fStP = "";
function buatChip(wadah, daftar, aktifVal, pilih) {
  $(wadah).innerHTML = daftar.map(function (d) {
    return '<button type="button" class="chip' + (d.v === aktifVal ? ' on' : '') + '" data-v="' + d.v + '">' +
      (d.warna ? '<span class="dot" style="background:' + d.warna + '"></span>' : '') +
      d.t + '<span class="n">' + d.n + '</span></button>';
  }).join("");
  $(wadah).onclick = function (e) {
    var c = e.target.closest(".chip");
    if (c) pilih(c.dataset.v);
  };
}
function chipBuku() {
  var kats = [];
  buku.forEach(function (b) { if (kats.indexOf(b.kat) < 0) kats.push(b.kat); });
  var dk = [{ v: "", t: "Semua kategori", n: buku.length }].concat(kats.map(function (k) {
    return { v: k, t: k, n: buku.filter(function (b) { return b.kat == k; }).length };
  }));
  var ada = buku.filter(function (b) { return !aktif(b.id); }).length;
  var ds = [
    { v: "", t: "Semua status", n: buku.length },
    { v: "1", t: "Tersedia", n: ada, warna: "#1b7a3a" },
    { v: "0", t: "Dipinjam", n: buku.length - ada, warna: "#d99a00" }
  ];
  buatChip("chipKat", dk, fKat, function (v) { fKat = v; tampilBuku(); });
  buatChip("chipSt", ds, fSt, function (v) { fSt = v; tampilBuku(); });
}
function chipPeminjam() {
  var daftar = ["Dipinjam", "Terlambat", "Proses Kembali", "Dikembalikan"];
  var warna = { "Dipinjam": "#d99a00", "Terlambat": "#b3261e", "Proses Kembali": "#1b3f7a", "Dikembalikan": "#8a94a3" };
  var d = [{ v: "", t: "Semua status", n: lihat().length }].concat(daftar.map(function (s) {
    return { v: s, t: s, n: lihat().filter(function (p) { return status(p) == s; }).length, warna: warna[s] };
  }));
  buatChip("chipStP", d, fStP, function (v) { fStP = v; tampilTabel(); });
}

// katalog
function tampilBuku() {
  var q = $("cari").value.toLowerCase();
  var hasil = buku.filter(function (b) {
    var ada = aktif(b.id) ? "0" : "1";
    return (b.judul + " " + b.penulis).toLowerCase().indexOf(q) > -1 && (!fKat || b.kat == fKat) && (!fSt || ada == fSt);
  });
  $("daftar").innerHTML = hasil.map(function (b) {
    var p = aktif(b.id);
    return '<div class="buku"><div class="sampul" style="background-color:' + b.warna + '"><small>' + b.kat + '</small><b>' + b.judul + '</b></div>' +
      '<div class="info"><b>' + b.penulis + '</b><span>Terbit ' + b.thn + '</span>' +
      '<span class="tag ' + (p ? 't-pinjam' : 't-ada') + '">' + (p ? 'Sedang dipinjam' : 'Tersedia') + '</span>' +
      (p ? '<div class="oleh">Dipinjam oleh <b>' + aman(p.nama) + '</b><br>Kembali: ' + tgl(p.tempo) + '</div>' : '') +
      '<button class="btn kecil" data-id="' + b.id + '"' + (p ? ' disabled' : '') + '>Pinjam</button></div></div>';
  }).join("");
  $("kosong").classList.toggle("hidden", hasil.length > 0);
  chipBuku();
}
$("cari").oninput = tampilBuku;
$("daftar").onclick = function (e) {
  var id = e.target.dataset.id;
  if (id) { isiPilihan(); $("pilih").value = id; buka("form"); }
};

// form peminjaman
function isiPilihan() {
  $("pilih").innerHTML = '<option value="">-- pilih buku --</option>' +
    buku.filter(function (b) { return !aktif(b.id); })
        .map(function (b) { return '<option value="' + b.id + '">' + b.judul + '</option>'; }).join("");
}
function pesan(t, salah) {
  $("notif").textContent = t;
  $("notif").className = salah ? "salah" : "";
  $("notif").style.display = "block";
}
$("fPinjam").onsubmit = function (e) {
  e.preventDefault();
  var nama = $("nama").value.trim(), npm = $("npm").value.trim(), email = $("emailP").value.trim(), id = $("pilih").value;
  if (!nama || !npm || !id) return pesan("Nama, NPM, dan buku harus diisi.", true);
  if (!/^[0-9]{10}$/.test(npm)) return pesan("NPM harus 10 digit angka.", true);
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return pesan("Format email belum benar.", true);
  var tempo = hari(parseInt($("lama").value));
  pinjam.push({ nama: nama, npm: npm, email: email, buku: id, tgl: hari(0), tempo: tempo, proses: false, kembali: false });
  pesan("Berhasil. Batas pengembalian: " + tgl(tempo), false);
  $("fPinjam").reset();
  if (user.role != "admin") { $("nama").value = user.nama; $("npm").value = user.npm; }
  segarkan();
};

// data peminjam
function tampilTabel() {
  var q = $("cariP").value.toLowerCase(), no = 0, isi = "";
  pinjam.forEach(function (p, i) {
    var b = cariBuku(p.buku), st = status(p);
    if ((p.nama + p.npm + b.judul).toLowerCase().indexOf(q) < 0 || (fStP && st != fStP) || (user && user.role != "admin" && p.npm != user.npm)) return;
    var aksi = "-";
    if (st == "Dipinjam" || st == "Terlambat") {
      aksi = '<button class="btn kecil" data-aksi="kembali" data-i="' + i + '">Kembalikan</button>';
    } else if (st == "Proses Kembali") {
      aksi = '<div class="aksi"><button class="btn garis kecil" data-aksi="qr" data-i="' + i + '">Lihat QR</button>' +
             (user && user.role == "admin" ? '<button class="btn hijau kecil" data-aksi="ok" data-i="' + i + '">Konfirmasi</button>' : '') + '</div>';
    } else if (p.kode) {
      aksi = '<button class="btn garis kecil" data-aksi="qr" data-i="' + i + '">Lihat bukti</button>';
    }
    isi += '<tr><td>' + (++no) + '</td>' +
      '<td><b>' + aman(p.nama) + '</b><br><small>NPM ' + p.npm + '</small></td>' +
      '<td>' + b.judul + '</td><td>' + tgl(p.tgl) + '</td><td>' + tgl(p.tempo) + '</td>' +
      '<td><span class="tag ' + kelas(st) + '">' + st + '</span>' +
      (st == "Terlambat" ? '<div class="denda">Denda ' + rupiah(hitungDenda(p)) + '</div>' : '') +
      (p.terkirim ? '<div class="mail-ok">Bukti terkirim ke email</div>' : '') + '</td>' +
      '<td>' + aksi + '</td></tr>';
  });
  $("tabel").innerHTML = isi;
  $("kosongP").classList.toggle("hidden", no > 0);
  chipPeminjam();
}
$("cariP").oninput = tampilTabel;
$("tabel").onclick = function (e) {
  var t = e.target.closest("button");
  if (!t) return;
  var i = t.dataset.i, aksi = t.dataset.aksi;
  if (i === undefined) return;
  var p = pinjam[i];
  if (aksi == "kembali") {
    // ajukan pengembalian: buat kode + QR
    p.proses = true;
    p.kode = kodeBaru();
    p.denda = hitungDenda(p);
    p.terkirim = false;
    segarkan();
    bukaBukti(i);
    toast("Pengembalian diajukan. Kode: " + p.kode);
  } else if (aksi == "qr") {
    bukaBukti(i);
  } else if (aksi == "ok") {
    konfirmasi(i);
  }
};
function konfirmasi(i) {
  if (!user || user.role != "admin") return;
  var p = pinjam[i];
  p.proses = false;
  p.kembali = true;
  segarkan();
  toast("Buku \"" + cariBuku(p.buku).judul + "\" sudah dikonfirmasi kembali.");
  if (idxBukti == i && !$("modal").classList.contains("hidden")) bukaBukti(i);
}

// popup bukti pengembalian
var idxBukti = null;
function teksBukti(p) {
  var b = cariBuku(p.buku);
  return "BUKTI PENGEMBALIAN BUKU\nKode: " + p.kode + "\nNama: " + p.nama + "\nNPM: " + p.npm +
         "\nBuku: " + b.judul + "\nTgl pinjam: " + tgl(p.tgl) + "\nJatuh tempo: " + tgl(p.tempo) +
         "\nDenda: " + rupiah(p.denda || 0);
}
function gambarStep(p) {
  var tahap = (status(p) == "Dikembalikan") ? 3 : 2;
  var nama = ["Diajukan", "Serahkan ke petugas", "Selesai"];
  return nama.map(function (n, k) {
    var no = k + 1, kls = no < tahap ? "selesai" : (no == tahap ? (tahap == 3 ? "selesai" : "jalan") : "");
    return '<div class="step ' + kls + '"><i>' + (kls == "selesai" ? "&#10003;" : no) + '</i>' + n + '</div>';
  }).join("");
}
function bukaBukti(i) {
  idxBukti = i;
  var p = pinjam[i], b = cariBuku(p.buku), selesai = p.kembali;
  $("bSub").textContent = selesai ? "Pengembalian buku ini sudah selesai." : "Tunjukkan QR ini ke petugas di loket.";
  $("stepper").innerHTML = gambarStep(p);
  $("bSukses").classList.toggle("hidden", !selesai);
  $("bSukses").textContent = "Buku sudah diterima petugas. Terima kasih!";
  $("bKode").textContent = p.kode;
  $("bRinci").innerHTML =
    '<div><span>Nama</span><b>' + aman(p.nama) + '</b></div>' +
    '<div><span>NPM</span><b>' + p.npm + '</b></div>' +
    '<div><span>Buku</span><b>' + b.judul + '</b></div>' +
    '<div><span>Jatuh tempo</span><b>' + tgl(p.tempo) + '</b></div>' +
    '<div><span>Denda</span><b>' + rupiah(p.denda || 0) + '</b></div>';
  $("bPetunjuk").innerHTML = "<b>Langkah selanjutnya:</b> bawa buku ke loket perpustakaan, tunjukkan QR atau kode ini, lalu petugas menekan Konfirmasi." +
    (p.denda ? " Siapkan pembayaran denda " + rupiah(p.denda) + "." : "");
  ["bPetunjuk", "bOk", "bEmailBox", "bKirim"].forEach(function (id) { $(id).classList.toggle("hidden", selesai); });
  if (user && user.role != "admin") $("bOk").classList.add("hidden");
  $("qr").innerHTML = "";
  if (typeof QRCode !== "undefined") {
    new QRCode($("qr"), { text: teksBukti(p), width: 170, height: 170 });
  } else {
    $("qr").textContent = "QR tidak tampil (periksa koneksi internet). Gunakan kode di bawah.";
  }
  $("bEmail").value = p.email || EMAIL_DEFAULT;
  $("bPesan").style.color = "#b3261e";
  $("bPesan").textContent = "";
  $("modal").classList.remove("hidden");
}
function tutup() { $("modal").classList.add("hidden"); }
$("bTutup").onclick = tutup;
$("modal").onclick = function (e) { if (e.target == $("modal")) tutup(); };
$("bCetak").onclick = function () { window.print(); };
$("bOk").onclick = function () { konfirmasi(idxBukti); };
$("bSalin").onclick = function () {
  var kode = pinjam[idxBukti].kode;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(kode).then(function () { toast("Kode " + kode + " disalin."); },
      function () { toast("Gagal menyalin, salin manual: " + kode); });
  } else { toast("Salin manual: " + kode); }
};
$("bUnduh").onclick = function () {
  var c = $("qr").querySelector("canvas");
  if (!c) { toast("QR belum tersedia (butuh internet)."); return; }
  var a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = "QR-" + pinjam[idxBukti].kode + ".png";
  a.click();
  toast("QR diunduh.");
};
// email penerima bawaan (otomatis terisi di popup)
var EMAIL_DEFAULT = "rausan4525064@univpancasila.ac.id";

// ===== PENGATURAN EMAILJS (isi dengan data akun EmailJS kamu) =====
var EMAILJS = {
  serviceId: "ISI_SERVICE_ID",
  templateId: "ISI_TEMPLATE_ID",
  publicKey: "ISI_PUBLIC_KEY"
};
function emailjsSiap() {
  return typeof emailjs !== "undefined" && EMAILJS.serviceId.indexOf("ISI_") != 0 &&
         EMAILJS.templateId.indexOf("ISI_") != 0 && EMAILJS.publicKey.indexOf("ISI_") != 0;
}
$("bKirim").onclick = function () {
  var email = $("bEmail").value.trim();
  var kotakPesan = $("bPesan");
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    kotakPesan.style.color = "#b3261e";
    kotakPesan.textContent = "Isi alamat email yang benar dulu.";
    return;
  }
  var p = pinjam[idxBukti];
  p.email = email;
  var isi = teksBukti(p) + "\n\nTunjukkan kode ini ke petugas perpustakaan untuk konfirmasi pengembalian.";

  // tekan kedua kali setelah gagal: buka aplikasi email sebagai cadangan
  if (kotakPesan.dataset.cadangan == "1") {
    kotakPesan.dataset.cadangan = "";
    window.location.href = "mailto:" + email +
      "?subject=" + encodeURIComponent("Bukti Pengembalian Buku " + p.kode) +
      "&body=" + encodeURIComponent(isi);
    return;
  }

  // dibuka bukan dari http(s) (file lokal / penampil HP) atau offline: kirim otomatis pasti gagal,
  // jadi langsung buka aplikasi email dengan isi bukti yang sudah terisi
  if (!/^https?:$/.test(location.protocol) || navigator.onLine === false) {
    var subjek = "Bukti Pengembalian Buku " + p.kode;
    kotakPesan.style.color = "#8a6200";
    kotakPesan.textContent = "BELUM terkirim. Pilih Gmail/Mail di menu yang muncul lalu tekan Kirim di sana. Teks bukti juga sudah disalin, tinggal tempel.";
    if (navigator.clipboard) navigator.clipboard.writeText("Kepada: " + email + "\n\n" + isi).catch(function () {});
    if (navigator.share) {
      navigator.share({ title: subjek, text: "Kepada: " + email + "\n\n" + isi }).catch(function () {});
    } else {
      window.location.href = "googlegmail:///co?to=" + encodeURIComponent(email) +
        "&subject=" + encodeURIComponent(subjek) + "&body=" + encodeURIComponent(isi);
      setTimeout(function () {
        window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subjek) +
          "&body=" + encodeURIComponent(isi);
      }, 900);
    }
    return;
  }

  // kalau EmailJS belum diisi, kirim lewat FormSubmit (cukup pakai email penerima)
  if (!emailjsSiap()) {
    $("bKirim").disabled = true;
    kotakPesan.style.color = "#6b7684";
    kotakPesan.textContent = "Mengirim email...";
    var data = {
      _subject: "Bukti Pengembalian Buku " + p.kode,
      _template: "table",
      _captcha: "false",
      Kode: p.kode,
      Nama: p.nama,
      NPM: p.npm,
      Buku: cariBuku(p.buku).judul,
      "Jatuh tempo": tgl(p.tempo),
      Denda: rupiah(p.denda || 0),
      Pesan: "Tunjukkan kode ini ke petugas perpustakaan untuk konfirmasi pengembalian."
    };
    if (email != EMAIL_DEFAULT) data._cc = email;
    fetch("https://formsubmit.co/ajax/" + EMAIL_DEFAULT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
    .then(function (r) { return r.json(); })
    .then(function (r) {
      if (r.success === "true" || r.success === true) {
        p.terkirim = true;
        tampilTabel();
        kotakPesan.style.color = "#1b7a3a";
        kotakPesan.textContent = "Terkirim ke " + EMAIL_DEFAULT + ". Cek inbox atau folder spam.";
        toast("Email terkirim");
      } else {
        // tampilkan pesan asli dari FormSubmit (misalnya perlu aktivasi)
        var msg = String(r.message || "");
        kotakPesan.style.color = "#8a6200";
        if (/activat/i.test(msg)) {
          kotakPesan.textContent = "Email aktivasi sudah dikirim ke " + EMAIL_DEFAULT + ". Buka email itu (cek Spam), klik Activate, lalu kirim lagi.";
        } else {
          kotakPesan.textContent = "FormSubmit: " + (msg || "pengiriman ditolak") + ".";
        }
      }
    })
    .catch(function (err) {
      // gagal sambung (internet mati, file dibuka langsung, atau diblokir ekstensi)
      var dariFile = location.protocol == "file:";
      kotakPesan.style.color = "#b3261e";
      kotakPesan.textContent = "Pengiriman otomatis gagal" +
        (dariFile ? " karena file dibuka langsung. Jalankan lewat Live Server." : ". Periksa internet atau matikan ad-blocker.") +
        " Tekan tombol lagi untuk membuka aplikasi email.";
      kotakPesan.dataset.cadangan = "1";
    })
    .finally(function () { $("bKirim").disabled = false; });
    return;
  }

  // kirim otomatis lewat EmailJS
  $("bKirim").disabled = true;
  kotakPesan.style.color = "#6b7684";
  kotakPesan.textContent = "Mengirim email...";
  emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
    to_email: email,
    kode: p.kode,
    nama: p.nama,
    pesan: isi
  }, { publicKey: EMAILJS.publicKey })
  .then(function () {
    p.terkirim = true;
    tampilTabel();
    kotakPesan.style.color = "#1b7a3a";
    kotakPesan.textContent = "Bukti berhasil dikirim ke " + email;
    toast("Email terkirim ke " + email);
  })
  .catch(function () {
    kotakPesan.style.color = "#b3261e";
    kotakPesan.textContent = "Gagal mengirim. Periksa ID EmailJS dan koneksi internet.";
  })
  .finally(function () { $("bKirim").disabled = false; });
};

function sapaBeranda() {
  if (!user) return;
  var s;
  if (user.role == "admin") {
    var tunggu = pinjam.filter(function (p) { return status(p) == "Proses Kembali"; }).length;
    s = "<h2>Dashboard Admin</h2><p>Ada <b>" + tunggu + "</b> pengembalian menunggu konfirmasi dan <b>" + akun.length + "</b> akun terdaftar. Kelola lewat menu Data Peminjam dan Daftar Akun.</p>";
  } else {
    var saya = lihat(), denda = 0;
    var aktifSaya = saya.filter(function (p) { var t = status(p); return t == "Dipinjam" || t == "Terlambat"; });
    var telat = saya.filter(function (p) { return status(p) == "Terlambat"; });
    telat.forEach(function (p) { denda += hitungDenda(p); });
    s = "<h2>Halo, " + aman(user.nama) + "</h2><p>Kamu sedang meminjam <b>" + aktifSaya.length + "</b> buku" +
      (telat.length ? ", <b>" + telat.length + "</b> terlambat dengan denda <b>" + rupiah(denda) + "</b>." : ", semuanya masih aman.") +
      " Lihat detailnya di menu Pinjaman Saya.</p>";
  }
  $("sapa").innerHTML = s;
}
function tampilAkun() {
  $("tAkun").innerHTML = akun.map(function (a, i) {
    return "<tr><td>" + (i + 1) + "</td><td>" + aman(a.nama) + "</td><td>" + aman(a.user) + "</td><td>" + (a.npm || "-") + "</td><td>" + (a.role == "admin" ? "Admin" : "Mahasiswa") + "</td></tr>";
  }).join("");
}
// statistik beranda
function segarkan() {
  var dipinjam = buku.filter(function (b) { return aktif(b.id); }).length;
  $("s1").textContent = buku.length;
  $("s2").textContent = buku.length - dipinjam;
  $("s3").textContent = dipinjam;
  $("s4").textContent = pinjam.filter(function (p) { return status(p) == "Terlambat"; }).length;
  tampilBuku(); isiPilihan(); tampilTabel(); sapaBeranda(); tampilAkun();
}
segarkan();
