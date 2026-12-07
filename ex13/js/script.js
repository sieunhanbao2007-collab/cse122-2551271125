function layTenAnhSo(chuSo) {
    return "images/0" + chuSo + ".gif";
}

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    const h1 = Math.floor(gio / 10);
    const h2 = gio % 10;
    const m1 = Math.floor(phut / 10);
    const m2 = phut % 10;
    const s1 = Math.floor(giay / 10);
    const s2 = giay % 10;

    document.getElementById("h1").src = layTenAnhSo(h1);
    document.getElementById("h2").src = layTenAnhSo(h2);
    document.getElementById("m1").src = layTenAnhSo(m1);
    document.getElementById("m2").src = layTenAnhSo(m2);
    document.getElementById("s1").src = layTenAnhSo(s1);
    document.getElementById("s2").src = layTenAnhSo(s2);

    const greetingEl = document.getElementById("greeting");
    if (gio >= 5 && gio < 12) {
        greetingEl.textContent = "Chào buổi sáng";
    } else if (gio >= 12 && gio < 18) {
        greetingEl.textContent = "Chào buổi chiều";
    } else {
        greetingEl.textContent = "Chào buổi tối";
    }
}

capNhat();
setInterval(capNhat, 1000);
