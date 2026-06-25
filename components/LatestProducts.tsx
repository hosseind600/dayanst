// components/LatestProducts.jsx
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "دفتر فنری 80 برگ",
    price: "95,000",
    image: "/products/1.png",
  },
  {
    id: 2,
    name: "خودکار ژله‌ای معطر",
    price: "100,000",
    image: "/products/1.png",
  },
  {
    id: 3,
    name: "استیکر کرومی",
    price: "45,000",
    image: "/products/1.png",
  },
  {
    id: 4,
    name: "مکعب روبیک",
    price: "200,000",
    image: "/products/1.png",
  },
];

export default function LatestProducts() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
          <span className=" text-amber-700 font-semibold">
            جدیدترین محصولات
          </span>

          <h2 className="text-4xl font-bold mt-3">
            تازه‌های فروشگاه
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            جدیدترین نوشت‌افزارها و محصولات جذاب دانش‌آموزی را اینجا پیدا کنید.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-amber-700 font-bold text-xl">
                    {product.price} تومان
                  </span>

                  <Link
                    href={`/product/${product.id}`}
                    className="bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-xl transition"
                  >
                    مشاهده
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}