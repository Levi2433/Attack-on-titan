import { useState, useEffect, lazy, Suspense } from "react";
import "./style.css";

import Navbar from "./components/Navbar";


const Author      = lazy(() => import("../src/pages/Author"));
const Yegerist     = lazy(() => import("../src/pages/Yegerist"));
const Home         = lazy(() => import("./pages/Home"));
const Annie        = lazy(() => import("./pages/Annie"));
const Armin        = lazy(() => import("./pages/Armin"));
const Berthold     = lazy(() => import("./pages/Berthold"));
const Connie       = lazy(() => import("./pages/Connie"));
const Eren         = lazy(() => import("../src/pages/Eren"));
const Erwin        = lazy(() => import("./pages/Erwin"));
const Hange        = lazy(() => import("./pages/Hange"));
const Hummer       = lazy(() => import("./pages/Hummer"));
const Imer         = lazy(() => import("./pages/Imer"));
const Imir         = lazy(() => import("./pages/Imir"));
const Jean         = lazy(() => import("./pages/Jean"));
const Levi         = lazy(() => import("./pages/Levi"));
const Mikasa       = lazy(() => import("./pages/Mikasa"));
const Military     = lazy(() => import("./pages/Military"));
const Pik          = lazy(() => import("./pages/Pik"));
const Porko        = lazy(() => import("./pages/Porko"));
const Rainer       = lazy(() => import("./pages/Rainer"));
const Sasha        = lazy(() => import("./pages/Sasha"));
const Series       = lazy(() => import("./pages/Series"));
const Walls        = lazy(() => import("./pages/Walls"));
const Zik          = lazy(() => import("./pages/Zik"));
const Manga        = lazy(() => import("../src/pages/Manga"));
const Studio       = lazy(() => import("../src/pages/Studio"));
const Flock        = lazy(() => import("../src/pages/Flock"));
const Paradis      = lazy(() => import("../src/pages/Paradis"));
const Marli        = lazy(() => import("../src/pages/Marli"));
const Weapon       = lazy(() => import("../src/pages/Weapon"));
const Titan        = lazy(() => import("../src/pages/Titan"));
const Historia     = lazy(() => import("./pages/Historia"));
const Grisha       = lazy(() => import("./pages/Grisha"));
const Akerman      = lazy(() => import("./pages/Akerman"));
const Kenny        = lazy(() => import("./pages/Kenny"));
const Falko        = lazy(() => import("./pages/Falko"));
const Gabi         = lazy(() => import("../src/pages/Gabi"));
const MangavsAnime = lazy(() => import("../src/pages/MangavsAnime"));
const Games        = lazy(() => import("../src/pages/Game"));
const Ranobe       = lazy(() => import("../src/pages/Ranobe"));
const Movie        = lazy(() => import("../src/pages/Movie"));
const Chibi        = lazy(() => import("../src/pages/Chibi"));
const Ova          = lazy(() => import("../src/pages/Ova"));
const First        = lazy(() => import("../src/pages/First"));
const Karla        = lazy(() => import("../src/pages/Karla"));
const Piksis       = lazy(() => import("../src/pages/Piksis"));
const Fritz        = lazy(() => import("../src/pages/Fritz"));
const Second       = lazy(() => import("../src/pages/Second"));
const Kit          = lazy(() => import("../src/pages/Kit"));
const Third        = lazy(() => import("../src/pages/Third"));
const Final        = lazy(() => import("../src/pages/Final"));
const Magat        = lazy(() => import("../src/pages/Magat"));
const Eldian       = lazy(() => import("../src/pages/Eldian"));
const Elena        = lazy(() => import("../src/pages/Yelena"));
const Willy        = lazy(() => import("../src/pages/Willy"));
const Soundtrack        = lazy(() => import("../src/pages/Soundtrack"));
const Music        = lazy(() => import("../src/pages/Music"));
const Fakt        = lazy(() => import("../src/pages/Fakt"));



// Season pages (lazy-loaded)
const Season1 = lazy(() => import("./pages/seasons/Season1"));
const Season2 = lazy(() => import("./pages/seasons/Season2"));
const Season3 = lazy(() => import("./pages/seasons/Season3"));
const Season4 = lazy(() => import("./pages/seasons/Season4"));

// Loading fallback — sayt dizayniga mos, minimal spinner
function PageLoader() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "42px",
          height: "42px",
          border: "3px solid var(--border)",
          borderTopColor: "var(--red)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Placeholder for not-yet-built chars
