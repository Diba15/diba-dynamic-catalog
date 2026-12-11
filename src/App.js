import { useLoaderData, useNavigation, useSearchParams } from 'react-router-dom';
import ProductCard from "./components/ProductCard.jsx";
import CustomSelect from "./components/CustomSelect.jsx";
import './style/output.css';

function App() {
  // Ambil data hasil saringan dari loader di index.js
  const { categories, subCategories, brands, products, filters } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();

  // Tampilkan loading state ketika sedang menunggu data dari loader
  const isLoading = navigation.state === "loading";

  // Cari nama untuk ditampilkan di breadcrumb
  const selectedCategory = categories.find((c) => c.id === filters.category);
  const selectedSubCategory = subCategories.find((s) => s.id === filters.subcategory);
  const selectedBrand = brands.find((b) => b.id === filters.brand);

  // Fungsi untuk mengubah query params di URL ketika filter berubah
  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value) newParams.set(key, value);
    else newParams.delete(key);

    if (key === "category") {
      newParams.delete("subcategory");
      newParams.delete("brand");
    } else if (key === "subcategory") {
      newParams.delete("brand");
    }

    setSearchParams(newParams);
  }

  // Tombol Reset Filter -> kosongkan URL params
  const handleReset = () => {
    setSearchParams({});
  };

  let productsContent;

  if (isLoading) {
    productsContent = (
      <div className="col-span-full text-center text-gray-500">
        Loading products...
      </div>
    );
  } else if (products.length > 0) {
    productsContent = products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ));
  } else {
    productsContent = (
      <div className="col-span-full text-center text-gray-500">
        No products found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Product Catalog</h1>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 gap-4 rounded-lg bg-white p-4 shadow sm:grid-cols-4">
          {/* Wajib name="category" */}
          <CustomSelect
            name="category"
            value={filters.category}
            onChange={(e) => handleFilterChange("category", e.target.value)}
            placeholder="Select Main Category"
            options={categories}
          />

          {/* Wajib name="subcategory", disabled kalau category belum dipilih */}
          <CustomSelect
            name="subcategory"
            value={filters.subcategory}
            onChange={(e) => handleFilterChange("subcategory", e.target.value)}
            placeholder="Select Sub-Category"
            options={subCategories}
            disabled={!filters.category}
          />

          {/* Wajib name="brand", disabled kalau subcategory belum dipilih */}
          <CustomSelect
            name="brand"
            value={filters.brand}
            onChange={(e) => handleFilterChange("brand", e.target.value)}
            placeholder="Select Brand"
            options={brands}
            disabled={!filters.subcategory}
          />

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
          {productsContent}
        </section>
      </div>
    </div>
  );
}

export default App;