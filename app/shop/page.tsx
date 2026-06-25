"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProducts, getCategories } from "./services";

export default function ShopPage() {
    const products = getProducts();
    const categories = getCategories();

    const [search, setSearch] = useState("");
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());
            const matchesCategory =
                selectedCategories.length === 0 ||
                (product.category && selectedCategories.includes(product.category));
            const price = Number(product.price);
            const min = minPrice ? Number(minPrice) : 0;
            const max = maxPrice ? Number(maxPrice) : Number.MAX_SAFE_INTEGER;
            const matchesPrice = price >= min && price <= max;
            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, search, selectedCategories, minPrice, maxPrice]);

    const toggleCategory = (category: string) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((item) => item !== category)
                : [...prev, category]
        );
    };

    return (

        <section className="py-20">
            <div className="container mx-auto px-4">

                <div className="text-center mb-12">


                    <h2 className="text-4xl font-bold mt-3">
                         فروشگاه
                    </h2>

                    <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                        جدیدترین نوشت‌افزارها و محصولات جذاب دانش‌آموزی را اینجا پیدا کنید.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-4">
                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-2xl border p-6 mb-6">
                            <h4 className="font-bold mb-3">جستجو</h4>
                            <input
                                type="text"
                                placeholder="نام محصول..."
                                className="w-full border rounded-lg px-3 py-2 mb-4"
                            />

                            <h4 className="font-bold mb-3">دسته‌بندی</h4>
                            <div className="flex flex-col space-y-2 mb-4">
                                {categories.map((category) => (
                                    <label key={category} className="inline-flex items-center">
                                        <input type="checkbox" className="form-checkbox" />
                                        <span className="mr-2">{category}</span>
                                    </label>
                                ))}
                            </div>

                            <h4 className="font-bold mb-3">قیمت</h4>
                            <div className="flex items-center space-x-3">
                                <input type="number" placeholder="از" className="w-1/2 border rounded-lg px-2 py-1" />
                                <input type="number" placeholder="تا" className="w-1/2 border rounded-lg px-2 py-1" />
                            </div>
                        </div>
                    </aside>

                    {/* Products grid */}
                    <div className="lg:col-span-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <article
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
                                    <div className="text-right">
                                        
                                        <div className="text-amber-700 font-bold text-xl">{product.price} تومان</div>
                                        {product.category && (
                                            <div className="text-xs text-gray-500 mt-1">{product.category}</div>
                                        )}
                                    </div>

                                    <Link
                                        href={`/product/${product.id}`}
                                        className="bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-xl transition"
                                    >
                                        مشاهده
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                    </div>
                </div>
            </div>
        </section>
    )
}