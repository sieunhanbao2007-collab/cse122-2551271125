(function () {
  const ketQua = document.getElementById('ket-qua');
  const form = document.getElementById('form-lich');
  const oNgay = document.getElementById('ngay');
  const oThang = document.getElementById('thang');
  const oNam = document.getElementById('nam');
  const loiChao = document.getElementById('loi-chao');

  const elNam = ketQua.querySelector('.nam');
  const elThang = ketQua.querySelector('.thang');
  const elNgay = ketQua.querySelector('.ngay');
  const elThu = ketQua.querySelector('.thu');

  const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function inLich() {
    const ngay = parseInt(oNgay.value, 10);
    const thang = parseInt(oThang.value, 10);
    const nam = parseInt(oNam.value, 10);

    if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
      return;
    }

    const moc = new Date(nam, thang - 1, ngay);

    elNam.textContent = moc.getFullYear();
    elThang.textContent = 'Tháng ' + (moc.getMonth() + 1);
    elNgay.textContent = moc.getDate();
    elThu.textContent = dinhDangThu.format(moc);
  }

  function capNhatLoiChao() {
    const gio = new Date().getHours();
    let noiDung = 'Chào buổi tối!';

    if (gio < 12) {
      noiDung = 'Chào buổi sáng!';
    } else if (gio <= 17) {
      noiDung = 'Chào buổi chiều!';
    }

    loiChao.textContent = noiDung;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    inLich();
  });

  inLich();
  capNhatLoiChao();
})();
