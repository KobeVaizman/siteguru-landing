// components/Portfolio.jsx
import React, { useEffect, useState } from "react";

/** טוען רשומות מה-collection "portfolio" בצורה חסינה לשמות ישויות שונים */
async function loadPortfolioSafe() {
  try {
    const mod = await import("@/api/entities");
    if (mod?.Portfolio?.list) return await mod.Portfolio.list();
  } catch {}
  try {
    const mod = await import("@/api/entities/Portfolios");
    if (mod?.Portfolios?.list) return await mod.Portfolios.list();
  } catch {}
  try {
    const mod = await import("@/api/entities/portfolio");
    if (mod?.portfolio?.list) return await mod.portfolio.list();
  } catch {}
  console.warn("לא נמצאה ישות פורטפוליו (Portfolio/Portfolios). ודא ששם ה-Collection הוא portfolio והישות קיימת.");
  return [];
}

export default function PortfolioSection() {
  const [portfolios, setPortfolios] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await loadPortfolioSafe();
        if (!mounted) return;
        setPortfolios(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Error loading portfolio:", e);
        setError("שגיאה בטעינת הפורטפוליו");
      }
    })();
    return () => (mounted = false);
  }, []);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-gray-900 mb-4">פרויקטים נבחרים</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">דוגמאות לעבודות מוצלחות שביצענו עבור לקוחותינו</p>
        </div>

        {error && <p className="text-center text-red-500 mb-6">{error}</p>}

        {portfolios?.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {portfolios.map((p, idx) => (
              <div
                key={`${p?.title || "p"}-${idx}`}
                className="ball aspect-square rounded-full overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer group relative"
                data-aos="zoom-in"
                data-aos-delay={idx * 80}
                onClick={() => window.handlePortfolioClick?.(p?.href, p?.video)}
              >
                <img
                  src={p?.poster}
                  alt={p?.title || "תצוגת פרויקט"}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-600 text-lg px-4 text-center">{p?.title || "Project"}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">תיק העבודות יועלה בקרוב...</p>
          </div>
        )}

        <div className="text-center mt-6" style={{ color: "var(--sg-muted)" }}>
          נטענו {portfolios?.length || 0} פרויקטים ✔︎
        </div>
      </div>
    </section>
  );
}