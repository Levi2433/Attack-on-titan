import { useEffect } from "react";

export default function Navbar({ currentPage, navigate }) {
  useEffect(() => {
    const handleScroll = () => {
      const h = document.querySelector(".site-header");
      if (!h) return;
      h.style.boxShadow = window.scrollY > 50 ? "0 4px 30px rgba(0,0,0,0.7)" : "";
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);

    
  }, []);

  const links = [
    { label: "Главная", page: "home" },
    { label: "Персонажи", page: "home" },
    { label: "Начало", page: "first" },
    { label: "Второй", page: "second" },
    { label: "Третий", page: "third" },
    { label: "Финал", page: "final" },
    { label: "Стены", page: "walls" },
    { label: "Военные", page: "military" },
    { label: "Серии", page: "series" },
    { label:  "Опенинг", page: "sountrack" },
    { label:  "Музыка", page: "music" },
    { label: "Манга", page: "manga" },
    { label: "Студиа", page: "studio" },
    { label: "Автор", page: "author" },
    { label: "Парадиз", page: "paradis" },
    { label: "Марли", page: "marli" },
    { label: "Оружие", page: "weapon" },
    { label: "Титаны", page: "titan" },
    { label: "Акерманы", page: "akerman" },
    { label: "Манга и Аниме", page: "mangavsanime" },
    { label: "Йегеристы", page: "yegerist" },
    { label: "Игры", page: "games" },
    { label: "Ранобэ", page: "ranobe" },
    { label: "Фильм", page: "movie" },
    { label: "Чиби", page: "chibi" },
    { label: "Ова", page: "ova" },
    { label: "Факт", page: "fakt" },

    // { label: "Эльдийцы", page: "eldian" },

    
    
  ];

  return (
    <header className="site-header">
      <nav className="nav">
        <a className="nav-logo" onClick={() => navigate("home")} style={{ cursor: "pointer" }}>
          <span className="logo-wings">⚔</span>
          <span>AoT <span className="accent">Wiki</span></span>
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.label}>
              <a
                className={currentPage === l.page ? "active" : ""}
                onClick={() => navigate(l.page)}
                style={{ cursor: "pointer" }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}