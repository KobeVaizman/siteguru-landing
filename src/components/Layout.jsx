import React, { useEffect } from "react";

export default function Layout({ children }) {
  useEffect(() => {
    // AOS Animation Library initialization and other scripts
    const aosCss = document.createElement("link");
    aosCss.rel = "stylesheet";
    aosCss.href = "https://unpkg.com/aos@2.3.4/dist/aos.css";

    const aosJs = document.createElement("script");
    aosJs.src = "https://unpkg.com/aos@2.3.4/dist/aos.js";
    aosJs.async = true;

    const initAOS = () => {
      if (window.AOS) {
        window.AOS.init({
          once: true,
          duration: 700,
          easing: "ease-out-cubic",
        });
      }
    };

    const onModalBackdropClick = (e) => {
      const modal = document.getElementById("modal");
      if (e.target === modal) closeModal();
    };

    const onScroll = () => {
      const hero = document.getElementById("hero");
      const floating = document.querySelector(".floating-cta");
      if (!hero || !floating) return;
      const heroH = hero.offsetHeight || 0;
      if (window.scrollY > heroH) floating.classList.add("visible");
      else floating.classList.remove("visible");
    };

    const onAnchorClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const sel = a.getAttribute("href");
      if (!sel || sel === "#") return;
      const target = document.querySelector(sel);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const openModal = (videoId) => {
      const modal = document.getElementById("modal");
      const iframe = document.getElementById("modal-iframe");
      if (!modal || !iframe) return;
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      const modal = document.getElementById("modal");
      const iframe = document.getElementById("modal-iframe");
      if (!modal || !iframe) return;
      iframe.src = "";
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    };

    const handlePortfolioClick = (href, video) => {
      if (href) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (video) {
        const id = video.includes("youtube.com")
          ? (video.split("v=")[1] || "").split("&")[0]
          : video;
        if (id) openModal(id);
      }
    };

    window.openModal = openModal;
    window.closeModal = closeModal;
    window.handlePortfolioClick = handlePortfolioClick;

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("scroll", onScroll);
    setTimeout(() => {
      document.getElementById("modal")?.addEventListener("click", onModalBackdropClick);
    }, 0);

    document.head.appendChild(aosCss);
    document.body.appendChild(aosJs);
    aosJs.addEventListener("load", initAOS);

    return () => {
      aosJs.removeEventListener("load", initAOS);
      try { document.head.removeChild(aosCss); } catch {}
      try { document.body.removeChild(aosJs); } catch {}
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", onScroll);
      document.getElementById("modal")?.removeEventListener("click", onModalBackdropClick);
      delete window.openModal;
      delete window.closeModal;
      delete window.handlePortfolioClick;
    };
  }, []);

  return (
    <div className="min-h-screen" dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&display=swap');
        :root{
          --sg-purple:#5a33ff;--sg-pink:#d85fff;--sg-blue:#3aa6ff;
          --sg-text:#111827;--sg-muted:#6b7280;--sg-bg:#ffffff;--sg-light:#F5F7FB;
          --sg-grad:linear-gradient(120deg,var(--sg-purple),var(--sg-pink) 45%,var(--sg-blue));
        }
        html,body{margin:0;background:var(--sg-bg);color:var(--sg-text);
          font-family:'Assistant',system-ui,-apple-system,'Segoe UI',Roboto,Arial,Helvetica,sans-serif;}
        a{color:var(--sg-purple);text-decoration:none}
        img{max-width:100%;height:auto;display:block}
        .gradient-text{background:var(--sg-grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .gradient-bg{background:var(--sg-grad)}
        .glass-effect{backdrop-filter:blur(12px);background:rgba(255,255,255,.9);border:1px solid rgba(255,255,255,.2)}
        .floating-cta{position:fixed;bottom:2rem;left:2rem;z-index:1000;
          transform:translateY(100px);opacity:0;transition:all .3s ease}
        .floating-cta.visible{transform:translateY(0);opacity:1}
        .modal{display:none;position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.8);backdrop-filter:blur(4px);padding:2rem}
        .modal.active{display:flex;align-items:center;justify-content:center}
        .modal-content{position:relative;width:90%;max-width:800px;aspect-ratio:16/9;background:#000;border-radius:18px;overflow:hidden}
        .modal iframe{width:100%;height:100%;border:none}
        .modal-close{position:absolute;top:-3rem;right:0;background:rgba(255,255,255,.9);border:0;width:2.5rem;height:2.5rem;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.2rem;color:var(--sg-text)}
        @media (max-width: 768px) {
          .floating-cta {
            left: 1rem;
            right: 1rem;
            bottom: 1rem;
            width: auto;
          }
        }
      `}</style>

      {children}

      <div id="modal" className="modal" aria-modal="true" role="dialog">
        <div className="modal-content">
          <button className="modal-close" aria-label="סגירת וידאו" onClick={() => window.closeModal()}>
            &times;
          </button>
          <iframe id="modal-iframe" src="" allow="autoplay; encrypted-media" title="וידאו"></iframe>
        </div>
      </div>
    </div>
  );
}