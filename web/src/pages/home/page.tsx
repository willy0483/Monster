import { useEffect, useState } from "react";
import { api } from "../../lib/fetch";
import type { products } from "../../lib/type";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/utils";

const Home = () => {
  const [data, setData] = useState<products[]>([]);
  const [loading, setLoading] = useState<boolean>();
  const [error, setError] = useState<string | null>();

  const { loginData, logout } = useAuth();

  useEffect(() => {
    if (!loginData) {
      logout();
    }
  }, [loginData, logout]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get("/products", null);
        setData(response);
      } catch (error) {
        console.error("Failed to fetch:", error);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-lg text-white">Loading...</div>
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

  if (!data) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-lg text-white">Products not found</div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="text-center  my-10">
        <h2>
          Welcome {loginData?.user.name}
          <span className="text-accent-default">.</span>
        </h2>
      </section>
      <div className="px-6 md:px-0">
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 text-center my-20 gap-5">
          {data.slice(0, 3).map((item, index) => (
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
    </>
  );
};
export default Home;
