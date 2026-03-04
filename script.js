const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "/img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "/img/giolua.jpg" },
  { id: 3, name: "Cành Đào", price: 500000, img: "/img/canhdao.webp" },
  { id: 4, name: "Mứt Tết", price: 120000, img: "/img/muttet.webp" },
  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "/img/lixi.webp" },
  { id: 6, name: "Dưa Hấu", price: 60000, img: "/img/duahau.jpg" },
];

// Lấy ra các phần tử
const productListElement = document.querySelector("#product-list");

/**
 * Hàm format định dạng tiền việt nam
 * @param {*} price Giá tiền cần định dạng
 * @returns Giá tiền đã được định dạng
 */
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", { style: "currency", currency: "VND" });
};

const renderProducts = (products) => {
  if (Array.isArray(products)) {
    const productMaps = products.map((product) => {
      return `
       <div class="product-card">
            <img src=${product.img} alt="Hình ảnh ${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${formatCurrency(product.price)}</p>
            <button class="btn-add" id="btn-add-${product.id}">Thêm vào giỏ</button>
        </div>
      `;
    });

    // Chuyển đổi 1 mảng thành 1 chuỗi
    productListElement.innerHTML = productMaps.join("");
  }
};

renderProducts(products);
