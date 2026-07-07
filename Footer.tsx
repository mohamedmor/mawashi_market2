export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-stone-500">
        <div className="mb-2 text-2xl">🐄 🐑 🐐 🐂</div>
        <p className="font-semibold text-stone-700">سوق المواشي</p>
        <p className="mt-1">منصة تجمع بين بائعي ومشتري الأنعام في مكان واحد</p>
        <p className="mt-3 text-xs text-stone-400">
          © {new Date().getFullYear()} جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
