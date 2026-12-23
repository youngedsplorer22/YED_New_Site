import { useState } from 'react';
import { CHALLENGES, JOURNEYS, MATCH, QUIZ, STAMPS } from './data.js';
import { Photo, useSite, useTitle } from './shared.jsx';
import { JourneyCard } from './Pages.jsx';

function Guess() {
  const { stamp } = useSite();
  const [n, setN] = useState(0), [picked, setPicked] = useState(null), [score, setScore] = useState(0);
  const [img, question, options, right, why] = QUIZ[n % QUIZ.length], done = picked !== null;
  const pick = (i) => { if (done) return; setPicked(i); if (i === right) { setScore(score + 1); stamp('Guess a place'); } };
  return (
    <div className="card"><Photo name={img} alt="Mystery place" /><div className="in"><h3>Guess the place</h3><p>{question}</p>
      {options.map((o, i) => <button key={o} aria-disabled={done} className={'opt' + (done && i === right ? ' ok' : done && i === picked ? ' no' : '')} onClick={() => pick(i)}>{o}</button>)}
      <p className="note" aria-live="polite">{done && (picked === right ? 'Correct. ' : 'Not this one. ') + why + ' '}Score {score}</p>
      <button className="btn alt" style={{ marginTop: 10 }} onClick={() => { setN(n + 1); setPicked(null); }}>Next place</button></div></div>
  );
}

function Match() {
  const { stamp } = useSite(), [picks, setPicks] = useState([]);
  const step = MATCH[picks.length], fit = (j) => picks.filter((t) => j.tags.includes(t)).length;
  const pick = (t) => { const next = [...picks, t]; setPicks(next); if (next.length === MATCH.length) stamp('Find your match'); };
  return (
    <div className="tint b"><h3>Which journey fits you?</h3>
      {step ? <><p style={{ marginTop: 8 }}>{step[0]}</p>{step[1].map(([label, tag]) => <button className="opt" key={label} onClick={() => pick(tag)}>{label}</button>)}<p className="note">Question {picks.length + 1} of {MATCH.length}</p></>
        : <><p style={{ margin: '8px 0 12px' }}>Your match:</p><JourneyCard journey={[...JOURNEYS].sort((a, b) => fit(b) - fit(a))[0]} /><p style={{ marginTop: 12 }}><button className="btn alt" onClick={() => setPicks([])}>Try again</button></p></>}</div>
  );
}

export default function Play() {
  useTitle('Play and learn');
  const { stamps, stamp } = useSite(), [c, setC] = useState(-1);
  return (
    <div className="wrap sec"><h1>Play and learn</h1><p className="sub">Earn stamps in your explorer passport.</p><div className="grid games">
      <Guess /><Match />
      <div className="tint s"><h3>Explorer passport</h3><div className="stamps">{STAMPS.map((s) => <div key={s} className={'stamp' + (stamps.includes(s) ? ' on' : '')}>{s}</div>)}</div></div>
      <div className="tint p"><h3>Spin a travel challenge</h3><p style={{ fontFamily: 'Lora', fontSize: 21, margin: '12px 0', minHeight: 66 }} aria-live="polite">{c < 0 ? 'Press the button for a challenge you can do at home today.' : CHALLENGES[c % CHALLENGES.length]}</p><button className="btn" onClick={() => { setC(c + 1); stamp('Spin a challenge'); }}>Give me a challenge</button></div>
    </div></div>
  );
}
