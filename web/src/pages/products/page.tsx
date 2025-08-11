import { api } from "@/lib/fetch";
import type { products } from "@/lib/type";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductsPage = () => {
  const [data, setData] = useState<products[]>([]);

  // const session = auth.getUser();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/products");
        setData(response);
      } catch (error) {
        console.error("Failed to fetch:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="px-6 md:px-0">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 text-center my-35 gap-5">
        {data.map((item, index) => (
          <div key={index} className="mx-auto">
            <Link to={`/products/${item.id}`}>
              <img
                src={`/products/${item.image}`}
                alt={item.name}
                className="w-50 h-60 object-contain"
              />
              <p className="py-2">{item.name}</p>
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
};
export default ProductsPage;
