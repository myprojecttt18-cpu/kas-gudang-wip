var DB_URL = 'https://' + 'kas-gudang-wip-5cbe2-default-rtdb.asia-southeast1.firebasedatabase.app/';

var AK = {

 'Unit 1': { u: 'admin1', p: '111' },

 'Unit 2': { u: 'admin2', p: '222' },

 'QRIS': { u: 'adminqris', p: 'qris123' }

};

// Role admin: null | 'Unit 1' | 'Unit 2' | 'QRIS'

var adm = null,

   div = 'Unit 1',

   mn = 'dash',

   dashPage = 'ringkas',

   kas = [],

   agt = [],

   iur = { 'Unit 1': 20000, 'Unit 2': 20000 },

   qrisReq = [],

   qrisDraftImg = '';

 

function $(i) {

 return document.getElementById(i);

}

 

function muatCloud() {

 fetch(DB_URL + 'data.json?t=' + Date.now())

   .then(function(r) { return r.json(); })

   .then(function(d) {

     if (d) {

       kas = d.kas || [];

       agt = d.agt || [];

       iur = d.iur || { 'Unit 1': 20000, 'Unit 2': 20000 };

       qrisReq = d.qrisReq || [];

       if (d.AK) {

         AK['Unit 1'] = d.AK['Unit 1'] || AK['Unit 1'];

         AK['Unit 2'] = d.AK['Unit 2'] || AK['Unit 2'];

         AK['QRIS'] = d.AK['QRIS'] || AK['QRIS'];

       }

     }

     sDiv(div);

   })

   .catch(function() {

     sDiv(div);

   });

}

 

function sv() {

 fetch(DB_URL + 'data.json', {

   method: 'PUT',

   body: JSON.stringify({ kas: kas, agt: agt, iur: iur, AK: AK, qrisReq: qrisReq })

 }).catch(function(e) {

   alert('Gagal simpan: ' + e.message);

 });

}

 

function rp(n) {

 return (n < 0 ? '-Rp ' : 'Rp ') + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

}

 

function isUnitAdmin() {

 return adm === 'Unit 1' || adm === 'Unit 2';

}

 

// Hak kelola iuran/anggota hanya berlaku pada unit yang sesuai dengan admin login

function canManageCurrentUnit() {

 return adm === div;

}

 

function isQrisAdmin() {

 return adm === 'QRIS';

}

 

function tAuth() {

 if (adm) {

   var label = adm === 'QRIS' ? 'Admin QRIS' : 'Admin ' + adm;

   if (confirm('Logout ' + label + '?')) {

     adm = null;

     cek();

     ren();

   }

   return;

 }

 $('lu').value = '';

 $('lp').value = '';

 $('ml').style.display = 'flex';

}

 

function cLog() {

 $('ml').style.display = 'none';

}

 

function dLog() {

 var u = $('lu').value.trim(),

     p = $('lp').value.trim();

 if (u === AK['Unit 1'].u && p === AK['Unit 1'].p) {

   adm = 'Unit 1';

   cLog();

   sDiv('Unit 1');

 } else if (u === AK['Unit 2'].u && p === AK['Unit 2'].p) {

   adm = 'Unit 2';

   cLog();

   sDiv('Unit 2');

 } else if (u === AK['QRIS'].u && p === AK['QRIS'].p) {

   adm = 'QRIS';

   cLog();

   sDiv(div);

 } else {

   alert('ID/Password salah!');

 }

}

 

function svAkun() {

 if (!adm) return;

 var u = $('new-u').value.trim(),

     p = $('new-p').value.trim();

 if (!u || !p) return alert('ID dan Password baru wajib diisi!');

 var keys = Object.keys(AK);

 for (var i = 0; i < keys.length; i++) {

   if (keys[i] !== adm && AK[keys[i]].u === u) {

     return alert('ID sudah dipakai akun ' + keys[i] + '!');

   }

 }

 AK[adm] = { u: u, p: p };

 sv();

 alert('Akun ' + (adm === 'QRIS' ? 'Admin QRIS' : 'Admin ' + adm) + ' berhasil diubah!');

}

 

