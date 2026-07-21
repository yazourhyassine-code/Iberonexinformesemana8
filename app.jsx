// App principal — routing por hash, navegación uniforme entre semanas.
// Niveles: home (vue d'ensemble) → region (lista pays) → country (detalle)

// ── Week selector — collapsible vertical list (Apple-style popover) ─────
function WeekSelector({ weeks, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // Más reciente primero: encaja mejor con una lista vertical desplegable.
  const ordered = useMemo(() => [...weeks].sort((a, b) => (b.weekNumber || 0) - (a.weekNumber || 0)), [weeks]);
  const current = ordered.find(w => w.key === value) || ordered[0];

  useEffect(() => {
    if (!open) return;
    function onDocClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    }
    function onKey(e) { if (e.key === "Escape") setOpen(false); }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(key) {
    setOpen(false);
    if (key !== value) onChange(key);
  }

  return (
    <div className="week-nav" ref={rootRef}>
      <button
        className={"week-nav-trigger" + (open ? " is-open" : "")}
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}>
        <span className="wnt-label">{current.label}</span>
        <span className="wnt-range">{current.range}</span>
        <span className="wnt-chevron"><Icon name="chevron-right" size={13} /></span>
      </button>
      <div className={"week-nav-panel" + (open ? " is-open" : "")} role="listbox">
        {ordered.map(w => (
          <button
            key={w.key}
            role="option"
            aria-selected={w.key === value}
            className={"week-nav-item" + (w.key === value ? " is-active" : "")}
            onClick={() => pick(w.key)}>
            <span className="wni-dot" />
            <span className="wni-text">
              <span className="wni-label">{w.label}</span>
              <span className="wni-range">{w.range}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const weeks = window.VEILLE_WEEKS || [window.VEILLE_DATA];

  const [weekKey, setWeekKey] = useState(() => {
    try {
      const saved = localStorage.getItem("iberonex.weekKey.v3");
      if (saved && weeks.some(w => w.key === saved)) return saved;
    } catch {}
    return weeks[0].key; // weeks[0] = más reciente
  });

  // Sincroniza el global con la semana seleccionada
  const data = useMemo(() => {
    const w = weeks.find(x => x.key === weekKey) || weeks[0];
    window.VEILLE_DATA = w;
    return w;
  }, [weekKey, weeks]);

  useEffect(() => {
    try { localStorage.setItem("iberonex.weekKey.v3", weekKey); } catch {}
  }, [weekKey]);

  // Hash routing: #/  ·  #/africa  ·  #/africa/senegal
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    function onHashChange() {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function parseHash(hash) {
    const clean = (hash || "").replace(/^#\/?/, "");
    if (!clean) return { view: "home" };
    const parts = clean.split("/").map(decodeURIComponent);
    if (parts[0] === "africa" || parts[0] === "latam") {
      const continent = parts[0] === "africa" ? "AFRICA" : "LATAM";
      if (parts[1]) return { view: "country", continent, country: parts[1] };
      return { view: "region", continent };
    }
    return { view: "home" };
  }

  function navigate(routeStr) { window.location.hash = routeStr; }
  function goHome() { navigate("/"); }
  function goRegion(continent) { navigate("/" + (continent === "AFRICA" ? "africa" : "latam")); }
  function goCountry(continent, country) {
    const slug = continent === "AFRICA" ? "africa" : "latam";
    navigate("/" + slug + "/" + encodeURIComponent(country));
  }

  function changeWeek(newKey) {
    if (newKey === weekKey) return;
    setWeekKey(newKey);
    // Volver al inicio al cambiar de semana (los países pueden no coincidir)
    if (route.view !== "home") window.location.hash = "";
  }

  // ── Búsqueda global ─────────────────────────────────────────
  const [search, setSearch] = useState("");
  const searchResults = useMemo(() => {
    if (!search || !search.trim()) return null;
    const q = search.trim().toLowerCase();
    const all = [...getEntries(data, "AFRICA"), ...getEntries(data, "LATAM")];
    const matches = all.filter(e =>
      e.country.toLowerCase().includes(q) ||
      (e.info || "").toLowerCase().includes(q) ||
      (e.impact || "").toLowerCase().includes(q) ||
      (e.suggestion || "").toLowerCase().includes(q) ||
      (e.title || "").toLowerCase().includes(q)
    );
    const byCountry = new Map();
    matches.forEach(e => {
      if (!byCountry.has(e.country)) {
        const cont = getContinent(e.region) || "LATAM";
        byCountry.set(e.country, { country: e.country, region: e.region, continent: cont, count: 0, topPriority: "BAJA" });
      }
      const c = byCountry.get(e.country);
      c.count++;
      if (PRIORITY_RANK[e.priority] < PRIORITY_RANK[c.topPriority]) c.topPriority = e.priority;
    });
    return Array.from(byCountry.values()).sort((a, b) =>
      PRIORITY_RANK[a.topPriority] - PRIORITY_RANK[b.topPriority] || a.country.localeCompare(b.country, "es")
    );
  }, [search, data]);

  function renderMain() {
    if (search && search.trim() && searchResults) {
      return (
        <div className="page">
          <span className="back-nav" onClick={() => setSearch("")} role="button" tabIndex={0}>
            <span className="chev"><Icon name="chevron-left" size={20} /></span>
            Limpiar búsqueda
          </span>
          <div className="page-eyebrow">Resultados</div>
          <h1 className="page-title">"{search}"</h1>
          <p className="page-deck">
            {searchResults.length} país{searchResults.length === 1 ? "" : "es"} con coincidencias en esta semana.
          </p>
          {searchResults.length === 0 ? (
            <div className="empty">Sin coincidencias. Prueba con otro término.</div>
          ) : (
            <div className="country-grid">
              {searchResults.map(c => (
                <article key={c.country} className="country-card"
                  onClick={() => { setSearch(""); goCountry(c.continent, c.country); }}
                  role="button" tabIndex={0}>
                  <div className="cc-row1">
                    <span className="ctry-region">{c.region || "—"}</span>
                  </div>
                  <h3 className="ctry-name">{c.country}</h3>
                  <p className="ctry-lead">
                    {c.count} coincidencia{c.count === 1 ? "" : "s"} en esta semana.
                  </p>
                  <div className="cc-foot">
                    <span className="cc-count">Ir al detalle</span>
                    <span className="cc-chevron"><Icon name="chevron-right" size={16} /></span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (route.view === "country") {
      return (
        <CountryView
          country={route.country}
          continent={route.continent}
          onBack={goHome}
          onBackToRegion={() => goRegion(route.continent)}
        />
      );
    }
    if (route.view === "region") {
      return (
        <RegionView
          continent={route.continent}
          onBack={goHome}
          onSelectCountry={(c) => goCountry(route.continent, c)}
        />
      );
    }
    return <HomeView onSelectContinent={goRegion} />;
  }

  const dateFmt = useMemo(() => {
    try {
      return new Date(data.publishedAt).toLocaleDateString("es-ES", { day: "2-digit", month: "long", year: "numeric" });
    } catch { return data.publishedAt; }
  }, [data.publishedAt]);

  return (
    <>
      <header className="topbar">
        <div className="topbar-brand" onClick={goHome}>
          <div className="mark">I</div>
          <div>
            <div className="name">Iberonex</div>
          </div>
          <div className="sub">Informe semanal</div>
        </div>
        <div className="topbar-search">
          <span className="icon"><Icon name="search" size={14} /></span>
          <input
            type="text"
            placeholder="Buscar país, señal, palabra clave…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="topbar-right">
          <WeekSelector weeks={weeks} value={weekKey} onChange={changeWeek} />
        </div>
      </header>

      <main>{renderMain()}</main>

      <footer className="foot">
        <span>© 2026 Iberonex · Informe Semanal</span>
        <span>Confidencial · Uso interno · {dateFmt}</span>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
