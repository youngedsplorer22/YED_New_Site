import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { HERO, JOURNEYS, PINS, PLACES, QUOTES, STAMPS } from './data.js';
import { Icon, SUBJECT_NAMES } from './icons.jsx';
import { Brand, Photo, photo, useSite, useTitle } from './shared.jsx';

const FOCUS = ['68% 50%', '62% 50%', '42% 50%'];
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
const muted = { color: 'var(--mute)' }, small = { color: 'var(--mute)', fontSize: 14 };
const Arrow = () => <span className="go" aria-hidden="true">›</span>;

export default function Home() {
  const { mobile, stamps, openJourney } = useSite(), nav = useNavigate();
  const [hero, setHero] = useState(0), h = HERO[hero];
  useTitle('');
  // The main photo moves on by itself until the visitor picks one. It waits while they point at it or tab into it.
  const [auto, setAuto] = useState(!still.matches), [paused, setPaused] = useState(false), [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 1200); return () => clearTimeout(t); }, []);
  useEffect(() => { if (!auto || paused) return; const t = setTimeout(() => setHero((hero + 1) % HERO.length), 6500); return () => clearTimeout(t); }, [auto, paused, hero]);
  const search = (e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get('q').trim(); nav('/journeys' + (q ? '?q=' + encodeURIComponent(q) : '')); };
  return (
    <div className="wrap">
      <div className="top"><div className="hi"><h1>Hello, Explorer <span className="wave">👋</span></h1><p>Learn through every journey. See it, question it, make it yours.</p></div>
        <form className="search" role="search" onSubmit={search}><Icon name="search" width="20" height="20" fill="none" stroke="#5f6a7c" strokeWidth="2" strokeLinecap="round" /><input name="q" aria-label="Search lessons and places" placeholder="Search lessons and places..." /></form><Brand /></div>

      <div className="dash">
        <div className="frame" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}><div className="ring"><div className="blob">
          {HERO.map((x, i) => (i === hero || ready) && <Photo key={x[0]} name={x[3]} alt={i === hero ? `${x[0]}, ${x[1]}` : ''} className={i === hero ? 'on' : ''} style={{ objectPosition: FOCUS[i] }} fetchPriority={i ? 'low' : 'high'} />)}<div className="shade" />
          <div className="txt" key={hero}><p className="kicker" style={{ fontFamily: 'Figtree', margin: '0 0 6px' }}>FEATURED JOURNEY</p><h1>{h[0]}</h1><h2>{h[1]}</h2><p>{h[2]}</p><button className="btn" onClick={() => openJourney(h[4])}>Explore Now →</button></div>
          <div className="thumbs">{HERO.map((x, i) => <button key={x[0]} aria-pressed={i === hero} aria-label={`Show ${x[1]}`} onClick={() => { setHero(i); setAuto(false); }}><Photo name={x[3]} small /></button>)}</div>
        </div></div></div>
        <div className="side" style={{ alignContent: 'start' }}>
          <div className="script">Let's<br />Learn!</div>
          <div className="frame"><div className="cloud"><div style={{ backgroundImage: `url(${photo('kiyomizu')})` }}><div className="q"><p style={{ color: '#ffe29a', fontWeight: 600 }}>Today's question</p><h3>How does a temple stage stand without a single nail?</h3><details><summary>Clue</summary><p>Kiyomizu-dera's timbers lock together with carpentry joints.</p></details></div></div></div></div>
          <div className="tint" style={{ background: 'var(--card)' }}><div className="head" style={{ marginBottom: 10 }}><h3>Next Journey</h3><Link to="/journeys" style={{ color: '#2f6ea8', fontWeight: 600, textDecoration: 'none' }}>View All →</Link></div>
            <button className="next" onClick={() => openJourney('japan')}><Photo name="japan" small /><span><b>Japan Learning Tour</b><br /><span style={small}>Miraikan, bonsai and a school or university visit</span></span><Arrow /></button></div>
        </div>
      </div>

      <div className="sec"><div className="head"><div><h2>Places that Teach</h2><p>Each journey is chosen for what students can learn there.</p></div><Link className="btn alt" to="/journeys">View All →</Link></div>
        <div className={mobile ? 'row' : 'grid places'}>{PLACES.map(([id, where, subject, name]) => (
          <button className="card" key={id} onClick={() => openJourney(id)}><Photo name={JOURNEYS.find((j) => j.id === id).img} small loading="lazy" />
            <div className="in" style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}><div><h3 style={{ fontFamily: 'Figtree' }}>{name}</h3><p style={muted}>{where}</p><p className="foot"><span className="star" aria-hidden="true">★</span>{subject}</p></div><Arrow /></div></button>))}</div></div>

      <div className="sec duo">
        <div><div className="quote" style={{ backgroundImage: `url(${photo('europe')})` }}><h3>Learning Inspiration</h3><p>“Every place is a<br />lesson waiting.”</p><span style={muted}>— Young Edsplorer</span></div>
          <Link className="strip" to="/play"><Photo name="europe" small loading="lazy" /><span><b>Explore, Engage, Express</b><br /><span style={small}>Play and collect passport stamps ({stamps.filter((s) => STAMPS.includes(s)).length} of {STAMPS.length})</span></span><Arrow /></Link></div>
        <div><div className="tiles">{SUBJECT_NAMES.map((k) => <Link key={k} to={`/journeys?subject=${k}`}><Icon name={k} />{k === 'Technology' ? 'STEM' : k}</Link>)}</div>
          <div className="map"><div className="world"><img src="/map.svg" alt="" />{PINS.map(([id, x, y], i) => { const name = JOURNEYS.find((j) => j.id === id).n; return <button key={id} className={'pin' + (x > 70 ? ' left' : '')} style={{ left: x + '%', top: y + '%', '--i': i }} aria-label={`Open ${name}`} onClick={() => openJourney(id)}><span>{name}</span></button>; })}</div><div className="t"><h3>Explore the Map</h3><p style={{ color: 'var(--mute)', margin: '4px 0 14px' }}>Find where students learn around the world.</p><Link className="btn alt" to="/journeys">View Map →</Link></div></div></div>
      </div>

      <div className="sec duo">
        <div className="tint p"><h3>Win a learning journey</h3><p style={{ margin: '8px 0 14px' }}>Send us the question you most want to answer by travelling.</p><Link className="btn" to="/contest">Enter the contest</Link></div>
        <div className="tint s"><h3>Programmes and safety</h3><p style={{ margin: '8px 0 14px' }}>Workshops, camps, college tours and how we keep students safe.</p><Link className="btn alt" to="/workshops">Workshops</Link> <Link className="btn alt" to="/safety">Safety</Link></div>
      </div>

      <div className="sec"><h2>From our travellers</h2><div className="grid trav" style={{ marginTop: 14 }}>{QUOTES.map(([q, who]) => <div className="tint" key={who} style={{ background: 'var(--card)' }}><p style={{ fontFamily: 'Lora', fontSize: 18 }}>“{q}”</p><p className="note">{who}</p></div>)}</div></div>
    </div>
  );
}
