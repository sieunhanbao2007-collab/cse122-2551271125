const danhSachKyQuan = [
    {
        tieuDe: "1. Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        hinhAnh: "images/1-vinh-ha-long.jpg"
    },
    {
        tieuDe: "2. Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        hinhAnh: "images/2-son-doong.jpg"
    },
    {
        tieuDe: "3. Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        hinhAnh: "images/3-thac-ban-gioc.jpg"
    },
    {
        tieuDe: "4. Fansipan",
        moTa: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
        hinhAnh: "images/4-fansipan.jpg"
    },
    {
        tieuDe: "5. Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        hinhAnh: "images/5-mekong.jpg"
    },
    {
        tieuDe: "6. Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        hinhAnh: "images/6-phong-nha.jpg"
    }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

luoiKyQuan.innerHTML = danhSachKyQuan
    .map(
        (kyQuan) => `
        <article class="the">
            <img src="${kyQuan.hinhAnh}" alt="${kyQuan.tieuDe}">
            <div class="the-noi-dung">
                <h2>${kyQuan.tieuDe}</h2>
                <p>${kyQuan.moTa}</p>
            </div>
        </article>
    `
    )
    .join("");
