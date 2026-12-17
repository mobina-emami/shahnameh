export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 text-caption leading-7 text-stone sm:px-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-gold">شاهنامه</p>
          <p className="mt-2">سفری تصویری و شنیداری در حماسهٔ ابوالقاسم فردوسی.</p>
        </div>
        <div>
          <p className="text-parchment/70">منابع</p>
          <ul className="mt-2 space-y-1">
            <li>
              متن شاهنامه، چکیده‌ها و معنی بیت‌ها: گنجور
            </li>
            <li>گفتارها: دکتر محمدجعفر محجوب</li>
          </ul>
        </div>
        <div>
          <p className="text-parchment/70">دربارهٔ تصویرها</p>
          <p className="mt-2">تصویرها برداشت هنری‌اند، نه بازسازی تاریخی.</p>
        </div>
      </div>
    </footer>
  );
}
