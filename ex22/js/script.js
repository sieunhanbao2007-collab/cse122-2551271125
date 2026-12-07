const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatTrangThai() {
    if (document.body.classList.contains("toi")) {
        trangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
    } else {
        trangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }
}

congGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
});

capNhatTrangThai();