function cek() {

 var s = $('st'),

     b = $('bta');

 if (adm === 'QRIS') {

   s.className = 'bdg adm-qris';

   s.innerText = '📱 Admin QRIS';

 } else if (isUnitAdmin()) {

   s.className = 'bdg adm';

   s.innerText = '🔑 Admin ' + adm;

 } else {

   s.className = 'bdg baca';

   s.innerText = '👁️ Mode Baca';

 }

 

 b.className = adm ? 'b-auth out' : 'b-auth';

 b.innerText = adm ? '🚪 Logout' : '🔐 Login Admin';

 

 if (adm === 'QRIS') {

   $('bn').innerHTML = '📱 Anda login sebagai <b>Admin QRIS</b>. Anda dapat menyetujui (Approve) pembayaran QRIS dari Unit 1 maupun Unit 2.';

   $('bn').style.display = 'block';

 } else if (isUnitAdmin() && canManageCurrentUnit()) {

   $('bn').style.display = 'none';

 } else if (isUnitAdmin() && !canManageCurrentUnit()) {

   $('bn').innerHTML = '👁️ Anda login sebagai <b>Admin ' + adm + '</b>. Pada <b>WIP ' + div + '</b> akses Anda hanya <b>View Only</b>.';

   $('bn').style.display = 'block';

 } else {

   $('bn').innerHTML = '👁️ Anda dalam <b>Mode Baca</b>. Saldo tergabung (Unit 1 &amp; Unit 2). Anda bisa kirim bukti QRIS di tab <b>Iuran &amp; QRIS</b> atau login admin.';

   $('bn').style.display = 'block';

 }

 

 document.querySelectorAll('.ao-unit').forEach(function(e) {

   e.style.display = isUnitAdmin() ? 'block' : 'none';

 });

 document.querySelectorAll('.ao-akun').forEach(function(e) {

   e.style.display = adm ? 'block' : 'none';

 });

 document.querySelectorAll('.ac').forEach(function(e) {

   e.style.display = isUnitAdmin() ? 'table-cell' : 'none';

 });

 

 if (adm) {

   $('akun-lbl').innerText = adm === 'QRIS' ? 'Admin QRIS' : 'Admin ' + adm;

   $('new-u').value = AK[adm].u;

   $('new-p').value = AK[adm].p;

 }

}

 

function sDiv(d) {

 div = d;

 document.querySelectorAll('.td').forEach(function(e) {

   e.innerText = 'WIP ' + d;

 });

 $('inp-unit-lbl').innerText = adm && isUnitAdmin() ? 'WIP ' + adm : 'WIP ' + d;

 $('d1').className = d === 'Unit 1' ? 'bd on' : 'bd';

 $('d2').className = d === 'Unit 2' ? 'bd on' : 'bd';

 $('ii').value = iur[d];

 $('ln').innerText = rp(iur[d]);

 $('q-div').value = d;

 syncQrisUsersByUnit();

 cek();

 ren();

}

 

function sMenu(m) {

 mn = m;

 ['dash', 'iur', 'kas', 'rek'].forEach(function(x) {

   $('m-' + x).className = m === x ? 'bm on' : 'bm';

   $('h-' + x).style.display = m === x ? 'block' : 'none';

 });

 if (m === 'dash') {

   sDashPage(dashPage);

   drD();

 }

 if (m === 'iur') {

   syncQrisUsersByUnit();

   drI();

   drQris();

 }

 if (m === 'kas') drT();

 if (m === 'rek') drR();

}

 

function sDashPage(page) {

 dashPage = page;

 $('dsb-ringkas').className = page === 'ringkas' ? 'ds-btn on' : 'ds-btn';

 $('dsb-unit').className = page === 'unit' ? 'ds-btn on' : 'ds-btn';

 $('dp-ringkas').style.display = page === 'ringkas' ? 'block' : 'none';

 $('dp-unit').style.display = page === 'unit' ? 'block' : 'none';

 drUnitRekap();

}

 

