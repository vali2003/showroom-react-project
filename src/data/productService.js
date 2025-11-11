// src/services/productService.js

const STORAGE_KEY = "products";





// ✅ Get only “auto” products
export const getAutoProducts = () => {
  return getAllProducts().filter((p) => p.productId === "auto");
};

// ✅ Add (POST)
export const addAutoProduct = (newProduct) => {
  const products = getAllProducts();
  const id = Date.now();
  const updated = [...products, { id, productId: "auto", ...newProduct }];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

// ✅ Update (PUT)
export const updateAutoProduct = (id, updatedData) => {
  const products = getAllProducts();
  const updated = products.map((p) =>
    p.id === id ? { ...p, ...updatedData } : p
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

// ✅ Delete (DELETE)
export const deleteAutoProduct = (id) => {
  const products = getAllProducts();
  const updated = products.filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};
// 🔍 Simple Filter
export const filterProducts = (category = "", keyword = "") => {
  return getAllProducts().filter((p) => {
    const matchCategory = category ? p.productId === category : true;
    const matchKeyword = keyword
      ? p.productName.toLowerCase().includes(keyword.toLowerCase()) ||
        p.productCompany.toLowerCase().includes(keyword.toLowerCase())
      : true;
    return matchCategory && matchKeyword;
  });
};

// 🔽 Simple Sort
export const sortProducts = (sortBy = "price", order = "asc") => {
  return [...getAllProducts()].sort((a, b) => {
    let x = a[sortBy], y = b[sortBy];
    if (sortBy === "name") {
      x = a.productName.toLowerCase();
      y = b.productName.toLowerCase();
    }
    const result = x > y ? 1 : x < y ? -1 : 0;
    return order === "asc" ? result : -result;
  });
};
