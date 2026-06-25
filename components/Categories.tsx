// components/Categories.jsx
import Link from "next/link";
import {
  BookOpen,
  Pencil,
  PenTool,
  Sticker,
  Package,
  Shapes,
} from "lucide-react";

const categories = [
  {
    name: "دفتر و کاغذ",
    icon: BookOpen,
    href: "/category/notebooks",
  },
  {
    name: "مداد و تراش",
    icon: Pencil,
    href: "/category/pencils",
  },
  {
    name: "خودکار و ماژیک",
    icon: PenTool,
    href: "/category/pens",
  },
  {
    name: "استیکر و فانتزی",
    icon: Sticker,
    href: "/category/stickers",
  },
  {
    name: "لوازم تحریر",
    icon: Package,
    href: "/category/stationery",
  },
  {
    name: "بازی فکری",
    icon: Shapes,
    href: "/category/toys",
  },
];

export default function Categories() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">

        <div className="text-center mb-12">
          <span className="text-amber-700 font-semibold">
            دسته‌بندی محصولات
          </span>

          <h2 className="text-4xl font-bold mt-3">
            هر چیزی که نیاز داری
          </h2>

          <p className="text-gray-500 mt-3">
            دسته‌بندی مورد نظرت را انتخاب کن و خریدت را شروع کن.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={category.href}
                className="group bg-white rounded-3xl p-6 border border-amber-100 hover:border-amber-700 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 flex items-center justify-center group-hover:bg-amber-700 transition">
                  <Icon
                    size={30}
                    className="text-amber-700 group-hover:text-white transition"
                  />
                </div>

                <h3 className="mt-4 font-bold text-gray-800">
                  {category.name}
                </h3>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}