import React, { useEffect, useMemo, useRef, useState } from "react";

/* === 54 fallbacks (כמו ב-CSV שלך) === */
const FALLBACK_URLS = [
  "https://siteguru.co.il/_next/static/media/1.26c54fbf.png",
  "https://siteguru.co.il/_next/static/media/2.6a3071a7.png",
  "https://siteguru.co.il/_next/static/media/3.8fe8ee4a.png",
  "https://siteguru.co.il/_next/static/media/4.0d03a5ec.png",
  "https://siteguru.co.il/_next/static/media/5.f5774b2d.png",
  "https://siteguru.co.il/_next/static/media/6.2c1e86ae.png",
  "https://siteguru.co.il/_next/static/media/7.b8fc5668.png",
  "https://siteguru.co.il/_next/static/media/8.26f23a61.png",
  "https://siteguru.co.il/_next/static/media/9.b7891f21.png",
  "https://siteguru.co.il/_next/static/media/10.2a03185a.png",
  "https://siteguru.co.il/_next/static/media/11.0606bc03.png",
  "https://siteguru.co.il/_next/static/media/12.0370119e.png",
  "https://siteguru.co.il/_next/static/media/13.9dec5542.png",
  "https://siteguru.co.il/_next/static/media/14.d1d62e3d.png",
  "https://siteguru.co.il/_next/static/media/15.2eadda9a.png",
  "https://siteguru.co.il/_next/static/media/16.f1953d7c.png",
  "https://siteguru.co.il/_next/static/media/17.e9751afa.png",
  "https://siteguru.co.il/_next/static/media/18.f2eb5fe8.png",
  "https://siteguru.co.il/_next/static/media/19.c95ea391.png",
  "https://siteguru.co.il/_next/static/media/20.d67d271b.png",
  "https://siteguru.co.il/_next/static/media/21.0d353657.png",
  "https://siteguru.co.il/_next/static/media/22.e944944b.png",
  "https://siteguru.co.il/_next/static/media/23.21da47d0.png",
  "https://siteguru.co.il/_next/static/media/24.13541037.png",
  "https://siteguru.co.il/_next/static/media/25.d5dafba0.png",
  "https://siteguru.co.il/_next/static/media/26.f6b6eb76.png",
  "https://siteguru.co.il/_next/static/media/27.8bdc38fa.png",
  "https://siteguru.co.il/_next/static/media/28.6754edaf.png",
  "https://siteguru.co.il/_next/static/media/29.25332169.png",
  "https://siteguru.co.il/_next/static/media/30.cc15bbeb.png",
  "https://siteguru.co.il/_next/static/media/31.e8d664a9.png",
  "https://siteguru.co.il/_next/static/media/32.9f802744.png",
  "https://siteguru.co.il/_next/static/media/33.5299e8d3.png",
  "https://siteguru.co.il/_next/static/media/34.4cfbf4f3.png",
  "https://siteguru.co.il/_next/static/media/35.1c7a4c2c.png",
  "https://siteguru.co.il/_next/static/media/36.16a81598.png",
  "https://siteguru.co.il/_next/static/media/37.42f2b0a7.png",
  "https://siteguru.co.il/_next/static/media/38.72faa6a7.png",
  "https://siteguru.co.il/_next/static/media/39.0f907d65.png",
  "https://siteguru.co.il/_next/static/media/40.5f11cdfc.png",
  "https://siteguru.co.il/_next/static/media/41.634bdb94.png",
  "https://siteguru.co.il/_next/static/media/42.b3954f7a.png",
  "https://siteguru.co.il/_next/static/media/43.b891647d.png",
  "https://siteguru.co.il/_next/static/media/44.a20d4d01.png",
  "https://siteguru.co.il/_next/static/media/45.c9f2923b.png",
  "https://siteguru.co.il/_next/static/media/46.87dc5e71.png",
  "https://siteguru.co.il/_next/static/media/47.bf26caaa.png",
  "https://siteguru.co.il/_next/static/media/48.3ee9ee58.png",
  "https://siteguru.co.il/_next/static/media/49.85dc07b7.png",
  "https://siteguru.co.il/_next/static/media/50.1dd2a414.png",
  "https://siteguru.co.il/_next/static/media/51.74321c30.png",
  "https://siteguru.co.il/_next/static/media/52.1ba363f4.png",
  "https://siteguru.co.il/_next/static/media/53.4ecbbe24.png",
  "https://siteguru.co.il/_next/static/media/54.fde4b404.png",
];

