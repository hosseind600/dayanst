import Image from "next/image";

const features = [
  {
    title: "تضمین بازگشت وجه",
    description: "اگر از کالا راضی نبودید، بازگشت وجه برای شما فراهم شده است.",
    icon: (
      <path
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    color: "text-blue-600",
  },
  {
    title: "بازگشت وجه 7 روزه",
    description: "امکان بازگشت کالا تا 7 روز پس از خرید برای تجربه‌ای بدون نگرانی.",
    icon: (
      <path
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    color: "text-green-600",
  },
  {
    title: "ارسال سریع با پست ایران",
    description: "ارسال سریع سفارشات با پست ایران برای تحویل امن و به موقع.",
    icon: (
      <path
        d="M13 10V3L4 14h7v7l9-11h-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
    color: "text-orange-600",
  },
];

export default function AboutPage() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            درباره ما
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-500 mx-auto max-w-2xl">
            در نوشت‌افزار دایان، کیفیت، اصالت و رضایت مشتری در مرکز همهٔ تصمیم‌های ما قرار دارد.
            تلاش ما فراهم‌سازی محصولات کاربردی، زیبا و با دوام برای دانش‌آموزان و هنرمندان است.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="group overflow-hidden rounded-[28px] shadow-2xl shadow-slate-200/70 transition-all duration-500 hover:-translate-y-1">
            <Image
              src="/hero.png"
              alt="ماموریت نوشت افزار دایان"
              width={700}
              height={520}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>

          <div>
            <h3 className="text-3xl font-semibold text-slate-900 mb-5">ماموریت و چشم‌انداز</h3>
            <p className="text-slate-600 leading-8 mb-8">
              ماموریت ما ارتقاء تجربهٔ نوشتن و یادگیری با ارائه محصولات باکیفیت، طراحی فکرشده و پشتیبانی سریع است. چشم‌انداز ما تبدیل‌شدن به مرجع مطمئن نوشت‌افزار در ایران است.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="text-2xl font-semibold text-slate-900 mb-3">راه‌های خرید</h4>
                <p className="text-slate-500 leading-7">
                  برای خرید می‌توانید از فروشگاه آنلاین ما، کانال رسمی در اپلیکیشن «بله» یا صفحات فروش در پلتفرم‌های معتبر مانند «ایسام» استفاده کنید. در هر صورت، پرداخت امن و پشتیبانی پس از فروش تضمین شده است.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-[28px] border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <svg
                      className={`w-12 h-12 mx-auto mb-4 ${feature.color}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {feature.icon}
                    </svg>
                    <h5 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h5>
                    <p className="text-slate-500 leading-7">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
