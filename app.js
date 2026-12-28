var DB_URL = 'https://' + 'kas-gudang-wip-5cbe2-default-rtdb.asia-southeast1.firebasedatabase.app/';
var AK = {
  'Unit 1': { u: 'admin1', p: '111' },
  'Unit 2': { u: 'admin2', p: '222' }
};
var adm = null,
    div = 'Unit 1',
    mn = 'dash',
    kas = [],
    agt = [],
    iur = { 'Unit 1': 20000, 'Unit 2': 20000 };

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
        if (d.AK) AK = d.AK;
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
    body: JSON.stringify({ kas: kas, agt: agt, iur: iur, AK: AK })
  }).catch(function(e) {
    alert('Gagal simpan: ' + e.message);
  });
}

function rp(n) {
  return (n < 0 ? '-Rp ' : 'Rp ') + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function ok() {
  return adm === div;
}

function tAuth() {
  if (adm) {
    if (confirm('Logout Admin ' + adm + '?')) {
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
  } else {
    alert('ID/Password salah!');
  }
}

function svAkun() {
  if (!ok()) return;
  var u = $('new-u').value.trim(),
      p = $('new-p').value.trim();
  if (!u || !p) return alert('ID dan Password baru wajib diisi!');
  var lain = div === 'Unit 1' ? 'Unit 2' : 'Unit 1';
  if (u === AK[lain].u) return alert('ID sudah dipakai WIP ' + lain + '!');
  AK[div] = { u: u, p: p };
  sv();
  alert('Akun Admin WIP ' + div + ' berhasil diubah!');
}

function cek() {
  var s = $('st'),
      b = $('bta');
  s.className = adm ? 'bdg adm' : 'bdg baca';
  s.innerText = adm ? '🔑 Admin WIP ' + adm : '👁️ Mode Baca';
  b.className = adm ? 'b-auth out' : 'b-auth';
  b.innerText = adm ? '🚪 Logout' : '🔐 Login Admin';
  $('bn').style.display = ok() ? 'none' : 'block';
  document.querySelectorAll('.ao').forEach(function(e) {
    e.style.display = ok() ? 'block' : 'none';
  });
  document.querySelectorAll('.ac').forEach(function(e) {
    e.style.display = ok() ? 'table-cell' : 'none';
  });
  if (ok()) {
    $('new-u').value = AK[div].u;
    $('new-p').value = AK[div].p;
  }
}

function sDiv(d) {
  div = d;
  $('ld').innerText = 'WIP ' + d.toUpperCase();
  document.querySelectorAll('.td').forEach(function(e) {
    e.innerText = 'WIP ' + d;
  });
  $('d1').className = d === 'Unit 1' ? 'bd on' : 'bd';
  $('d2').className = d === 'Unit 2' ? 'bd on' : 'bd';
  $('ii').value = iur[div];
  $('ln').innerText = rp(iur[div]);
  cek();
  ren();
}

function sMenu(m) {
  mn = m;
  ['dash', 'iur', 'kas', 'rek'].forEach(function(x) {
    $('m-' + x).className = m === x ? 'bm on' : 'bm';
    $('h-' + x).style.display = m === x ? 'block' : 'none';
  });
  if (m === 'dash') drD();
  if (m === 'kas') drT();
  if (m === 'rek') drR();
}

function svI() {
  var v = parseFloat($('ii').value);
  if (isNaN(v) || v <= 0) return alert('Nominal salah!');
  iur[div] = v;
  $('ln').innerText = rp(v);
  sv();
  alert('Tersimpan!');
}

function adA() {
  var n = $('inm').value.trim();
  if (!n) return alert('Isi nama!');
  agt.push({ id: 'A' + Date.now(), div: div, nama: n });
  $('inm').value = '';
  sv();
  ren();
}

function dlA(id) {
  if (confirm('Hapus anggota?')) {
    agt = agt.filter(function(a) { return a.id !== id; });
    sv();
    ren();
  }
}

function byr(id, nm) {
  var b = $('bi').value,
      r = 'I_' + id + '_' + b,
      i = kas.findIndex(function(k) { return k.ref === r; });
  if (i > -1) {
    if (confirm('Batalkan ' + nm + '?')) kas.splice(i, 1);
  } else {
    kas.unshift({ id: Date.now(), ref: r, div: div, bln: b, jns: 'masuk', ket: 'Iuran: ' + nm, nom: iur[div] });
  }
  sv();
  ren();
}

function drI() {
  var w = $('la'),
      b = $('bi').value,
      l = agt.filter(function(a) { return a.div === div; }),
      n = [];
  w.innerHTML = l.length ? '' : '<small style="color:#64748b">Belum ada anggota.</small>';
  l.forEach(function(a) {
    var u = kas.some(function(k) { return k.ref === 'I_' + a.id + '_' + b; });
    if (!u) n.push(a.nama);
    var d = document.createElement('div');
    d.className = u ? 'it masuk' : 'it';
    d.innerHTML = '<div><h4>' + a.nama + (ok() ? '<button type="button" class="hps" onclick="dlA(\'' + a.id + '\')">Hapus</button>' : '') + '</h4><span>' + b + ': ' + (u ? 'Lunas' : 'Belum') + '</span></div>' + (ok() ? '<button type="button" class="byr ' + (u ? 'ok' : 'no') + '" onclick="byr(\'' + a.id + '\',\'' + a.nama.replace(/'/g, '') + '\')">' + (u ? '✓ Lunas' : 'Bayar') + '</button>' : '<span class="byr ' + (u ? 'ok' : 'no') + '">' + (u ? '✓ Lunas' : 'Belum') + '</span>');
    w.appendChild(d);
  });
  $('jn').innerText = n.length;
  $('tn').innerText = l.length === 0 ? 'Belum ada anggota.' : (n.length === 0 ? '🎉 Semua lunas!' : n.join(', '));
}

function adK() {
  var b = $('ib').value,
      j = $('ij').value,
      k = $('ik').value.trim(),
      o = parseFloat($('ino').value);
  if (!b || !k || isNaN(o) || o <= 0) return alert('Lengkapi kolom!');
  kas.unshift({ id: Date.now(), ref: null, div: div, bln: b, jns: j, ket: k, nom: o });
  $('ik').value = '';
  $('ino').value = '';
  sv();
  ren();
  alert('Tersimpan!');
}

function dlK(id) {
  if (confirm('Hapus?')) {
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
    return x.div === div && (f === 'bln' ? x.bln === t : x.bln.slice(0, 4) === t);
  }).sort(function(a, b) {
    return b.bln.localeCompare(a.bln);
  });
}

function drT() {
  var tb = $('tb'),
      d = gFK(),
      m = 0,
      k = 0;
  tb.innerHTML = d.length ? '' : '<tr><td colspan="5" style="text-align:center;color:#64748b">Kosong.</td></tr>';
  d.forEach(function(x) {
    if (x.jns === 'masuk') m += x.nom;
    else k += x.nom;
    tb.innerHTML += '<tr><td>' + x.bln + '</td><td>' + x.ket + '</td><td class="r grn">' + (x.jns === 'masuk' ? rp(x.nom) : '-') + '</td><td class="r red">' + (x.jns === 'keluar' ? rp(x.nom) : '-') + '</td>' + (ok() ? '<td class="r"><button type="button" class="hps" onclick="dlK(' + x.id + ')">Hapus</button></td>' : '') + '</tr>';
  });
  $('tm').innerText = rp(m);
  $('tk').innerText = rp(k);
  $('ts').innerText = rp(m - k);
}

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
  kas.filter(function(x) { return x.div === div; }).forEach(function(x) {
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
    w.innerHTML += '<div class="it keluar"><div><h4>' + x.ket + '</h4><span>' + x.bln + '</span></div><strong class="red">- ' + rp(x.nom) + '</strong></div>';
  });
}

function drD() {
  var bNow = new Date().toISOString().slice(0, 7),
      lA = agt.filter(function(a) { return a.div === div; }),
      lns = 0;
  lA.forEach(function(a) {
    if (kas.some(function(k) { return k.ref === 'I_' + a.id + '_' + bNow; })) lns++;
  });
  var pct = lA.length ? Math.round((lns / lA.length) * 100) : 0;
  $('ds-agt').innerText = lA.length + ' Orang';
  $('ds-lns').innerText = pct + '% (' + lns + '/' + lA.length + ')';
  $('ds-bln').innerText = bNow;
  var dDiv = kas.filter(function(x) { return x.div === div; }),
      tm = 0,
      tk = 0,
      bm = 0,
      bk = 0;
  dDiv.forEach(function(x) {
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
  $('ds-bm').innerText = rp(bm);
  $('ds-bk').innerText = rp(bk);
  var wl = $('ds-last');
  wl.innerHTML = dDiv.length ? '' : '<small style="color:#64748b">Belum ada transaksi.</small>';
  dDiv.slice(0, 5).forEach(function(x) {
    wl.innerHTML += '<div class="it ' + x.jns + '"><div><h4>' + x.ket + '</h4><span>' + x.bln + '</span></div><strong class="' + (x.jns === 'masuk' ? 'grn' : 'red') + '">' + (x.jns === 'masuk' ? '+ ' : '- ') + rp(x.nom) + '</strong></div>';
  });
}

function ren() {
  drD();
  drI();
  drT();
  if (mn === 'rek') drR();
  var m = 0,
      k = 0;
kas.filter(function(x) { return x.div === div; }).forEach(function(x) {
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
c = 'Bulan,Keterangan,Masuk,Keluar\n';
d.forEach(function(x) {
c += x.bln + ',"' + x.ket + '",' + (x.jns === 'masuk' ? x.nom : 0) + ',' + (x.jns === 'keluar' ? x.nom : 0) + '\n';
});
dl(c, 'Kas_' + div + '.csv');
}
function exR() {
var h = hR(),
c = 'Periode,' + h.t + '\nSaldo Awal,' + h.a + '\nPemasukan,' + h.m + '\nPengeluaran,' + h.k + '\nSaldo Akhir,' + h.s + '\n';
dl(c, 'Rekap_' + div + '_' + h.t + '.csv');
}
var now = new Date(),
ym = now.toISOString().slice(0, 7),
yr = now.getFullYear();
['bi', 'ib', 'fb', 'rb'].forEach(function(id) {
if ($(id)) $(id).value = ym;
});
['ft', 'rt'].forEach(function(id) {
if ($(id)) $(id).value = yr;
});
sDiv('Unit 1');
muatCloud();
