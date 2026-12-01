import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import data from './data/data.json';

/**
 * Loader function untuk mengambil data dari data.json dan memfilter produk berdasarkan query params
 */
function loader({ request }) {
  // Ambil query params dari URL
  const url = new URL(request.url);
  const category = url.searchParams.get("category") || "";
  const rawSubCategory = url.searchParams.get("subcategory") || "";
  const rawBrand = url.searchParams.get("brand") || "";

  // Proses filtering data berdasarkan query params untuk subcategory dan brand
  const subCategories = category
    ? data.subCategories.filter((item) => item.categoryId === category)
    : [];

  // Validasi subcategory dan brand berdasarkan data yang ada
  const subcategory = subCategories.some((item) => item.id === rawSubCategory)
    ? rawSubCategory
    : "";

  // Jika subcategory valid, filter brands berdasarkan subcategory, jika tidak, kosongkan brands
  const brands = subcategory
    ? data.brands.filter((item) => item.subCategoryId === subcategory)
    : [];

  // Validasi brand berdasarkan data yang ada
  const brand = brands.some((item) => item.id === rawBrand) ? rawBrand : "";

  // Filter produk berdasarkan category, subcategory, dan brand yang valid
  let products = data.products;
  if (brand) {
    products = products.filter((item) => item.brandId === brand);
  } else if (subcategory) {
    const validBrandIds = brands.map((b) => b.id);
    products = products.filter((item) => validBrandIds.includes(item.brandId));
  } else if (category) {
    const validSubIds = subCategories.map((s) => s.id);
    const validBrandIds = data.brands
      .filter((b) => validSubIds.includes(b.subCategoryId))
      .map((b) => b.id);
    products = products.filter((item) => validBrandIds.includes(item.brandId));
  }

  return {
    categories: data.categories,
    subCategories,
    brands,
    products,
    filters: { category, subcategory, brand },
  };
}

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    loader: loader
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
