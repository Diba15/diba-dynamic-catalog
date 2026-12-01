export default function ProductCard({ product }) {
    return (
        <div key={product.id} className="rounded-lg bg-white p-4 shadow">
            <h2 className="font-semibold text-gray-800">{product.name}</h2>
            <p className="mt-1 text-sm text-gray-600">
                Rp {product.price.toLocaleString('id-ID')}
            </p>
        </div>
    );
}