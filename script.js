const tenNguoiDung = document.getElementById("tenNguoiDung");
const emailNguoiDung = document.getElementById("emailNguoiDung");
const nutThemNguoiDung = document.getElementById("themNguoiDung");
const bangNguoiDung = document.querySelector("#bangNguoiDung tbody");

let danhSachNguoiDung = [];

nutThemNguoiDung.addEventListener('click', function() {
    const ten = tenNguoiDung.value.trim();
    const email = emailNguoiDung.value.trim();

    if (ten !== "" && email !== "") {
        const nguoiDungMoi = {
            id: danhSachNguoiDung.length + 1,
            name: ten,
            email: email
        };

        danhSachNguoiDung.push(nguoiDungMoi);
        renderDanhSachNguoiDung();
        tenNguoiDung.value = "";
        emailNguoiDung.value = "";
    } else {
        alert("Vui long nhap day du ten va email!");
    }
});

function renderDanhSachNguoiDung() {
    bangNguoiDung.innerHTML = "";

    danhSachNguoiDung.forEach((nguoiDung, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${nguoiDung.name}</td>
            <td>${nguoiDung.email}</td>
            <td>
                <button class="xoaBtn" onclick="xoaNguoiDung(${nguoiDung.id})">Xoa</button>
            </td>
        `;

        bangNguoiDung.appendChild(tr);
    });
}

function xoaNguoiDung(id) {
    danhSachNguoiDung = danhSachNguoiDung.filter(nguoiDung => nguoiDung.id !== id);
    renderDanhSachNguoiDung();
}
