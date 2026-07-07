import { useState } from "react";
import { categories, Zikr } from "./data/athkar";

type Theme = "light" | "dark" | "green" | "blue" | "purple";

interface ThemeConfig {
  name: string;
  bg: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
  navBg: string;
  badge: string;
  buttonBg: string;
}

const themes: Record<Theme, ThemeConfig> = {
  light: {
    name: "فاتح",
    bg: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50",
    card: "bg-white/90 backdrop-blur-sm",
    text: "text-gray-800",
    subtext: "text-gray-500",
    border: "border-amber-200",
    navBg: "bg-white/95 backdrop-blur-md border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    buttonBg: "bg-amber-500 hover:bg-amber-600",
  },
  dark: {
    name: "داكن",
    bg: "bg-gradient-to-br from-gray-900 via-slate-900 to-zinc-900",
    card: "bg-gray-800/90 backdrop-blur-sm",
    text: "text-gray-100",
    subtext: "text-gray-400",
    border: "border-gray-700",
    navBg: "bg-gray-900/95 backdrop-blur-md border-gray-700",
    badge: "bg-gray-700 text-gray-300",
    buttonBg: "bg-gray-600 hover:bg-gray-500",
  },
  green: {
    name: "أخضر",
    bg: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
    card: "bg-white/90 backdrop-blur-sm",
    text: "text-emerald-900",
    subtext: "text-emerald-600",
    border: "border-emerald-200",
    navBg: "bg-white/95 backdrop-blur-md border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    buttonBg: "bg-emerald-500 hover:bg-emerald-600",
  },
  blue: {
    name: "أزرق",
    bg: "bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-50",
    card: "bg-white/90 backdrop-blur-sm",
    text: "text-blue-900",
    subtext: "text-blue-500",
    border: "border-blue-200",
    navBg: "bg-white/95 backdrop-blur-md border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    buttonBg: "bg-blue-500 hover:bg-blue-600",
  },
  purple: {
    name: "بنفسجي",
    bg: "bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50",
    card: "bg-white/90 backdrop-blur-sm",
    text: "text-purple-900",
    subtext: "text-purple-500",
    border: "border-purple-200",
    navBg: "bg-white/95 backdrop-blur-md border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    buttonBg: "bg-purple-500 hover:bg-purple-600",
  },
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>("morning");
  const [currentTheme, setCurrentTheme] = useState<Theme>("light");
  const [showThemePanel, setShowThemePanel] = useState(false);
  const [counters, setCounters] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [showModal, setShowModal] = useState<Zikr | null>(null);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg" | "xl">("md");

  const theme = themes[currentTheme];
  const currentCategory = categories.find((c) => c.id === activeCategory)!;

  const getKey = (catId: string, zikrId: number) => `${catId}-${zikrId}`;

  const handleCount = (catId: string, zikr: Zikr) => {
    const key = getKey(catId, zikr.id);
    setCounters((prev) => {
      const current = prev[key] || 0;
      const next = current + 1;
      if (next >= zikr.count) {
        setCompleted((c) => ({ ...c, [key]: true }));
        return { ...prev, [key]: zikr.count };
      }
      return { ...prev, [key]: next };
    });
  };

  const resetCounter = (catId: string, zikrId: number) => {
    const key = getKey(catId, zikrId);
    setCounters((prev) => ({ ...prev, [key]: 0 }));
    setCompleted((prev) => ({ ...prev, [key]: false }));
  };

  const fontSizes: Record<string, string> = {
    sm: "text-lg leading-10",
    md: "text-xl leading-[2.8rem]",
    lg: "text-2xl leading-[3.2rem]",
    xl: "text-3xl leading-[3.8rem]",
  };

  const isDark = currentTheme === "dark";

  return (
    <div
      className={`min-h-screen ${theme.bg} transition-all duration-500`}
      style={{ fontFamily: "'Cairo', sans-serif" }}
      dir="rtl"
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-40 border-b ${theme.navBg} border-${isDark ? "gray-700" : "current"} shadow-sm`}
      >
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${currentCategory.gradient} flex items-center justify-center shadow-md`}
            >
              <span className="text-xl">{currentCategory.icon}</span>
            </div>
            <div>
              <h1
                className={`text-lg font-bold ${theme.text}`}
                style={{ fontFamily: "'Amiri', serif" }}
              >
                أذكار المسلم
              </h1>
              <p className={`text-xs ${theme.subtext}`}>
                {currentCategory.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Font Size */}
            <div className="flex items-center gap-1">
              <button
                onClick={() =>
                  setFontSize((f) => {
                    const sizes = ["sm", "md", "lg", "xl"];
                    const idx = sizes.indexOf(f);
                    return (sizes[Math.max(0, idx - 1)] as any) || f;
                  })
                }
                className={`w-7 h-7 rounded-lg text-xs font-bold ${theme.badge} transition-all`}
              >
                A-
              </button>
              <button
                onClick={() =>
                  setFontSize((f) => {
                    const sizes = ["sm", "md", "lg", "xl"];
                    const idx = sizes.indexOf(f);
                    return (sizes[Math.min(3, idx + 1)] as any) || f;
                  })
                }
                className={`w-7 h-7 rounded-lg text-sm font-bold ${theme.badge} transition-all`}
              >
                A+
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setShowThemePanel(!showThemePanel)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${theme.badge} transition-all hover:scale-105`}
            >
              🎨
            </button>
          </div>
        </div>

        {/* Theme Panel */}
        {showThemePanel && (
          <div
            className={`border-t ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-100 bg-white/95"} px-4 py-3`}
          >
            <p
              className={`text-xs font-semibold mb-2 ${theme.subtext} text-center`}
            >
              اختر السمة
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              {(Object.keys(themes) as Theme[]).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setCurrentTheme(t);
                    setShowThemePanel(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-105 border-2 ${
                    currentTheme === t
                      ? "border-current scale-105 shadow-md"
                      : "border-transparent opacity-70"
                  } ${
                    t === "light"
                      ? "bg-amber-100 text-amber-700"
                      : t === "dark"
                        ? "bg-gray-700 text-gray-200"
                        : t === "green"
                          ? "bg-emerald-100 text-emerald-700"
                          : t === "blue"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                  }`}
                >
                  {themes[t].name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Category Tabs */}
      <div
        className={`sticky top-[65px] z-30 ${isDark ? "bg-gray-900/95" : "bg-white/80"} backdrop-blur-md border-b ${isDark ? "border-gray-700" : "border-gray-100"} shadow-sm`}
      >
        <div className="max-w-2xl mx-auto px-2 py-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? `bg-gradient-to-r ${cat.gradient} text-white shadow-lg scale-105`
                    : isDark
                      ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>{cat.icon}</span>
                <span className="whitespace-nowrap">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 pb-20 space-y-4">
        {/* Progress Bar */}
        <div
          className={`${theme.card} rounded-2xl p-4 border ${theme.border} shadow-sm`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className={`text-sm font-semibold ${theme.text}`}>
              تقدمك في {currentCategory.name}
            </span>
            <span className={`text-sm font-bold ${theme.subtext}`}>
              {
                currentCategory.athkar.filter(
                  (z) => completed[getKey(currentCategory.id, z.id)]
                ).length
              }{" "}
              / {currentCategory.athkar.length}
            </span>
          </div>
          <div
            className={`w-full h-2.5 rounded-full ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <div
              className={`h-2.5 rounded-full bg-gradient-to-r ${currentCategory.gradient} transition-all duration-500`}
              style={{
                width: `${
                  (currentCategory.athkar.filter(
                    (z) => completed[getKey(currentCategory.id, z.id)]
                  ).length /
                    currentCategory.athkar.length) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Athkar Cards */}
        {currentCategory.athkar.map((zikr, idx) => {
          const key = getKey(currentCategory.id, zikr.id);
          const count = counters[key] || 0;
          const isDone = completed[key];
          const progress = Math.min((count / zikr.count) * 100, 100);

          return (
            <div
              key={zikr.id}
              className={`${theme.card} rounded-2xl border ${
                isDone
                  ? isDark
                    ? "border-emerald-600"
                    : "border-emerald-300"
                  : theme.border
              } shadow-sm overflow-hidden transition-all duration-300 ${isDone ? "opacity-80" : "opacity-100"}`}
            >
              {/* Card Header */}
              <div
                className={`h-1.5 bg-gradient-to-r ${currentCategory.gradient} transition-all duration-500`}
                style={{ width: `${progress}%` }}
              />

              <div className="p-5">
                {/* Number Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${currentCategory.gradient} flex items-center justify-center`}
                  >
                    <span className="text-white text-xs font-bold">
                      {idx + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isDone && (
                      <span className="text-emerald-500 text-lg">✓</span>
                    )}
                    <button
                      onClick={() => setShowModal(zikr)}
                      className={`text-xs px-2 py-1 rounded-lg ${theme.badge} transition-all hover:scale-105`}
                    >
                      تفاصيل
                    </button>
                    <button
                      onClick={() => resetCounter(currentCategory.id, zikr.id)}
                      className={`text-xs px-2 py-1 rounded-lg ${isDark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-500"} transition-all hover:scale-105`}
                    >
                      إعادة
                    </button>
                  </div>
                </div>

                {/* Arabic Text */}
                <p
                  className={`${fontSizes[fontSize]} ${theme.text} font-normal mb-4 text-center`}
                  style={{ fontFamily: "'Amiri', serif", lineHeight: "2.8rem" }}
                >
                  {zikr.text}
                </p>

                {/* Source */}
                {zikr.source && (
                  <p className={`text-xs text-center mb-4 ${theme.subtext}`}>
                    📚 {zikr.source}
                  </p>
                )}

                {/* Counter Button */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div
                      className={`w-full h-1.5 rounded-full ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                    >
                      <div
                        className={`h-1.5 rounded-full bg-gradient-to-r ${currentCategory.gradient} transition-all duration-300`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className={`text-xs mt-1 ${theme.subtext}`}>
                      {count} / {zikr.count} مرة
                    </p>
                  </div>

                  <button
                    onClick={() => handleCount(currentCategory.id, zikr)}
                    disabled={isDone}
                    className={`flex-shrink-0 w-14 h-14 rounded-2xl font-bold text-white shadow-lg transition-all duration-200 ${
                      isDone
                        ? "bg-emerald-500 scale-95 cursor-default"
                        : `bg-gradient-to-br ${currentCategory.gradient} hover:scale-110 active:scale-95 hover:shadow-xl`
                    }`}
                  >
                    {isDone ? "✓" : "+١"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* All Done Message */}
        {currentCategory.athkar.every(
          (z) => completed[getKey(currentCategory.id, z.id)]
        ) && (
          <div
            className={`${theme.card} rounded-2xl p-6 border border-emerald-300 shadow-md text-center`}
          >
            <div className="text-5xl mb-3">🌿</div>
            <h3
              className="text-xl font-bold text-emerald-600 mb-2"
              style={{ fontFamily: "'Amiri', serif" }}
            >
              أحسنت! أتممت {currentCategory.name}
            </h3>
            <p className={`text-sm ${theme.subtext}`}>
              تقبّل الله منك وجعلها في ميزان حسناتك
            </p>
            <button
              onClick={() => {
                currentCategory.athkar.forEach((z) => {
                  resetCounter(currentCategory.id, z.id);
                });
              }}
              className="mt-4 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-sm transition-all hover:scale-105"
            >
              إعادة الأذكار
            </button>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          onClick={() => setShowModal(null)}
        >
          <div
            className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-3xl p-6 max-w-md w-full shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-800"}`}
              >
                تفاصيل الذكر
              </h3>
              <button
                onClick={() => setShowModal(null)}
                className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"} hover:scale-110 transition-all`}
              >
                ✕
              </button>
            </div>

            <div
              className={`rounded-2xl p-4 mb-4 ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
            >
              <p
                className={`text-xl text-center leading-loose ${isDark ? "text-gray-100" : "text-gray-800"}`}
                style={{ fontFamily: "'Amiri', serif" }}
              >
                {showModal.text}
              </p>
            </div>

            <div className="space-y-3">
              <div
                className={`flex items-center gap-3 p-3 rounded-xl ${isDark ? "bg-gray-700" : "bg-blue-50"}`}
              >
                <span className="text-2xl">📚</span>
                <div>
                  <p
                    className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-blue-500"}`}
                  >
                    المصدر
                  </p>
                  <p
                    className={`text-sm font-bold ${isDark ? "text-gray-200" : "text-blue-800"}`}
                  >
                    {showModal.source || "—"}
                  </p>
                </div>
              </div>

              <div
                className={`flex items-center gap-3 p-3 rounded-xl ${isDark ? "bg-gray-700" : "bg-amber-50"}`}
              >
                <span className="text-2xl">🔁</span>
                <div>
                  <p
                    className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-amber-500"}`}
                  >
                    عدد المرات
                  </p>
                  <p
                    className={`text-sm font-bold ${isDark ? "text-gray-200" : "text-amber-800"}`}
                  >
                    {showModal.count} {showModal.count === 1 ? "مرة" : "مرات"}
                  </p>
                </div>
              </div>

              {showModal.benefit && (
                <div
                  className={`flex items-start gap-3 p-3 rounded-xl ${isDark ? "bg-gray-700" : "bg-emerald-50"}`}
                >
                  <span className="text-2xl">💚</span>
                  <div>
                    <p
                      className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-emerald-600"}`}
                    >
                      الفضل والثواب
                    </p>
                    <p
                      className={`text-sm ${isDark ? "text-gray-200" : "text-emerald-800"} leading-relaxed`}
                    >
                      {showModal.benefit}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowModal(null)}
              className={`w-full mt-4 py-3 rounded-2xl font-bold text-white bg-gradient-to-r ${currentCategory.gradient} hover:scale-[1.02] transition-all shadow-lg`}
            >
              حسناً
            </button>
          </div>
        </div>
      )}

      {/* Bottom decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-emerald-400 to-indigo-500" />
    </div>
  );
}
