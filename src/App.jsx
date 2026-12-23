import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router';
import { JOURNEYS } from './data.js';
import { Icon, Shapes } from './icons.jsx';
import { Brand, Photo, Site, useMobile, useReveal, useStamps, useTitle } from './shared.jsx';
import Home from './Home.jsx';
import Play from './Play.jsx';
import { Contact, Contest, Journeys, Safety, Workshops } from './Pages.jsx';

const NAV = [['/', 'home', 'Home'], ['/journeys', 'journeys', 'Journeys'], ['/workshops', 'workshops', 'Workshops'], ['/play', 'play', 'Play'], ['/contest', 'contest', 'Contest'], ['/safety', 'safety', 'Safety'], ['/contact', 'contact', 'Contact']];
const TABS = NAV.filter(([, id]) => !['workshops', 'safety'].includes(id));

function JourneyPopup({ journey: j, onClose }) {
  const ref = useRef(), nav = useNavigate();
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-labelledby="journey-name" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <button className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
      <Photo name={j.img} />
      <div className="in"><h2 id="journey-name">{j.n}</h2><p className="note" style={{ margin: '0 0 10px' }}>{j.len}</p><p>{j.line}</p>
        <h3 style={{ margin: '16px 0 6px' }}>What students learn</h3>{j.learn.map((x) => <p key={x}>• {x}</p>)}
        <p style={{ marginTop: 18 }}><button className="btn" onClick={() => { ref.current.close(); nav('/contact?about=' + encodeURIComponent(j.n)); }}>Enquire about this journey</button></p></div>
    </dialog>
  );
}

function NotFound() {
  useTitle('Page not found');
  return <div className="wrap sec"><h1>Page not found</h1><p className="sub">This address doesn’t lead anywhere.</p><Link className="btn" to="/">Go to the home page</Link></div>;
}

export default function App() {
  const mobile = useMobile(), { pathname } = useLocation();
  const { stamps, stamp, toast } = useStamps();
  const [open, setOpen] = useState(null);
  const openJourney = useCallback((id) => { setOpen(JOURNEYS.find((j) => j.id === id)); stamp('Open a journey'); }, [stamp]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useReveal(pathname);
  return (
    <Site value={{ mobile, stamps, stamp, openJourney }}>
      <a className="skip" href="#main">Skip to content</a>
      <div id="phone">
        <nav className="side-nav" aria-label="Sections">
          {NAV.map(([to, id, label]) => <NavLink key={id} to={to} end><Icon name={id} />{label}</NavLink>)}
        </nav>
        <header><div className="wrap">
          <Link className="logo" to="/" aria-label="Home"><img src="/logo.png" alt="Young Edsplorer" /></Link>
          <nav id="nav" aria-label="Main">{NAV.map(([to, id, label]) => <NavLink key={id} to={to} end>{label}</NavLink>)}</nav>
        </div></header>
        <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
          {pathname !== '/' && <div className="wrap brandbar"><Brand /></div>}
          <Routes>
            <Route index element={<Home />} />
            <Route path="journeys" element={<Journeys />} />
            <Route path="workshops" element={<Workshops />} />
            <Route path="play" element={<Play />} />
            <Route path="contest" element={<Contest />} />
            <Route path="safety" element={<Safety />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <nav className="tabs" aria-label="Mobile">{TABS.map(([to, id, label]) => <NavLink key={id} to={to} end><Icon name={id} />{label}</NavLink>)}</nav>
      </div>
      {open && <JourneyPopup journey={open} onClose={() => setOpen(null)} />}
      <div role="status">{toast && <div className="toast">{toast}</div>}</div>
      <Shapes />
    </Site>
  );
}
