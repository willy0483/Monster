import { api } from "@/lib/fetch";
import type { DetailsProducts } from "@/lib/type";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Details = () => {
  const [product, setProduct] = useState<DetailsProducts>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { product_id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get(`/products/${product_id}`);
        setProduct(response);
      } catch (error) {
        console.error("Failed to fetch:", error);
        setError("Failed to load product details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [product_id]);

  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-lg text-white">Loading product details...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-lg text-red-600">{error}</div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-lg text-white">Product not found</div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <figure className="flex justify-center items-center min-h-[500px]">
          <img
            src={`/products/${product?.image}`}
            alt={product?.name}
            className="max-w-full max-h-[500px] w-auto h-auto object-contain shadow-lg rounded-lg"
          />
        </figure>

        <div className="my-auto">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-accent-default mb-2">
                {product?.name}
              </h1>
              <p className="text-lg text-gray-600">{product?.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">
                  {product?.price} kr
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Stock:</span>
                  <span
                    className={`text-sm font-medium ${
                      product?.stock && product.stock > 0
                        ? product.stock > 5
                          ? "text-green-600"
                          : "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {product?.stock} available
                  </span>
                </div>
              </div>

              <div className="border-t pt-4">
                <button
                  className={`w-full py-3 px-6 rounded-lg font-medium hover:cursor-pointer transition-colors ${
                    product?.stock && product.stock > 0
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!product?.stock || product.stock === 0}
                >
                  {product?.stock && product.stock > 0
                    ? "Add to Cart"
                    : "Out of Stock"}
                </button>
              </div>

              <div className="text-sm text-gray-500 space-y-1">
                <p>Product ID: {product?.id}</p>
                <p>SKU: {product?.slug}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Details;