function PlaceholderPage({ name, navigate }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <div className="noise-overlay" />
      <section className="char-page-header" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <div className="container">
          <div className="char-intro">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> › Персонажи › {name}
            </p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.2rem)", color: "var(--text)", marginBottom: "20px" }}>
              {name}
            </h1>
            <p style={{ color: "var(--text-dim)", fontSize: "1.1rem" }}>
              Страница персонажа находится в разработке. Скоро здесь появится полная информация.
            </p>
            <div className="char-nav" style={{ marginTop: "32px" }}>
              <a onClick={() => navigate("home")}>← Все персонажи</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container">
          <p>⚔ Attack on Titan Wiki · Фан-проект · Shingeki no Kyojin © Hajime Isayama</p>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (p) => setPage(p);

  useEffect(() => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.45s ease";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.style.opacity = "1";
      });
    });
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case "paradis":     return <Paradis     navigate={navigate} />;
      case "author":     return <Author     navigate={navigate} />;
      case "home":     return <Home     navigate={navigate} />;
      case "annie":    return <Annie    navigate={navigate} />;
      case "armin":    return <Armin    navigate={navigate} />;
      case "berthold": return <Berthold navigate={navigate} />;
      case "connie":   return <Connie   navigate={navigate} />;
      case "eren":     return <Eren     navigate={navigate} />;
      case "erwin":    return <Erwin    navigate={navigate} />;
      case "hange":    return <Hange    navigate={navigate} />;
      case "hummer":   return <Hummer   navigate={navigate} />;
      case "imer":     return <Imer     navigate={navigate} />;
      case "marli":     return <Marli     navigate={navigate} />;
      case "imir":     return <Imir     navigate={navigate} />;
      case "jean":     return <Jean     navigate={navigate} />;
      case "levi":     return <Levi     navigate={navigate} />;
      case "mikasa":   return <Mikasa   navigate={navigate} />;
      case "military": return <Military navigate={navigate} />;
      case "pik":      return <Pik      navigate={navigate} />;
      case "porko":    return <Porko    navigate={navigate} />;
      case "rainer":   return <Rainer   navigate={navigate} />;
      case "sasha":    return <Sasha    navigate={navigate} />;
      case "series":   return <Series   navigate={navigate} />;
      case "walls":    return <Walls    navigate={navigate} />;
      case "zik":      return <Zik      navigate={navigate} />;
      case "season1":  return <Season1  navigate={navigate} />;
      case "season2":  return <Season2  navigate={navigate} />;
      case "season3":  return <Season3  navigate={navigate} />;
      case "season4":  return <Season4  navigate={navigate} />;
      case "manga":      return <Manga      navigate={navigate} />;
      case "studio":     return <Studio     navigate={navigate} />;
      case "flock":     return <Flock     navigate={navigate} />;
      case "weapon":     return <Weapon     navigate={navigate} />;
      case "titan":     return <Titan     navigate={navigate} />;
      case "historia":      return <Historia      navigate={navigate} />;
      case "grisha":      return <Grisha      navigate={navigate} />;
      case "akerman":      return <Akerman      navigate={navigate} />;
      case "kenny":      return <Kenny      navigate={navigate} />;
      case "falko":      return <Falko      navigate={navigate} />;
      case "gabi":      return <Gabi      navigate={navigate} />;
      case "yegerist":      return <Yegerist      navigate={navigate} />;
      case "mangavsanime":      return <MangavsAnime      navigate={navigate} />;
      case "games":      return <Games      navigate={navigate} />;
      case "ranobe":      return <Ranobe      navigate={navigate} />;
      case "movie":      return <Movie      navigate={navigate} />;
      case "chibi":      return <Chibi      navigate={navigate} />;
      case "ova":      return <Ova      navigate={navigate} />;
      case "first":      return <First      navigate={navigate} />;
      case "karla":      return <Karla      navigate={navigate} />;
      case "piksis":      return <Piksis      navigate={navigate} />;
      case "fritz":      return <Fritz      navigate={navigate} />; 
      case "second":      return <Second      navigate={navigate} />;  
      case "kit":      return <Kit      navigate={navigate} />;       
      case "third":      return <Third      navigate={navigate} />;  
      case "final":      return <Final  navigate={navigate}/>    ;
      case "magat":      return <Magat  navigate={navigate}/>    ;
      case "eldian":      return <Eldian  navigate={navigate}/>    ;
      case "yelena":      return <Elena  navigate={navigate}/>    ;  
      case "willy":      return <Willy  navigate={navigate}/>    ;  
      case "sountrack":      return <Soundtrack  navigate={navigate}/>    ; 
      case "music":      return <Music  navigate={navigate}/>    ;
      case "fakt":      return <Fakt  navigate={navigate}/>    ;  

      default:
        const names = {
          mikasa2: "Микаса Аккерман",
        };
        return <PlaceholderPage name={names[page] || page} navigate={navigate} />;
    }
  };

  return (
    <>
      <Navbar currentPage={page} navigate={navigate} />
      <Suspense fallback={<PageLoader />}>
        {renderPage()}
      </Suspense>
    </>
  );
}