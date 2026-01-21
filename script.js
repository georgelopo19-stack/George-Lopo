/* ================= SLIDER ================= */
let index = 0;
const slides = document.querySelector(".slider");
const totalSlides = document.querySelectorAll(".slider").length;

function showSlide(){
    if(!slides) return;
    slides.style.transform = `translateX(${-index * 100}%)`;
}

function nextSlide(){
    index = (index + 1) % totalSlides;
    showSlide();
}

function prevSlide(){
    index = (index - 1 + totalSlides) % totalSlides;
    showSlide();
}

if(slides){
    setInterval(nextSlide, 5000);
}

/* ================= DETAIL PRODUK ================= */
function goDetail(nama,harga,gambar,deskripsi){
    localStorage.setItem("nama", nama);
    localStorage.setItem("harga", harga);
    localStorage.setItem("gambar", gambar);
    localStorage.setItem("deskripsi", deskripsi);
    window.location = "detail.html";
}

/* ================= KERANJANG ================= */
function tambahKeranjang(){
    let k = JSON.parse(localStorage.getItem("keranjang")) || [];

    k.push({
        nama: localStorage.getItem("nama"),
        harga: localStorage.getItem("harga"),
        gambar: localStorage.getItem("gambar")
    });

    localStorage.setItem("keranjang", JSON.stringify(k));
    alert("Produk ditambahkan ke keranjang");
}

function tampilkanKeranjang(){
    const c = document.getElementById("cartItems");
    if(!c) return;

    let k = JSON.parse(localStorage.getItem("keranjang")) || [];
    c.innerHTML = "";

    if(k.length === 0){
        c.innerHTML = "<p style='color:white'>Keranjang masih kosong</p>";
        return;
    }

    k.forEach((i,idx)=>{
        c.innerHTML += `
        <div class="cart-item">
            <img src="${i.gambar}" alt="${i.nama}">
            <div class="cart-info">
                <h4>${i.nama}</h4>
                <p>${i.harga}</p>
                <button onclick="hapus(${idx})">Hapus</button>
            </div>
        </div>
        `;
    });
}

function hapus(i){
    let k = JSON.parse(localStorage.getItem("keranjang")) || [];
    k.splice(i,1);
    localStorage.setItem("keranjang", JSON.stringify(k));
    tampilkanKeranjang();
}

/* ================= LOAD SEMUA HALAMAN ================= */
document.addEventListener("DOMContentLoaded", ()=>{

    /* === DETAIL PRODUK === */
    const productImage = document.getElementById("productImage");
    const productName  = document.getElementById("productName");
    const productPrice = document.getElementById("productPrice");
    const productDesc  = document.getElementById("productDesc");

    if(productImage && localStorage.getItem("gambar")){
        productImage.src = localStorage.getItem("gambar");
    }

    if(productName){
        productName.innerText  = localStorage.getItem("nama");
        productPrice.innerText = localStorage.getItem("harga");
        productDesc.innerText  = localStorage.getItem("deskripsi");
    }

    /* === KERANJANG === */
    tampilkanKeranjang();

    document.querySelectorAll(".keranjang").forEach(btn=>{
        btn.onclick = tambahKeranjang;
    });
});