function svI() {

 if (!isUnitAdmin()) return alert('Hanya Admin Unit yang dapat mengubah tarif iuran.');

 var v = parseFloat($('ii').value);

 if (isNaN(v) || v <= 0) return alert('Nominal salah!');

 iur[div] = v;

 $('ln').innerText = rp(v);

 sv();

 alert('Tarif iuran ' + div + ' tersimpan!');

}

 

function adA() {

 if (!isUnitAdmin()) return alert('Hanya Admin Unit yang dapat menambah anggota.');

 var n = $('inm').value.trim();

 if (!n) return alert('Isi nama!');

 agt.push({ id: 'A' + Date.now(), div: div, nama: n });

 $('inm').value = '';

 sv();

 ren();

}

 

function dlA(id) {

 if (!canManageCurrentUnit()) return alert('Akses ditolak: hanya Admin ' + div + ' yang dapat menghapus anggota ' + div + '.');

 if (confirm('Hapus anggota?')) {

   agt = agt.filter(function(a) { return a.id !== id; });

   sv();

   ren();

 }

}

 

function byr(id, nm) {

 if (!canManageCurrentUnit()) return alert('Akses ditolak: hanya Admin ' + div + ' yang dapat mengonfirmasi/membatalkan pembayaran di ' + div + '.');

 var b = $('bi').value,

     r = 'I_' + id + '_' + b,

     i = kas.findIndex(function(k) { return k.ref === r; });

 if (i > -1) {

   if (confirm('Batalkan status lunas ' + nm + '?')) kas.splice(i, 1);

 } else {

   kas.unshift({ id: Date.now(), ref: r, div: div, bln: b, jns: 'masuk', ket: 'Iuran: ' + nm, nom: iur[div], sumber: 'Manual' });

 }

 sv();

 ren();

}

 

