import "./globals.css";

export const metadata = {
  title: "تطبيق ملك التعليمي - Malak App",
  description: "منصة تعليمية متخصصة في تبسيط الحضارة الإسلامية",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-[rgb(250,251,255)] text-slate-900 font-sans">
        <nav className="fixed top-0 w-full z-100 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">م</div>
              <span className="text-xl font-black text-slate-900 leading-none">موقع  ملك</span>
            </div>
            
            {/* روابط القائمة المحدثة */}
            <div className="flex items-center gap-6 text-sm font-black text-slate-500 uppercase tracking-wide">
              <a href="/" className="hover:text-blue-600 transition-all">الرئيسية</a>
              <a href="/units" className="hover:text-blue-600 transition-all">الوحدات</a>
              <a href="/exam" className="hover:text-blue-600 transition-all">الاختبار</a>
              <a href="/about" className="hover:text-blue-600 transition-all">دليل الموقع</a>
            </div>
          </div>
        </nav>

        <main className="pt-20">{children}</main>
        
        <footer className="bg-slate-900 text-white py-12 mt-20 text-center">
          <p className="text-slate-500 font-medium">© 2026 جميع الحقوق محفوظة لتطبيق ملك</p>
        </footer>
      </body>
    </html>
  );
}