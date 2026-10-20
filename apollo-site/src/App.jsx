import { useEffect, useState, useCallback } from "react";
import Home from "./components/Home.jsx";
import ApolloMission from "./components/ApolloMission.jsx";
import VoyagerMission from "./components/VoyagerMission.jsx";
import MissionDetail from "./components/MissionDetail.jsx";
import AtlasMap from "./components/AtlasMap.jsx";
import About from "./components/About.jsx";
import TopBar from "./components/TopBar.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

function parseHash() {
  const hash = window.location.hash || "#/";
  const segments = hash
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean);

  const first = (segments[0] || "").toLowerCase();

  if (!first || first === "") return { page: "home" };
  if (first === "apollo") return { page: "apollo" };
  if (first === "voyager") return { page: "voyager" };
  if (first === "atlas") return { page: "atlas" };
  if (first === "about") return { page: "about" };
  if (first === "mission" && segments[1]) {
    return { page: "mission", id: segments[1].toLowerCase() };
  }

  return { page: "home" };
}

function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

export default function App() {
  const route = useHashRoute();
  const [body, setBody] = useState("Moon");

  const handleBodyChange = useCallback((newBody) => {
    setBody(newBody);
  }, []);

  /* ── Root Home: Scale of Time Landing Page (#/) ── */
  if (route.page === "home") {
    return <Home />;
  }

  /* ── Apollo 11 Mission (#/apollo) ── */
  if (route.page === "apollo") {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <TopBar body={body} onBodyChange={handleBodyChange} />
        <main>
          <MissionDetail missionId="apollo11" initialMode="original" />
        </main>
        <Footer />
      </div>
    );
  }

  /* ── Voyager 1 Mission (#/voyager) ── */
  if (route.page === "voyager") {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <TopBar body={body} onBodyChange={handleBodyChange} />
        <main className="pt-11">
          <VoyagerMission />
        </main>
        <Footer />
      </div>
    );
  }

  /* ── Planetary Atlas (#/atlas) ── */
  if (route.page === "atlas") {
    return (
      <>
        <TopBar body={body} onBodyChange={handleBodyChange} />
        <AtlasMap body={body} onBodyChange={handleBodyChange} />
      </>
    );
  }

  /* ── Mission Detail (#/mission/:id) ── */
  if (route.page === "mission") {
    return (
      <>
        <TopBar body={body} onBodyChange={handleBodyChange} />
        <main>
          <MissionDetail missionId={route.id} />
        </main>
        <Footer />
      </>
    );
  }

  /* ── About (#/about) ── */
  if (route.page === "about") {
    return (
      <>
        <TopBar body={body} onBodyChange={handleBodyChange} />
        <main>
          <About />
        </main>
        <Footer />
      </>
    );
  }

  return <Home />;
}
