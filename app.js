var DB_URL='https://'+'kas-gudang-wip-5cbe2-default-rtdb.asia-southeast1.firebasedatabase.app/';
var AK={'Unit 1':{u:'admin1',p:'111'},'Unit 2':{u:'admin2',p:'222'}},adm=null,div='Unit 1',mn='dash',kas=[],agt=[],iur={'Unit 1':20000,'Unit 2':20000};
function muatCloud(){fetch(DB_URL+'data.json').then(function(r){return r.json();}).then(function(d){if(d){kas=d.kas||[];agt=d.agt||[];iur=d.iur||{'Unit 1':20000,'Unit 2':20000};if(d.AK)AK=d.AK;}cek();ren();}).catch(function(){cek();ren();});}
function sv(){fetch(DB_URL+'data.json',{method:'PUT',body:JSON.stringify({kas:kas,agt:agt,iur:iur,AK:AK})}).catch(function(e){alert('Gagal simpan: '+e.message);});}
function rp(n){return(n<0?'-Rp ':'Rp ')+Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,".");}
function ok(){return adm===div;}
function tAuth(){if(adm){if(confirm('Logout Admin '+adm+'?')){adm=null;cek();ren();}return;}document.getElementById('lu').value='';document.getElementById('lp').value='';document.getElementById('ml').style.display='flex';}
function cLog(){document.getElementById('ml').style.display='none';}
function dLog(){var u=document.getElementById('lu').value.trim(),p=document.getElementById('lp').value.trim();if(u===AK['Unit 1'].u&&p===AK['Unit 1'].p){adm='Unit 1';cLog();sDiv('Unit 1');}else if(u===AK['Unit 2'].u&&p===AK['Unit 2'].p){adm='Unit 2';cLog();sDiv('Unit 2');}else alert('ID/Password salah!');}
function svAkun(){if(!ok())return;var u=document.getElementById('new-u').value.trim(),p=document.getElementById('new-p').value.trim();if(!u||!p)return alert('ID dan Password baru wajib diisi!');var lain=div==='Unit 1'?'Unit 2':'Unit 1';if(u===AK[lain].u)return alert('ID sudah dipakai WIP '+lain+'!');AK[div]={u:u,p:p};sv();alert('Akun Admin WIP '+div+' berhasil diubah!');}
function cek(){var s=document.getElementById('st'),b=document.getElementById('bta');s.className=adm?'bdg adm':'bdg baca';s.innerText=adm?'🔑 Admin WIP '+adm:'👁️ Mode Baca';b.className=adm?'b-auth out':'b-auth';b.innerText=adm?'🚪 Logout':'🔐 Login Admin';document.getElementById('bn').style.display=ok()?'none':'block';document.querySelectorAll('.ao').forEach(function(e){e.style.display=ok()?'block':'none';});document.querySelectorAll('.ac').forEach(function(e){e.style.display=ok()?'table-cell':'none';});if(ok()){document.getElementById('new-u').value=AK[div].u;document.getElementById('new-p').value=AK[div].p;}}
function sDiv(d){div=d;document.getElementById('ld').innerText='WIP '+d.toUpperCase();document.querySelectorAll('.td').forEach(function(e){e.innerText='WIP '+d;});document.getElementById('d1').className=d==='Unit 1'?'bd on':'bd';document.getElementById('d2').className=d==='Unit 2'?'bd on':'bd';document.getElementById('ii').value=iur[div];document.getElementById('ln').innerText=rp(iur[div]);cek();ren();}
function sMenu(m){mn=m;['dash','iur','kas','rek'].forEach(function(x){document.getElementById('m-'+x).className=m===x?'bm on':'bm';document.getElementById('h-'+x).style.display=m===x?'block':'none';});if(m==='dash')drD();if(m==='kas')drT();if(m==='rek')drR();}
function svI(){var v=parseFloat(document.getElementById('ii').value);if(isNaN(v)||v<=0)return alert('Nominal salah!');iur[div]=v;document.getElementById('ln').innerText=rp(v);sv();alert('Tersimpan!');}
function adA(){var n=document.getElementById('inm').value.trim();if(!n)return alert('Isi nama!');agt.push({id:'A'+Date.now(),div:div,nama:n});document.getElementById('inm').value='';sv();ren();}
function dlA(id){if(confirm('Hapus anggota?')){agt=agt.filter(function(a){return a.id!==id;});sv();ren();}}
function byr(id,nm){var b=document.getElementById('bi').value,r='I_'+id+'_'+b,i=kas.findIndex(function(k){return k.ref===r;});if(i>-1){if(confirm('Batalkan '+nm+'?'))kas.splice(i,1);}else kas.unshift({id:Date.now(),ref:r,div:div,bln:b,jns:'masuk',ket:'Iuran: '+nm,nom:iur[div]});sv();ren();}
function drI(){var w=document.getElementById('la'),b=document.getElementById('bi').value,l=agt.filter(function(a){return a.div===div;}),n=[];w.innerHTML=l.length?'':'<small style="color:#64748b">Belum ada anggota.</small>';l.forEach(function(a){var u=kas.some(function(k){return k.ref==='I_'+a.id+'_'+b;});if(!u)n.push(a.nama);var d=document.createElement('div');d.className=u?'it masuk':'it';d.innerHTML='<div><h4>'+a.nama+(ok()?'<button type="button" class="hps" onclick="dlA(\''+a.id+'\')">Hapus</button>':'')+'</h4><span>'+b+': '+(u?'Lunas':'Belum')+'</span></div>'+(ok()?'<button type="button" class="byr '+(u?'ok':'no')+'" onclick="byr(\''+a.id+'\',\''+a.nama.replace(/'/g,'')+'\')">'+(u?'✓ Lunas':'Bayar')+'</button>':'<span class="byr '+(u?'ok':'no')+'">'+(u?'✓ Lunas':'Belum')+'</span>');w.appendChild(d);});document.getElementById('jn').innerText=n.length;document.getElementById('tn').innerText=l.length===0?'Belum ada anggota.':(n.length===0?'🎉 Semua lunas!':n.join(', '));}
function adK(){var b=document.getElementById('ib').value,j=document.getElementById('ij').value,k=document.getElementById('ik').value.trim(),o=parseFloat(document.getElementById('ino').value);if(!b||!k||isNaN(o)||o<=0)return alert('Lengkapi kolom!');kas.unshift({id:Date.now(),ref:null,div:div,bln:b,jns:j,ket:k,nom:o});document.getElementById('ik').value='';document.getElementById('ino').value='';sv();ren();alert('Tersimpan!');}
function dlK(id){if(confirm('Hapus?')){kas=kas.filter(function(k){return k.id!==id;});sv();ren();}}
function swF(){var f=document.getElementById('fj').value;document.getElementById('fb').style.display=f==='bln'?'block':'none';document.getElementById('ft').style.display=f==='thn'?'block':'none';drT();}
function gFK(){var f=document.getElementById('fj').value,t=f==='bln'?document.getElementById('fb').value:document.getElementById('ft').value.toString();return kas.filter(function(x){return x.div===div&&(f==='bln'?x.bln===t:x.bln.slice(0,4)===t);}).sort(function(a,b){return b.bln.localeCompare(a.bln);});}
function drT(){var tb=document.getElementById('tb'),d=gFK(),m=0,k=0;tb.innerHTML=d.length?'':'<tr><td colspan="5" style="text-align:center;color:#64748b">Kosong.</td></tr>';d.forEach(function(x){if(x.jns==='masuk')m+=x.nom;else k+=x.nom;tb.innerHTML+='<tr><td>'+x.bln+'</td><td>'+x.ket+'</td><td class="r grn">'+(x.jns==='masuk'?rp(x.nom):'-')+'</td><td class="r red">'+(x.jns==='keluar'?rp(x.nom):'-')+'</td>'+(ok()?'<td class="r"><button type="button" class="hps" onclick="dlK('+x.id+')">Hapus</button></td>':'')+'</tr>';});document.getElementById('tm').innerText=rp(m);document.getElementById('tk').innerText=rp(k);document.getElementById('ts').innerText=rp(m-k);}
function swP(){var p=document.getElementById('ip').value;document.getElementById('bb').style.display=p==='bln'?'block':'none';document.getElementById('bt').style.display=p==='thn'?'block':'none';drR();}
function hR(){var p=document.getElementById('ip').value,t=p==='bln'?document.getElementById('rb').value:document.getElementById('rt').value.toString(),a=0,m=0,k=0,l=[];kas.filter(function(x){return x.div===div;}).forEach(function(x){var e=p==='bln'?x.bln:x.bln.slice(0,4);if(e<t)a+=(x.jns==='masuk'?x.nom:-x.nom);else if(e===t){if(x.jns==='masuk')m+=x.nom;else{k+=x.nom;l.push(x);}}});return{t:t,a:a,m:m,k:k,s:a+m-k,l:l};}
function drR(){var h=hR(),w=document.getElementById('lr');document.getElementById('ra').innerText=rp(h.a);document.getElementById('rm').innerText='+ '+rp(h.m);document.getElementById('rk').innerText='- '+rp(h.k);document.getElementById('rs').innerText=rp(h.s);w.innerHTML=h.l.length?'':'<small style="color:#64748b">Nihil.</small>';h.l.forEach(function(x){w.innerHTML+='<div class="it keluar"><div><h4>'+x.ket+'</h4><span>'+x.bln+'</span></div><strong class="red">- '+rp(x.nom)+'</strong></div>';});}
function drD(){var bNow=new Date().toISOString().slice(0,7),lA=agt.filter(function(a){return a.div===div;}),lns=0;lA.forEach(function(a){if(kas.some(function(k){return k.ref==='I_'+a.id+'_'+bNow;}))lns++;});var pct=lA.length?Math.round((lns/lA.length)*100):0;document.getElementById('ds-agt').innerText=lA.length+' Orang';document.getElementById('ds-lns').innerText=pct+'% ('+lns+'/'+lA.length+')';document.getElementById('ds-bln').innerText=bNow;var dDiv=kas.filter(function(x){return x.div===div;}),tm=0,tk=0,bm=0,bk=0;dDiv.forEach(function(x){if(x.jns==='masuk'){tm+=x.nom;if(x.bln===bNow)bm+=x.nom;}else{tk+=x.nom;if(x.bln===bNow)bk+=x.nom;}});var tot=tm+tk,pm=tot?Math.round((tm/tot)*100):50,pk=tot?(100-pm):50;document.getElementById('bar-msk').style.width=pm+'%';document.getElementById('p-msk').innerText=pm+'%';document.getElementById('p-klr').innerText=pk+'%';document.getElementById('ds-rasio').innerText=tm>=tk?'Surplus':'Defisit';document.getElementById('ds-bm').innerText=rp(bm);document.getElementById('ds-bk').innerText=rp(bk);var wl=document.getElementById('ds-last');wl.innerHTML=dDiv.length?'':'<small style="color:#64748b">Belum ada transaksi.</small>';dDiv.slice(0,5).forEach(function(x){wl.innerHTML+='<div class="it '+x.jns+'"><div><h4>'+x.ket+'</h4><span>'+x.bln+'</span></div><strong class="'+(x.jns==='masuk'?'grn':'red')+'">'+(x.jns==='masuk'?'+ ':'- ')+rp(x.nom)+'</strong></div>';});}
function ren(){drD();drI();drT();if(mn==='rek')drR();var m=0,k=0;kas.filter(function(x){return x.div===div;}).forEach(function(x){if(x.jns==='masuk')m+=x.nom;else k+=x.nom;});document.getElementById('vm').innerText=rp(m);document.getElementById('vk').innerText=rp(k);document.getElementById('vs').innerText=rp(m-k);}
function dl(t,n){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=n;a.click();}
window.addEventListener('DOMContentLoaded',function(){sDiv('Unit 1');muatCloud();});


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

function muatCloud() {
  fetch(DB_URL + 'data.json')
    .then(function(r) { return r.json(); })
    .then(function(d) {
      if (d) {
        kas = d.kas || [];
        agt = d.agt || [];
        iur = d.iur || { 'Unit 1': 20000, 'Unit 2': 20000 };
        if (d.AK) AK = d.AK;
      }
      cek();
      ren();
    })
    .catch(function() {
      cek();
      ren();
    });
}

function sv() {
  fetch(DB_URL + 'data.json', {
    method: 'PUT',
    body: JSON.stringify({ kas: kas, agt: agt, iur: iur, AK: AK })
  }).catch(function() {
    alert('Gagal simpan ke server! Cek internet.');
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
  document.getElementById('lu').value = '';
  document.getElementById('lp').value = '';
  document.getElementById('ml').style.display = 'flex';
}

function cLog() {
  document.getElementById('ml').style.display = 'none';
}

function dLog() {
  var u = document.getElementById('lu').value.trim(),
      p = document.getElementById('lp').value.trim();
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
  var u = document.getElementById('new-u').value.trim(),
      p = document.getElementById('new-p').value.trim();
  if (!u || !p) return alert('ID dan Password baru wajib diisi!');
  var lain = div === 'Unit 1' ? 'Unit 2' : 'Unit 1';
  if (u === AK[lain].u) return alert('ID sudah dipakai WIP ' + lain + '!');
  AK[div] = { u: u, p: p };
  sv();
  alert('Akun Admin WIP ' + div + ' berhasil diubah!');
}

function cek() {
  var s = document.getElementById('st'),
      b = document.getElementById('bta');
  s.className = adm ? 'bdg adm' : 'bdg baca';
  s.innerText = adm ? '🔑 Admin WIP ' + adm : '👁️ Mode Baca';
  b.className = adm ? 'b-auth out' : 'b-auth';
  b.innerText = adm ? '🚪 Logout' : '🔐 Login Admin';
  document.getElementById('bn').style.display = ok() ? 'none' : 'block';
  document.querySelectorAll('.ao').forEach(function(e) {
    e.style.display = ok() ? 'block' : 'none';
  });
  document.querySelectorAll('.ac').forEach(function(e) {
    e.style.display = ok() ? 'table-cell' : 'none';
  });
  if (ok()) {
    document.getElementById('new-u').value = AK[div].u;
    document.getElementById('new-p').value = AK[div].p;
  }
}

function sDiv(d) {
  div = d;
  document.getElementById('ld').innerText = 'WIP ' + d.toUpperCase();
  document.querySelectorAll('.td').forEach(function(e) {
    e.innerText = 'WIP ' + d;
  });
  document.getElementById('d1').className = d === 'Unit 1' ? 'bd on' : 'bd';
  document.getElementById('d2').className = d === 'Unit 2' ? 'bd on' : 'bd';
  document.getElementById('ii').value = iur[div];
  document.getElementById('ln').innerText = rp(iur[div]);
  cek();
  ren();
}

function sMenu(m) {
  mn = m;
  ['dash', 'iur', 'kas', 'rek'].forEach(function(x) {
    document.getElementById('m-' + x).className = m === x ? 'bm on' : 'bm';
    document.getElementById('h-' + x).style.display = m === x ? 'block' : 'none';
  });
  if (m === 'dash') drD();
  if (m === 'kas') drT();
  if (m === 'rek') drR();
}

function svI() {
  var v = parseFloat(document.getElementById('ii').value);
  if (isNaN(v) || v <= 0) return alert('Nominal salah!');
  iur[div] = v;
  document.getElementById('ln').innerText = rp(v);
  sv();
  alert('Tersimpan!');
}

function adA() {
  var n = document.getElementById('inm').value.trim();
  if (!n) return alert('Isi nama!');
  agt.push({ id: 'A' + Date.now(), div: div, nama: n });
  document.getElementById('inm').value = '';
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
  var b = document.getElementById('bi').value,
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
  var w = document.getElementById('la'),
      b = document.getElementById('bi').value,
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
  document.getElementById('jn').innerText = n.length;
  document.getElementById('tn').innerText = l.length === 0 ? 'Belum ada anggota.' : (n.length === 0 ? '🎉 Semua lunas!' : n.join(', '));
}

function adK() {
  var b = document.getElementById('ib').value,
      j = document.getElementById('ij').value,
      k = document.getElementById('ik').value.trim(),
      o = parseFloat(document.getElementById('ino').value);
  if (!b || !k || isNaN(o) || o <= 0) return alert('Lengkapi kolom!');
  kas.unshift({ id: Date.now(), ref: null, div: div, bln: b, jns: j, ket: k, nom: o });
  document.getElementById('ik').value = '';
  document.getElementById('ino').value = '';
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
  var f = document.getElementById('fj').value;
  document.getElementById('fb').style.display = f === 'bln' ? 'block' : 'none';
  document.getElementById('ft').style.display = f === 'thn' ? 'block' : 'none';
  drT();
}

function gFK() {
  var f = document.getElementById('fj').value,
      t = f === 'bln' ? document.getElementById('fb').value : document.getElementById('ft').value.toString();
  return kas.filter(function(x) {
    return x.div === div && (f === 'bln' ? x.bln === t : x.bln.slice(0, 4) === t);
  }).sort(function(a, b) {
    return b.bln.localeCompare(a.bln);
  });
}

function drT() {
  var tb = document.getElementById('tb'),
      d = gFK(),
      m = 0,
      k = 0;
  tb.innerHTML = d.length ? '' : '<tr><td colspan="5" style="text-align:center;color:#64748b">Kosong.</td></tr>';
  d.forEach(function(x) {
    if (x.jns === 'masuk') m += x.nom;
    else k += x.nom;
    tb.innerHTML += '<tr><td>' + x.bln + '</td><td>' + x.ket + '</td><td class="r grn">' + (x.jns === 'masuk' ? rp(x.nom) : '-') + '</td><td class="r red">' + (x.jns === 'keluar' ? rp(x.nom) : '-') + '</td>' + (ok() ? '<td class="r"><button type="button" class="hps" onclick="dlK(' + x.id + ')">Hapus</button></td>' : '') + '</tr>';
  });
  document.getElementById('tm').innerText = rp(m);
  document.getElementById('tk').innerText = rp(k);
  document.getElementById('ts').innerText = rp(m - k);
}

function swP() {
  var p = document.getElementById('ip').value;
  document.getElementById('bb').style.display = p === 'bln' ? 'block' : 'none';
  document.getElementById('bt').style.display = p === 'thn' ? 'block' : 'none';
  drR();
}

function hR() {
  var p = document.getElementById('ip').value,
      t = p === 'bln' ? document.getElementById('rb').value : document.getElementById('rt').value.toString(),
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
      w = document.getElementById('lr');
  document.getElementById('ra').innerText = rp(h.a);
  document.getElementById('rm').innerText = '+ ' + rp(h.m);
  document.getElementById('rk').innerText = '- ' + rp(h.k);
  document.getElementById('rs').innerText = rp(h.s);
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
  document.getElementById('ds-agt').innerText = lA.length + ' Orang';
  document.getElementById('ds-lns').innerText = pct + '% (' + lns + '/' + lA.length + ')';
document.getElementById('ds-bln').innerText = bNow;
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
document.getElementById('bar-msk').style.width = pm + '%';
document.getElementById('p-msk').innerText = pm + '%';
document.getElementById('p-klr').innerText = pk + '%';
document.getElementById('ds-rasio').innerText = tm >= tk ? 'Surplus' : 'Defisit';
document.getElementById('ds-bm').innerText = rp(bm);
document.getElementById('ds-bk').innerText = rp(bk);
var wl = document.getElementById('ds-last');
wl.innerHTML = dDiv.length ? '' : 'Belum ada transaksi.';
dDiv.slice(0, 5).forEach(function(x) {
wl.innerHTML += '' + x.ket + '' + x.bln + '' + (x.jns === 'masuk' ? '+ ' : '- ') + rp(x.nom) + '';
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
document.getElementById('vm').innerText = rp(m);
document.getElementById('vk').innerText = rp(k);
document.getElementById('vs').innerText = rp(m - k);
}
function dl(t, n) {
var a = document.createElement('a');
a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv' }));
a.download = n;
a.click();
}
window.addEventListener('DOMContentLoaded', function() {
sDiv('Unit 1');
muatCloud();
});
