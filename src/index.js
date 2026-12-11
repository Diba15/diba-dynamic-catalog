import React from 'react';
import ReactDOM from 'react-dom/client';
import './style/index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import data from './data/data.json';

/**
 * Loader function untuk mengambil data dari data.json dan memfilter produk berdasarkan query params
 */
async function loader({ request }) {

  // Simulasi delay fetch data dari server
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Ambil query params dari URL
  const url = new URL(request.url);
  const rawCategory = url.searchParams.get("category") || "";
  const rawSubCategory = url.searchParams.get("subcategory") || "";
  const rawBrand = url.searchParams.get("brand") || "";

  // Abaikan category dari URL jika tidak valid
  const category = data.categories.some((item) => item.id === rawCategory)
    ? rawCategory
    : "";

  // Ambil sub-kategori milik kategori yang dipilih
  const subCategories = category
    ? data.subCategories.filter((item) => item.categoryId === category)
    : [];

  // Abaikan subcategory dari URL jika tidak termasuk dalam kategori terpilih
  const subCategory = subCategories.some((item) => item.id === rawSubCategory)
    ? rawSubCategory
    : "";

  // Ambil brand milik sub-kategori yang valid
  const brands = subCategory
    ? data.brands.filter((item) => item.subCategoryId === subCategory)
    : [];

  // Abaikan brand dari URL jika tidak termasuk dalam sub-kategori terpilih
  const brand = brands.some((item) => item.id === rawBrand) ? rawBrand : "";

  // Saring produk mulai dari filter paling spesifik (brand -> subcategory -> category)
  let products = data.products;
  if (brand) {
    products = products.filter((item) => item.brandId === brand);
  } else if (subCategory ) {
    const validBrandIds = brands.map((b) => b.id);
    products = products.filter((item) => validBrandIds.includes(item.brandId));
  } else if (category) {
    const validSubIds = subCategories.map((s) => s.id);
    const validBrandIds = data.brands
      .filter((b) => validSubIds.includes(b.subCategoryId))
      .map((b) => b.id);
    products = products.filter((item) => validBrandIds.includes(item.brandId));
  }

  // Kalau diperlukan validasi URL params yang lebih ketat
  // // Cek apakah ada parameter di URL yang tidak valid atau tidak cocok dengan parent-nya
  // const isInvalidFilter =
  //   rawCategory !== category ||
  //   rawSubCategory !== subCategory ||
  //   rawBrand !== brand;

  // // Jika ada ID tidak valid di URL, kosongkan produk; jika valid, saring seperti biasa
  // let products = [];

  // if (!isInvalidFilter) {
  //   products = data.products;
  //   if (brand) {
  //     products = products.filter((item) => item.brandId === brand);
  //   } else if (subCategory) {
  //     const validBrandIds = brands.map((b) => b.id);
  //     products = products.filter((item) => validBrandIds.includes(item.brandId));
  //   } else if (category) {
  //     const validSubIds = subCategories.map((s) => s.id);
  //     const validBrandIds = data.brands
  //       .filter((b) => validSubIds.includes(b.subCategoryId))
  //       .map((b) => b.id);
  //     products = products.filter((item) => validBrandIds.includes(item.brandId));
  //   }
  // }

  return {
    categories: data.categories,
    subCategories,
    brands,
    products,
    filters: { category, subcategory: subCategory, brand },
  };
}

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    loader: loader,
    hydrateFallbackElement: (
      <div className="p-6 text-center text-gray-600">Loading catalog...</div>
    ),
  }
]);


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
