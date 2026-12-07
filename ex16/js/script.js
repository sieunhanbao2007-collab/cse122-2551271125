const formThemViec = document.getElementById("form-them-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachViecEl = document.getElementById("danh-sach-viec");
const chanTrangEl = document.getElementById("chan-trang");

let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
  const soViecChuaXong = danhSachCongViec.filter((viec) => !viec.done).length;
  chanTrangEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function hienThiDanhSach() {
  danhSachViecEl.innerHTML = "";

  danhSachCongViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const noiDungDiv = document.createElement("div");
    noiDungDiv.className = "noi-dung-viec";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    noiDungDiv.appendChild(oKiem);
    noiDungDiv.appendChild(tenViec);

    noiDungDiv.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThiDanhSach();
    });

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    nutXoa.addEventListener("click", () => {
      danhSachCongViec = danhSachCongViec.filter((item) => item.id !== viec.id);
      hienThiDanhSach();
    });

    li.appendChild(noiDungDiv);
    li.appendChild(nutXoa);
    danhSachViecEl.appendChild(li);
  });

  capNhatThongKe();
}

formThemViec.addEventListener("submit", (e) => {
  e.preventDefault();
  const noiDung = oNhapViec.value.trim();
  if (!noiDung) return;

  danhSachCongViec.push({
    id: Date.now(),
    ten: noiDung,
    done: false
  });

  oNhapViec.value = "";
  oNhapViec.focus();
  hienThiDanhSach();
});

hienThiDanhSach();
