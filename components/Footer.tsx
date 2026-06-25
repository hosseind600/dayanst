// components/Footer.jsx

import Link from "next/link";
import {
  Send,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-amber-700 text-white mt-20">
      
      {/* Top CTA */}
      <div className="container mx-auto px-4">
        <div className="bg-amber-600 rounded-3xl p-8 md:p-10 -translate-y-10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div>
              <h3 className="text-2xl font-bold">
                🎒 آماده بازگشت به مدرسه؟
              </h3>
              <p className="text-amber-100 mt-2">
                جدیدترین نوشت‌افزارها و محصولات فانتزی را با بهترین قیمت تهیه کن.
              </p>
            </div>

            <Link
              href="/shop"
              className="bg-white text-amber-700 px-6 py-3 rounded-xl font-bold hover:bg-amber-50 transition"
            >
              شروع خرید
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 pb-10">
        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold mb-4">
              نوشت‌افزار من
            </h2>

            <p className="text-amber-100 leading-8">
              مرجع خرید نوشت‌افزار، لوازم مدرسه و محصولات فانتزی برای
              دانش‌آموزان و خانواده‌ها.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              دسترسی سریع
            </h3>

            <ul className="space-y-3 text-amber-100">
              <li>
                <Link href="/">خانه</Link>
              </li>
              <li>
                <Link href="/shop">فروشگاه</Link>
              </li>
              <li>
                <Link href="/categories">دسته‌بندی‌ها</Link>
              </li>
              <li>
                <Link href="/blog">وبلاگ</Link>
              </li>
              <li>
                <Link href="/contact">تماس با ما</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              دسته‌بندی‌ها
            </h3>

            <ul className="space-y-3 text-amber-100">
              <li>دفتر و کاغذ</li>
              <li>خودکار و مداد</li>
              <li>جامدادی</li>
              <li>استیکر فانتزی</li>
              <li>بازی فکری</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-xl mb-4">
              ارتباط با ما
            </h3>

            <div className="space-y-4 text-amber-100">

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>0912 000 0000</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@example.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>بوشهر، ایران</span>
              </div>

            </div>

            <div className="flex gap-4 mt-6">


              <Link
                href="#"
                className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition"
              >
                <Send size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-amber-600 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">

            <div>
              <h4 className="font-bold text-lg">
                عضویت در خبرنامه
              </h4>
              <p className="text-amber-100 text-sm mt-1">
                از تخفیف‌ها و محصولات جدید باخبر شوید.
              </p>
            </div>

            <form className="flex w-full lg:w-auto gap-2">
              <input
                type="email"
                placeholder="ایمیل شما"
                className="bg-white text-gray-800 px-4 py-3 rounded-xl w-full lg:w-80 outline-none"
              />

              <button
                className="bg-black text-white px-6 rounded-xl hover:bg-gray-900"
              >
                عضویت
              </button>
            </form>

          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-amber-600 mt-8 pt-8 text-center text-amber-100 text-sm">
          © {new Date().getFullYear()} تمامی حقوق این وب‌سایت محفوظ است.
        </div>
      </div>
    </footer>
  );
}