/* נסיון טעינה מ-Entities/Data (אם מחזיר רק עמוד ראשון – עדיין נשלב עם fallbacks) */
async function tryLoadFromAPIs() {
  const paths = [
    "@/api/entities",
    "@/api/entities/Logo",
    ".@/api/entities/Logos",
    ".@/api/entities/Logo",
    "@/data/Logos",
    "@/data/Logo",
    "../data/Logos",
    "../data/Logo",
  ];
  for (const p of paths) {
    try {
      const m = await import(/* @vite-ignore */ p);
      const API = m?.Logos ?? m?.Logo ?? m?.default ?? null;
      if (API?.list) {
        const res =
          (await API.list({ limit: 500 })) ||
          (await API.list()) ||
          [];
        if (Array.isArray(res) && res.length) {
          return res
            .filter((r) => r?.url)
            .map((r, i) => ({ url: r.url, alt: r.alt || r.name || `לוגו ${i + 1}` }));
        }
      }
    } catch {}
  }
  return null;
}

export default function LogosMarquee({
  title = "חברות ועסקים מובילים שבחרו ב־Site Guru",
  subtitle = "הצטרפו לרשת הלקוחות המרוצים שלנו",
  speedSeconds = 66,      // איטי יותר (חצי מ-33)
  speedMobile = 52,       // איטי יותר (חצי מ-26)
  logoHeight = 100,
  logoHeightMobile = 72,
  gapPx = 56,
}) {
  const bandRef = useRef(null);
  const rowRef = useRef(null);
  const [play, setPlay] = useState(false);
  const [logos, setLogos] = useState([]);
  const [dupCount, setDupCount] = useState(4); // מתחילים עם 4 כדי למנוע “חורים” אפילו לפני מדידה

  /* 1) טוען נתונים + משלב עם 54 fallbacks (ללא preload) */
  useEffect(() => {
    let alive = true;
    (async () => {
      const api = await tryLoadFromAPIs();
      const apiUrls = (api || []).map((o) => o.url);
      const merged = [
        ...(api || []),
        ...FALLBACK_URLS.filter((u) => !apiUrls.includes(u)).map((u, i) => ({
          url: u,
          alt: `לוגו ${apiUrls.length + i + 1}`,
        })),
      ].slice(0, 54);
      if (!alive) return;
      setLogos(merged);
    })();
    return () => { alive = false };
  }, []);

  /* 2) מנגן רק כשהאזור על המסך */
  useEffect(() => {
    const node = bandRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([ent]) => setPlay(ent.isIntersecting), { threshold: 0.15 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  /* 3) מודד רוחב ומכפיל שורות כדי שלא יהיו “חורים” בלולאה */
  useEffect(() => {
    const measure = () => {
      const band = bandRef.current;
      const row = rowRef.current;
      if (!band || !row) return;
      const viewW = band.getBoundingClientRect().width;
      const rowW = row.scrollWidth || 1;
      // רוצים שה-track יהיה לפחות פי 2.2 מרוחב המסך
      const needed = Math.max(2, Math.ceil((viewW * 2.2) / rowW));
      setDupCount(needed);
    };
    const id = setTimeout(measure, 50);
    window.addEventListener("resize", measure);
    return () => { clearTimeout(id); window.removeEventListener("resize", measure); };
  }, [logos]);

  /* 4) אם תמונה נשברת – מסתירים את התא (בלי להפיל את כל הקרוסלה) ואז מודדים שוב */
  const [broken, setBroken] = useState({});
  const onImgError = (src) => {
    setBroken((b) => ({ ...b, [src]: true }));
    // טריגר מדידה מחדש אחרי שה-layout השתנה (תא הוסר)
    setTimeout(() => {
      const event = new Event("resize");
      window.dispatchEvent(event);
    }, 0);
  };

  const clones = useMemo(() => new Array(dupCount).fill(0), [dupCount]);

  return (
    <section aria-label="Client logos carousel" className="sg-logos">
      <style>{`
        /* כותרות */
        .sg-hdr{ width:min(1100px,92vw); margin-inline:auto; text-align:center; }
        .sg-title{ font-weight:800; font-size:clamp(1.4rem,3.2vw,2.2rem); margin:0 0 .35rem; color:#0b1020; }
        .sg-sub{ color:#6b7280; margin:0 0 1rem; font-size:1.05rem; }

        /* פס סגול מלא-רוחב */
        .sg-band{ margin-inline:calc(50% - 50vw); width:100vw; background:#5a33ff; }
        .sg-rail{ overflow:hidden; padding:22px 0; }

        /* מסילה נעה */
        .sg-track{ display:flex; gap:${gapPx}px; align-items:center; width:max-content; will-change:transform; }
        .sg-band[data-play="true"] .sg-track{ animation:sgMove var(--spd, ${speedSeconds}s) linear infinite; }
        .sg-band:hover .sg-track{ animation-play-state:paused; }

        .sg-row{ display:flex; gap:${gapPx}px; align-items:center; white-space:nowrap; }

        /* תא לוגו – בלי רקע לבן, בלי צל (כדי שלא תראה “קופסאות לבנות”) */
        .sg-cell{
          flex:0 0 auto;
          width:240px;
          height:${logoHeight + 28}px;
          display:flex; align-items:center; justify-content:center;
          background:transparent;   /* <<< אין רקע לבן */
          border-radius:18px;
          transition:transform .2s ease;
        }
        .sg-cell:hover{ transform:scale(1.05); }
        .sg-img{ height:${logoHeight}px; width:auto; object-fit:contain; display:block; }

        @keyframes sgMove{ from{transform:translateX(0)} to{transform:translateX(-50%)} }

        @media (max-width: 960px){
          .sg-rail{ padding:16px 0; }
          .sg-cell{ width:210px; height:${logoHeightMobile + 24}px; }
          .sg-img{ height:${logoHeightMobile}px; }
          .sg-band[data-play="true"] .sg-track{ animation-duration:${speedMobile}s; }
        }
      `}</style>

      <div className="sg-hdr">
        <h2 className="sg-title">{title}</h2>
        <p className="sg-sub">{subtitle}</p>
      </div>

      <div
        className="sg-band"
        data-play={play ? "true" : "false"}
        ref={bandRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="קרוסלת לוגואים"
      >
        <div className="sg-rail">
          {logos.length ? (
            <div className="sg-track" style={{ ["--spd"]: `${speedSeconds}s` }}>
              {clones.map((_, idx) => (
                <div
                  className="sg-row"
                  ref={idx === 0 ? rowRef : null}
                  key={`row-${idx}`}
                  aria-hidden={idx > 0 ? "true" : "false"}
                >
                  {logos.map((it, i) =>
                    broken[it.url] ? null : (
                      <div className="sg-cell" key={`c-${idx}-${i}`}>
                        <img
                          className="sg-img"
                          src={it.url}
                          alt={it.alt || `לוגו ${i + 1}`}
                          loading={i < 10 ? "eager" : "lazy"}
                          onError={() => onImgError(it.url)}
                        />
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ color:"#fff", textAlign:"center", padding:"30px" }}>Loading logos…</div>
          )}
        </div>
      </div>
    </section>
  );
}