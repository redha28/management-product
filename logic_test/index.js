// alasan perubahan ini di lakukan adalah untuk membuat code lebih readable dan mudah di maintain
// karena ketika ada perubahan cukup membuat type dan juga berapa persen diskonnya

function getDiscountPrice(price, type) {
  const discountMap = {
    GOLD: 0.8,
    SILVER: 0.9,
    // untuk membuat type baru cukup menambahkan di object ini
  };

  return price * (discountMap[type] || 1);
}

console.log(getDiscountPrice(100, "GOLD"));
console.log(getDiscountPrice(100, "SILVER"));
console.log(getDiscountPrice(100, ""));
