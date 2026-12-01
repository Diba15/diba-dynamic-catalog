import { useLoaderData, useSearchParams } from 'react-router-dom';
import ProductCard from "./components/ProductCard.jsx";
import './output.css';

function App() {
  // Ambil data hasil saringan dari loader di index.js
  const { categories, subCategories, brands, products, filters } = useLoaderData();
  const [, setSearchParams] = useSearchParams();

  // Cari nama untuk ditampilkan di breadcrumb
  const selectedCategory = categories.find((c) => c.id === filters.category);
  const selectedSubCategory = subCategories.find((s) => s.id === filters.subcategory);
  const selectedBrand = brands.find((b) => b.id === filters.brand);

  // Saat Main Category berubah -> reset subcategory & brand
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { category: value } : {});
  };

  // Saat Sub-Category berubah -> pertahankan category, reset brand
  const handleSubCategoryChange = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ category: filters.category, subcategory: value });
    } else {
      setSearchParams({ category: filters.category });
    }
  };

  // Saat Brand berubah -> pertahankan category & subcategory
  const handleBrandChange = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({
        category: filters.category,
        subcategory: filters.subcategory,
        brand: value,
      });
    } else {
      setSearchParams({
        category: filters.category,
        subcategory: filters.subcategory,
      });
    }
  };

  // Tombol Reset Filter -> kosongkan URL params
  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Product Catalog</h1>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 gap-4 rounded-lg bg-white p-4 shadow sm:grid-cols-4">
          {/* Wajib name="category" */}
          <select
            name="category"
            value={filters.category}
            onChange={handleCategoryChange}
            className="rounded border p-2"
          >
            <option value="">Select Main Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Wajib name="subcategory", disabled kalau category belum dipilih */}
          <select
            name="subcategory"
            value={filters.subcategory}
            onChange={handleSubCategoryChange}
            disabled={!filters.category}
            className="rounded border p-2 disabled:bg-gray-100 disabled:text-gray-400"
          >
            <option value="">Select Sub-Category</option>
            {subCategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>

          {/* Wajib name="brand", disabled kalau subcategory belum dipilih */}
          <select
            name="brand"
            value={filters.brand}
            onChange={handleBrandChange}
            disabled={!filters.subcategory}
            className="rounded border p-2 disabled:bg-gray-100 disabled:text-gray-400"
          >
            <option value="">Select Brand</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleReset}
            className="rounded bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-600"
          >
            Reset Filter
          </button>
        </div>

        {/* Breadcrumb: wajib class="product-breadcrumb" & aria-label="breadcrumb" */}
        <nav className="product-breadcrumb text-sm text-gray-600" aria-label="breadcrumb">
          <span>All Products</span>
          {selectedCategory && <span> / {selectedCategory.name}</span>}
          {selectedSubCategory && <span> / {selectedSubCategory.name}</span>}
          {selectedBrand && <span> / {selectedBrand.name}</span>}
        </nav>

        {/* Product List: wajib dibungkus tag <section> */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard product={product} />
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;