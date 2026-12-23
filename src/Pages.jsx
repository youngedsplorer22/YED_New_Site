import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CONTACT, JOURNEYS, SAFETY, SUBJECTS, WORKSHOPS } from './data.js';
import { Field, Photo, Trap, useForm, useSite, useTitle } from './shared.jsx';

export function JourneyCard({ journey: j }) {
  const { openJourney } = useSite();
  return <button className="card" onClick={() => openJourney(j.id)}><Photo name={j.img} small loading="lazy" /><div className="in"><h3>{j.n}</h3><p style={{ color: 'var(--mute)', margin: '4px 0 8px' }}>{j.line}</p>{j.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div></button>;
}

export function Journeys() {
  useTitle('Journeys');
  const [params, setParams] = useSearchParams();
  const [f, setF] = useState({ q: params.get('q') || '', subject: SUBJECTS.includes(params.get('subject')) ? params.get('subject') : 'All' });
  const set = (next) => { const all = { ...f, ...next }; setF(all); setParams(Object.fromEntries(Object.entries(all).filter(([, v]) => v && v !== 'All')), { replace: true }); };
  const list = JOURNEYS.filter((j) => (f.subject === 'All' || j.tags.includes(f.subject)) && [j.n, j.line, ...j.tags, ...j.learn].join(' ').toLowerCase().includes(f.q.trim().toLowerCase()));
  return (
    <div className="wrap sec"><h1>Journeys</h1>
      <label className="field">Search<input value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder="Try Japan or science" /></label>
      <div className="chips" style={{ marginTop: 14 }}>{SUBJECTS.map((t) => <button key={t} aria-pressed={t === f.subject} onClick={() => set({ subject: t })}>{t}</button>)}</div>
      <div className="grid" id="list" key={f.subject}>{list.map((j) => <JourneyCard key={j.id} journey={j} />)}{!list.length && <p role="status">No journey matches. Clear the search or pick another subject.</p>}</div></div>
  );
}

export function Workshops() {
  useTitle('Workshops');
  return (
    <div className="wrap sec"><h1>Workshops</h1><p className="sub">Open one to see how it runs.</p><div className="grid">{WORKSHOPS.map(([name, length, line, points, tint]) => (
      <div className={'tint ' + tint} key={name}><h3>{name}</h3><p className="note">{length}</p><p style={{ marginTop: 8 }}>{line}</p><details><summary>What happens</summary>{points.map((x) => <p key={x}>{x}</p>)}</details><p style={{ marginTop: 14 }}><Link className="btn alt" to={'/contact?about=' + encodeURIComponent(name)}>Ask about this</Link></p></div>))}</div></div>
  );
}

export function Safety() {
  useTitle('Safety');
  return <div className="wrap sec"><h1>Safety</h1><p className="sub">Physical and emotional safety, on every journey.</p>{SAFETY.map(([t, d]) => <details key={t}><summary>{t}</summary><p>{d}</p></details>)}</div>;
}

const Status = ({ f }) => f.error && <p className="error" role="alert" style={{ marginTop: 10 }}>{f.error}</p>;

export function Contest() {
  useTitle('Win a learning journey');
  const { stamp } = useSite(), [count, setCount] = useState(0);
  const f = useForm('/contest', () => stamp('Enter contest'));
  return (
    <div className="wrap sec"><h1>Win a learning journey</h1><p className="sub">Send us the question you most want to answer by travelling.</p><div className="formpage flip">
      <div className="aside"><div className="tint p"><h3>How it works</h3><p style={{ marginTop: 8 }}><b>1. Ask.</b> Write the question you want to answer by travelling.</p><p><b>2. Plan.</b> Tell us how you would find the answer.</p><p><b>3. Share.</b> A panel picks the most curious entry.</p><p className="note">Judged on curiosity and thought, not luck.</p></div><Photo name="vietnam" loading="lazy" /></div>
      {f.ref ? <div className="tint b sent" role="status"><svg className="tick" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" /><path d="M14 25l7 7 14-15" /></svg><h3>Entry received</h3><p style={{ marginTop: 8 }}>Your entry number is <b>{f.ref}</b>. Please keep it safe.</p></div> : (
        <form className="tint b" {...f.form}>
          <div className="fields"><Field label="First name" name="firstName" maxLength={40} error={f.fields.firstName} />
          <Field label="Class" name="grade" as="select" error={f.fields.grade}><option value="">Choose</option>{[6, 7, 8, 9, 10, 11, 12].map((c) => <option key={c}>Class {c}</option>)}</Field>
          <Field label="Parent or guardian’s email" name="guardianEmail" type="email" maxLength={120} error={f.fields.guardianEmail} />
          <Field label="Where would you go?" name="destination" as="select">{JOURNEYS.map((j) => <option key={j.id}>{j.n}</option>)}</Field>
          </div><Field label="Your question and plan" name="plan" as="textarea" rows={7} maxLength={600} onChange={(e) => setCount(e.target.value.length)} error={f.fields.plan} />
          <p className="note">{count} of 600 characters</p>
          <label style={{ display: 'block', margin: '10px 0' }}><input type="checkbox" name="consent" aria-invalid={Boolean(f.fields.consent)} /> My parent or guardian agrees to this entry{f.fields.consent && <span className="error" style={{ display: 'block' }}>{f.fields.consent}</span>}</label>
          <Trap /><button className="btn" disabled={f.busy}>{f.busy ? 'Sending…' : 'Submit entry'}</button><Status f={f} />
        </form>)}
    </div></div>
  );
}

export function Contact() {
  useTitle('Plan a journey');
  const about = useSearchParams()[0].get('about') || JOURNEYS[0].n, f = useForm('/enquiries');
  return (
    <div className="wrap sec"><h1>Plan a journey</h1><p className="sub">For schools and parents.</p><div className="formpage">
      {f.ref ? <div className="tint b sent" role="status"><svg className="tick" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" /><path d="M14 25l7 7 14-15" /></svg><h3>Enquiry sent</h3><p style={{ marginTop: 8 }}>Your reference is <b>{f.ref}</b>. We’ll reply to the email you gave.</p></div> : (
        <form className="tint b" {...f.form}>
          <div className="fields"><Field label="Your name" name="name" autoComplete="name" maxLength={80} error={f.fields.name} />
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={120} error={f.fields.email} />
          <Field label="School" name="school" autoComplete="organization" maxLength={120} />
          <Field label="I am interested in" name="interest" as="select" defaultValue={about}>{JOURNEYS.map((j) => <option key={j.id}>{j.n}</option>)}{WORKSHOPS.map(([w]) => <option key={w}>{w}</option>)}<option>A custom journey</option></Field>
          </div><Field label="Message" name="message" as="textarea" rows={7} maxLength={2000} error={f.fields.message} />
          <Trap /><p style={{ marginTop: 12 }}><button className="btn" disabled={f.busy}>{f.busy ? 'Sending…' : 'Send enquiry'}</button></p><Status f={f} />
        </form>)}
      <div className="aside"><div className="tint s"><h3>Young Edsplorer</h3><p style={{ marginTop: 8 }}>{CONTACT.address}</p><p style={{ marginTop: 10 }}><a href={'tel:' + CONTACT.phone.replaceAll(' ', '')} style={{ textDecoration: 'none' }}>{CONTACT.phone}</a></p><p><a href={'mailto:' + CONTACT.email} style={{ textDecoration: 'none' }}>{CONTACT.email}</a></p></div><Photo name="southkorea" loading="lazy" /></div>
    </div></div>
  );
}
