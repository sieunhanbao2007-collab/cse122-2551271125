document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-dang-ky");
    const hoTenInput = document.getElementById("ho-ten");
    const emailInput = document.getElementById("email");
    const matKhauInput = document.getElementById("mat-khau");
    const xacNhanMkInput = document.getElementById("xac-nhan-mk");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhanMk = document.getElementById("tb-xac-nhan-mk");

    function setTrangThai(inputEl, tbEl, hopLe, thongBao) {
        inputEl.classList.remove("loi", "ok");
        tbEl.classList.remove("loi", "ok");

        if (hopLe) {
            inputEl.classList.add("ok");
            tbEl.classList.add("ok");
            tbEl.textContent = "✓ Hợp lệ";
        } else {
            inputEl.classList.add("loi");
            tbEl.classList.add("loi");
            tbEl.textContent = "✗ " + thongBao;
        }
    }

    function kiemTraHoTen() {
        const val = hoTenInput.value.trim();
        if (val.length === 0) {
            setTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
            return false;
        }
        if (val.length < 2) {
            setTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
            return false;
        }
        setTrangThai(hoTenInput, tbHoTen, true);
        return true;
    }

    function kiemTraEmail() {
        const val = emailInput.value.trim();
        if (val.length === 0) {
            setTrangThai(emailInput, tbEmail, false, "Email không được để trống");
            return false;
        }
        if (!val.includes("@")) {
            setTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu @)");
            return false;
        }
        const parts = val.split("@");
        if (parts.length !== 2 || parts[0].length === 0 || !parts[1].includes(".") || parts[1].startsWith(".") || parts[1].endsWith(".")) {
            setTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) {
            setTrangThai(emailInput, tbEmail, false, "Email không đúng định dạng");
            return false;
        }
        setTrangThai(emailInput, tbEmail, true);
        return true;
    }

    function kiemTraMatKhau() {
        const val = matKhauInput.value;
        if (val.length < 6) {
            setTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
            return false;
        }
        setTrangThai(matKhauInput, tbMatKhau, true);
        return true;
    }

    function kiemTraXacNhanMatKhau() {
        const val = xacNhanMkInput.value;
        const mkVal = matKhauInput.value;
        if (val.length === 0) {
            setTrangThai(xacNhanMkInput, tbXacNhanMk, false, "Vui lòng xác nhận mật khẩu");
            return false;
        }
        if (val !== mkVal) {
            setTrangThai(xacNhanMkInput, tbXacNhanMk, false, "Mật khẩu xác nhận không khớp");
            return false;
        }
        setTrangThai(xacNhanMkInput, tbXacNhanMk, true);
        return true;
    }

    hoTenInput.addEventListener("input", kiemTraHoTen);
    emailInput.addEventListener("input", kiemTraEmail);
    matKhauInput.addEventListener("input", function () {
        kiemTraMatKhau();
        if (xacNhanMkInput.value.length > 0 || xacNhanMkInput.classList.contains("loi") || xacNhanMkInput.classList.contains("ok")) {
            kiemTraXacNhanMatKhau();
        }
    });
    xacNhanMkInput.addEventListener("input", kiemTraXacNhanMatKhau);

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const hopLeHoTen = kiemTraHoTen();
        const hopLeEmail = kiemTraEmail();
        const hopLeMatKhau = kiemTraMatKhau();
        const hopLeXacNhan = kiemTraXacNhanMatKhau();

        if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
            alert("Đăng ký tài khoản thành công!");
        }
    });
});
