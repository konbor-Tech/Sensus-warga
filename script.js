const form = document.getElementById('formWarga');
const daftarWarga = document.getElementById('daftarWarga');

let dataPenduduk = JSON.parse(localStorage.getItem('dataPenduduk')) || [];

function tampilkanData() {
  daftarWarga.innerHTML = '';

  if (dataPenduduk.length === 0) {
    daftarWarga.innerHTML = '<p>Belum ada data tersimpan.</p>';
    return;
  }

  dataPenduduk.forEach((warga) => {
    daftarWarga.innerHTML += `
      <div class="kartu-warga">
        <strong>${warga.nama}</strong><br>
        NIK: ${warga.nik} | KK: ${warga.noKK}<br>
        RT/RW: ${warga.rtrw}
      </div>
    `;
  });
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const noKK = document.getElementById('noKK').value.trim();
  const nik = document.getElementById('nik').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const rtrw = document.getElementById('rtrw').value.trim();

  const hanyaAngka = /^\d{16}$/;
  if (!hanyaAngka.test(noKK) || !hanyaAngka.test(nik)) {
    alert('No. KK dan NIK harus 16 digit angka.');
    return;
  }

  dataPenduduk.push({ noKK, nik, nama, rtrw });
  localStorage.setItem('dataPenduduk', JSON.stringify(dataPenduduk));

  form.reset();
  tampilkanData();
});

tampilkanData();