function drI() {

 var w = $('la'),

     b = $('bi').value,

     l = agt.filter(function(a) { return a.div === div; }),

     n = [],

     canEditUnit = canManageCurrentUnit();

 w.innerHTML = l.length ? '' : '<small style="color:#64748b">Belum ada anggota di ' + div + '.</small>';

 l.forEach(function(a) {

   var u = kas.some(function(k) { return k.ref === 'I_' + a.id + '_' + b; });

   if (!u) n.push(a.nama);

   var d = document.createElement('div');

   d.className = u ? 'it masuk' : 'it';

   d.innerHTML =

     '<div><h4>' + a.nama + '<span class="unit-tag">' + a.div + '</span>' +

     (canEditUnit ? '<button type="button" class="hps" onclick="dlA(\'' + a.id + '\')">Hapus</button>' : '') +

     '</h4><span>' + b + ': ' + (u ? 'Lunas' : 'Belum') + '</span></div>' +

     (canEditUnit

       ? '<button type="button" class="byr ' + (u ? 'ok' : 'no') + '" onclick="byr(\'' + a.id + '\',\'' + a.nama.replace(/'/g, '') + '\')">' + (u ? '✓ Lunas' : 'Bayar') + '</button>'

       : '<span class="byr ' + (u ? 'ok' : 'no') + '">' + (u ? '✓ Lunas' : 'Belum') + '</span>');

   w.appendChild(d);

 });

 $('jn').innerText = n.length;

 $('tn').innerText = l.length === 0 ? 'Belum ada anggota.' : (n.length === 0 ? '🎉 Semua lunas!' : n.join(', '));

}

 

// --- FITUR QRIS & ADMIN QRIS ---

function onQrisUnitChange() {

 syncQrisUsersByUnit();

}

 

function syncQrisUsersByUnit() {

 var uDiv = $('q-div').value;

 var sel = $('q-nm');

 var members = agt.filter(function(a) { return a.div === uDiv; });

 sel.innerHTML = '';

 if (!members.length) {

   sel.innerHTML = '<option value="">-- Belum ada anggota di ' + uDiv + ' --</option>';

   return;

 }

 sel.innerHTML = '<option value="">-- Pilih nama anggota (' + uDiv + ') --</option>';

 members.forEach(function(a) {

   var opt = document.createElement('option');

   opt.value = a.nama;

   opt.textContent = a.nama;

   sel.appendChild(opt);

 });

}

 

function lihatQrisUtama() {

 var imgEl = $('qris-main-img');

 var src = imgEl ? imgEl.src : '';

 if (!src) return;

 var w = window.open('', '_blank');

 if (w) {

   w.document.write('<title>QRIS - CIMET SERU, Konter</title><body style="margin:0;background:#0f172a;display:flex;justify-content:center;align-items:center;min-height:100vh"><img src="' + src + '" style="max-width:100%;max-height:95vh;border-radius:8px;background:#fff;padding:8px"></body>');

 }

}

 

function unduhQris() {

 var imgEl = $('qris-main-img');

 if (!imgEl || !imgEl.src) return;

 var a = document.createElement('a');

 a.href = imgEl.src;

 a.download = 'QRIS_CIMET_SERU_Konter.jpg';

 document.body.appendChild(a);

 a.click();

 document.body.removeChild(a);

}

 

function prvQris(input) {

 var file = input.files && input.files[0];

 if (!file) {

   qrisDraftImg = '';

   $('q-prev').style.display = 'none';

   return;

 }

 var reader = new FileReader();

 reader.onload = function(ev) {

   var img = new Image();

   img.onload = function() {

     var canvas = document.createElement('canvas');

     var maxW = 720;

     var scale = img.width > maxW ? (maxW / img.width) : 1;

     canvas.width = Math.round(img.width * scale);

     canvas.height = Math.round(img.height * scale);

     var ctx = canvas.getContext('2d');

     ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

     qrisDraftImg = canvas.toDataURL('image/jpeg', 0.75);

     $('q-prev').src = qrisDraftImg;

     $('q-prev').style.display = 'block';

   };

   img.src = ev.target.result;

 };

 reader.readAsDataURL(file);

}

 

function kirimQris() {

 var uDiv = $('q-div').value,

     nm = $('q-nm').value.trim(),

     bln = $('q-bln').value,

     nom = iur[uDiv] || 20000;

 if (!uDiv || !nm) {

   return alert('Pilih unit terlebih dahulu lalu pilih nama anggota sesuai unit!');

 }

 if (!bln) {

   return alert('Lengkapi bulan iuran!');

 }

 if (!qrisDraftImg) {

   return alert('Silakan pilih/unggah foto bukti pembayaran QRIS terlebih dahulu!');

 }

 qrisReq.unshift({

   id: 'Q' + Date.now(),

   div: uDiv,

   bln: bln,

   nama: nm,

   nom: nom,

   bukti: qrisDraftImg,

   status: 'pending',

   waktu: new Date().toLocaleString('id-ID')

 });

 $('q-nm').value = '';

 $('q-file').value = '';

 $('q-prev').style.display = 'none';

 qrisDraftImg = '';

 sv();

 drQris();

 alert('Bukti pembayaran QRIS terkirim (' + rp(nom) + ')! Menunggu persetujuan Admin QRIS.');

}

 

function approveQris(id) {

 if (!isQrisAdmin()) return alert('Hanya Admin QRIS yang dapat meng-approve pembayaran QRIS.');

 var idx = qrisReq.findIndex(function(q) { return q.id === id; });

 if (idx === -1) return;

 var item = qrisReq[idx];

 if (item.status === 'approved') return;

 

 item.status = 'approved';

 

 var matched = agt.find(function(a) {

   return a.div === item.div && a.nama.toLowerCase() === item.nama.toLowerCase();

 });

 var refCode = matched ? ('I_' + matched.id + '_' + item.bln) : ('QRIS_' + item.id);

 

 kas.unshift({

   id: Date.now(),

   ref: refCode,

   div: item.div,

   bln: item.bln,

   jns: 'masuk',

   ket: 'Iuran QRIS: ' + item.nama,

   nom: item.nom,

   sumber: 'QRIS'

 });

 

 sv();

 ren();

 alert('Pembayaran QRIS ' + item.nama + ' (' + item.div + ') di-approve & otomatis masuk ke kas!');

}

 

function rejectQris(id) {

 if (!isQrisAdmin()) return alert('Hanya Admin QRIS yang dapat menolak pembayaran QRIS.');

 var idx = qrisReq.findIndex(function(q) { return q.id === id; });

 if (idx === -1) return;

 if (!confirm('Tolak bukti pembayaran QRIS ini?')) return;

 qrisReq[idx].status = 'rejected';

 sv();

 drQris();

}

 

function hapusQris(id) {

 if (!isQrisAdmin()) return;

 if (!confirm('Hapus riwayat pengajuan QRIS ini?')) return;

 qrisReq = qrisReq.filter(function(q) { return q.id !== id; });

 sv();

 drQris();

}

 

function lihatBukti(id) {

 var item = qrisReq.find(function(q) { return q.id === id; });

 if (!item || !item.bukti) return;

 var w = window.open('', '_blank');

 if (w) {

   w.document.write('<title>Bukti QRIS - ' + item.nama + '</title><body style="margin:0;background:#0f172a;display:flex;justify-content:center;align-items:center;min-height:100vh"><img src="' + item.bukti + '" style="max-width:100%;max-height:95vh;border-radius:8px"></body>');

 }

}

 

function drQris() {

 var wrap = $('l-qris');

 var pending = qrisReq.filter(function(q) { return q.status === 'pending'; });

 $('q-cnt').innerText = pending.length + ' Menunggu';

 

 if (!qrisReq.length) {

   wrap.innerHTML = '<small style="color:#64748b">Belum ada pengajuan pembayaran QRIS.</small>';

   return;

 }

 

 wrap.innerHTML = '';

 qrisReq.forEach(function(q) {

   var stClass = q.status === 'approved' ? 'st-approved' : (q.status === 'rejected' ? 'st-rejected' : 'st-pending');

   var stText = q.status === 'approved' ? '✓ Approved' : (q.status === 'rejected' ? '✕ Ditolak' : '⏳ Menunggu');

   var divEl = document.createElement('div');

   divEl.className = 'it q-item';

   divEl.innerHTML =

     '<div class="q-meta">' +

       '<img src="' + q.bukti + '" class="bukti-thumb" onclick="lihatBukti(\'' + q.id + '\')" title="Klik untuk perbesar bukti">' +

       '<div class="q-info">' +

         '<h4>' + q.nama + '<span class="unit-tag">' + q.div + '</span></h4>' +

         '<span>' + q.bln + ' • <strong class="grn">' + rp(q.nom) + '</strong></span><br>' +

         '<span style="font-size:.68rem;color:#94a3b8">' + q.waktu + '</span>' +

       '</div>' +

     '</div>' +

     '<div class="q-actions">' +

       '<span class="st-pill ' + stClass + '">' + stText + '</span>' +

       (isQrisAdmin() && q.status === 'pending'

         ? '<button type="button" class="b-app" onclick="approveQris(\'' + q.id + '\')">✓ Approve</button>' +

           '<button type="button" class="b-rej" onclick="rejectQris(\'' + q.id + '\')">Tolak</button>'

         : '') +

       (isQrisAdmin()

         ? '<button type="button" class="hps" onclick="hapusQris(\'' + q.id + '\')">Hapus</button>'

         : '') +

     '</div>';

   wrap.appendChild(divEl);

 });

}

 

 

// --- KAS UMUM ---

function adK() {

 if (!isUnitAdmin()) return alert('Hanya Admin Unit 1 atau Unit 2 yang dapat input transaksi kas.');

 var b = $('ib').value,

     j = $('ij').value,

     k = $('ik').value.trim(),

     o = parseFloat($('ino').value);

 if (!b || !k || isNaN(o) || o <= 0) return alert('Lengkapi kolom!');

 kas.unshift({ id: Date.now(), ref: null, div: adm, bln: b, jns: j, ket: k, nom: o, sumber: 'Admin ' + adm });

 $('ik').value = '';

 $('ino').value = '';

 sv();

 ren();

 alert('Transaksi tersimpan ke ' + adm + ' (saldo gabungan diperbarui)!');

}

 

function dlK(id) {

 if (!isUnitAdmin()) return;

 if (confirm('Hapus transaksi ini?')) {

   kas = kas.filter(function(k) { return k.id !== id; });

   sv();

   ren();

 }

}

 

function swF() {

 var f = $('fj').value;

 $('fb').style.display = f === 'bln' ? 'block' : 'none';

 $('ft').style.display = f === 'thn' ? 'block' : 'none';

 drT();

}

 

function gFK() {

 var f = $('fj').value,

     t = f === 'bln' ? $('fb').value : $('ft').value.toString();

 return kas.filter(function(x) {

   return f === 'bln' ? x.bln === t : x.bln.slice(0, 4) === t;

 }).sort(function(a, b) {

   return b.bln.localeCompare(a.bln);

 });

}

 

function drT() {

 var tb = $('tb'),

     d = gFK(),

     m = 0,

     k = 0;

 tb.innerHTML = d.length ? '' : '<tr><td colspan="6" style="text-align:center;color:#64748b">Kosong.</td></tr>';

 d.forEach(function(x) {

   if (x.jns === 'masuk') m += x.nom;

   else k += x.nom;

   var canDel = isUnitAdmin() && x.div === adm;

   tb.innerHTML +=

     '<tr>' +

       '<td>' + x.bln + '</td>' +

       '<td><span class="unit-tag">' + x.div + '</span></td>' +

       '<td>' + x.ket + '</td>' +

       '<td class="r grn">' + (x.jns === 'masuk' ? rp(x.nom) : '-') + '</td>' +

       '<td class="r red">' + (x.jns === 'keluar' ? rp(x.nom) : '-') + '</td>' +

       (isUnitAdmin()

         ? '<td class="r">' + (canDel ? '<button type="button" class="hps" onclick="dlK(' + x.id + ')">Hapus</button>' : '<small style="color:#cbd5e1">-</small>') + '</td>'

         : '') +

     '</tr>';

 });

 $('tm').innerText = rp(m);

 $('tk').innerText = rp(k);

 $('ts').innerText = rp(m - k);

}

 

// --- REKAP GABUNGAN ---

function swP() {

 var p = $('ip').value;

 $('bb').style.display = p === 'bln' ? 'block' : 'none';

 $('bt').style.display = p === 'thn' ? 'block' : 'none';

 drR();

}

 

function hR() {

 var p = $('ip').value,

     t = p === 'bln' ? $('rb').value : $('rt').value.toString(),

     a = 0,

     m = 0,

     k = 0,

     l = [];

 kas.forEach(function(x) {

   var e = p === 'bln' ? x.bln : x.bln.slice(0, 4);

   if (e < t) a += (x.jns === 'masuk' ? x.nom : -x.nom);

   else if (e === t) {

     if (x.jns === 'masuk') m += x.nom;

     else {

       k += x.nom;

       l.push(x);

     }

   }

 });

 return { t: t, a: a, m: m, k: k, s: a + m - k, l: l };

}

 

function drR() {

 var h = hR(),

     w = $('lr');

 $('ra').innerText = rp(h.a);

 $('rm').innerText = '+ ' + rp(h.m);

 $('rk').innerText = '- ' + rp(h.k);

 $('rs').innerText = rp(h.s);

 w.innerHTML = h.l.length ? '' : '<small style="color:#64748b">Nihil.</small>';

 h.l.forEach(function(x) {

   w.innerHTML +=

     '<div class="it keluar"><div><h4>' + x.ket + '<span class="unit-tag">' + x.div + '</span></h4><span>' + x.bln + '</span></div>' +

     '<strong class="red">- ' + rp(x.nom) + '</strong></div>';

 });

}

 

 

// --- REKAP PER UNIT DI DASHBOARD ---

function drUnitRekap() {

 var stats = {

   'Unit 1': { msk: 0, klr: 0 },

   'Unit 2': { msk: 0, klr: 0 }

 };

 

 kas.forEach(function(x) {

   if (x.div === 'Unit 1' || x.div === 'Unit 2') {

     if (x.jns === 'masuk') stats[x.div].msk += x.nom;

     else stats[x.div].klr += x.nom;

   }

 });

 

 var u1Net = stats['Unit 1'].msk - stats['Unit 1'].klr;

 var u2Net = stats['Unit 2'].msk - stats['Unit 2'].klr;

 

 $('u1-msk').innerText = rp(stats['Unit 1'].msk);

 $('u1-klr').innerText = rp(stats['Unit 1'].klr);

 $('u1-net').innerText = rp(u1Net);

 $('u1-net').className = u1Net >= 0 ? 'grn' : 'red';

 

 $('u2-msk').innerText = rp(stats['Unit 2'].msk);

 $('u2-klr').innerText = rp(stats['Unit 2'].klr);

 $('u2-net').innerText = rp(u2Net);

 $('u2-net').className = u2Net >= 0 ? 'grn' : 'red';

 

 if (stats['Unit 1'].msk === 0 && stats['Unit 2'].msk === 0) {

   $('top-masuk-unit').innerText = 'Belum Ada';

   $('top-masuk-val').innerText = 'Rp 0';

 } else if (stats['Unit 1'].msk === stats['Unit 2'].msk) {

   $('top-masuk-unit').innerText = 'Sama Besar (Unit 1 & 2)';

   $('top-masuk-val').innerText = rp(stats['Unit 1'].msk);

 } else {

   var topM = stats['Unit 1'].msk > stats['Unit 2'].msk ? 'Unit 1' : 'Unit 2';

   $('top-masuk-unit').innerText = 'WIP ' + topM;

   $('top-masuk-val').innerText = rp(stats[topM].msk);

 }

 

 if (stats['Unit 1'].klr === 0 && stats['Unit 2'].klr === 0) {

   $('top-keluar-unit').innerText = 'Belum Ada';

   $('top-keluar-val').innerText = 'Rp 0';

 } else if (stats['Unit 1'].klr === stats['Unit 2'].klr) {

   $('top-keluar-unit').innerText = 'Sama Besar (Unit 1 & 2)';

   $('top-keluar-val').innerText = rp(stats['Unit 1'].klr);

 } else {

   var topK = stats['Unit 1'].klr > stats['Unit 2'].klr ? 'Unit 1' : 'Unit 2';

   $('top-keluar-unit').innerText = 'WIP ' + topK;

   $('top-keluar-val').innerText = rp(stats[topK].klr);

 }

 

 var tb = $('tb-unit-rekap');

 tb.innerHTML = '';

 ['Unit 1', 'Unit 2'].forEach(function(u) {

   var sel = stats[u].msk - stats[u].klr;

   tb.innerHTML +=

     '<tr>' +

       '<td><b>WIP ' + u + '</b></td>' +

       '<td class="r grn">' + rp(stats[u].msk) + '</td>' +

       '<td class="r red">' + rp(stats[u].klr) + '</td>' +

       '<td class="r ' + (sel >= 0 ? 'grn' : 'red') + '"><b>' + rp(sel) + '</b></td>' +

     '</tr>';

 });

}

 

// --- DASHBOARD GABUNGAN ---

function drD() {

 var bNow = new Date().toISOString().slice(0, 7),

     lns = 0;

 agt.forEach(function(a) {

   if (kas.some(function(k) { return k.ref === 'I_' + a.id + '_' + bNow; })) lns++;

 });

 var pct = agt.length ? Math.round((lns / agt.length) * 100) : 0;

 $('ds-agt').innerText = agt.length + ' Orang';

 $('ds-lns').innerText = pct + '% (' + lns + '/' + agt.length + ')';

 $('ds-bln').innerText = bNow;

 

 var tm = 0, tk = 0, bm = 0, bk = 0;

 kas.forEach(function(x) {

   if (x.jns === 'masuk') {

     tm += x.nom;

     if (x.bln === bNow) bm += x.nom;

   } else {

     tk += x.nom;

     if (x.bln === bNow) bk += x.nom;

   }

 });

 var tot = tm + tk,

     pm = tot ? Math.round((tm / tot) * 100) : 50,

     pk = tot ? (100 - pm) : 50;

 $('bar-msk').style.width = pm + '%';

 $('p-msk').innerText = pm + '%';

 $('p-klr').innerText = pk + '%';

 $('ds-rasio').innerText = tm >= tk ? 'Surplus' : 'Defisit';

 $('ds-rasio').className = tm >= tk ? 'tag' : 'tag defisit';

 $('ds-bm').innerText = rp(bm);

 $('ds-bk').innerText = rp(bk);

 

 var wl = $('ds-last');

 wl.innerHTML = kas.length ? '' : '<small style="color:#64748b">Belum ada transaksi.</small>';

 kas.slice(0, 5).forEach(function(x) {

   wl.innerHTML +=

     '<div class="it ' + x.jns + '"><div><h4>' + x.ket + '<span class="unit-tag">' + x.div + '</span></h4><span>' + x.bln + '</span></div>' +

     '<strong class="' + (x.jns === 'masuk' ? 'grn' : 'red') + '">' + (x.jns === 'masuk' ? '+ ' : '- ') + rp(x.nom) + '</strong></div>';

 });

 

 drUnitRekap();

}

 

function ren() {

 drD();

 drI();

 drQris();

 drT();

 syncQrisUsersByUnit();

 if (mn === 'rek') drR();

 var m = 0, k = 0;

 kas.forEach(function(x) {

   if (x.jns === 'masuk') m += x.nom;

   else k += x.nom;

 });

 $('vm').innerText = rp(m);

 $('vk').innerText = rp(k);

 $('vs').innerText = rp(m - k);

}

 

function dl(t, n) {

 var a = document.createElement('a');

 a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv' }));

 a.download = n;

 a.click();

}

 

function exT() {

 var d = gFK(),

     c = 'Bulan,Unit,Keterangan,Masuk,Keluar\n';

 d.forEach(function(x) {

   c += x.bln + ',' + x.div + ',"' + x.ket + '",' + (x.jns === 'masuk' ? x.nom : 0) + ',' + (x.jns === 'keluar' ? x.nom : 0) + '\n';

 });

 dl(c, 'Kas_Gabungan.csv');

}

 

function exR() {

 var h = hR(),

     c = 'Periode,' + h.t + '\nSaldo Awal,' + h.a + '\nPemasukan,' + h.m + '\nPengeluaran,' + h.k + '\nSaldo Akhir,' + h.s + '\n';

 dl(c, 'Rekap_Gabungan_' + h.t + '.csv');

}

 

var now = new Date(),

   ym = now.toISOString().slice(0, 7),

   yr = now.getFullYear();

['bi', 'ib', 'fb', 'rb', 'q-bln'].forEach(function(id) {

 if ($(id)) $(id).value = ym;

});

['ft', 'rt'].forEach(function(id) {

 if ($(id)) $(id).value = yr;

});

sDiv('Unit 1');

muatCloud();
