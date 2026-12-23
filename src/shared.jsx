import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

export const photo = (name, small) => `/photos/${name}${small ? '-720' : ''}.webp`;
export const Photo = ({ name, small, alt = '', ...p }) => <img src={photo(name, small)} alt={alt} {...p} />;

// Desktop logo, top right of every page. Phones and tablets show the logo in the header instead.
export const Brand = () => <Link className="brand" to="/" aria-label="Young Edsplorer home"><img src="/logo.png" alt="" width="535" height="165" /></Link>;

// Phones get the mobile design (bottom bar), wider screens the desktop design.
const phone = window.matchMedia('(max-width: 760px)');
document.body.className = phone.matches ? 'app' : 'web';
export function useMobile() {
  const [mobile, setMobile] = useState(phone.matches);
  useEffect(() => { const f = () => setMobile(phone.matches); phone.addEventListener('change', f); return () => phone.removeEventListener('change', f); }, []);
  useLayoutEffect(() => { document.body.className = mobile ? 'app' : 'web'; }, [mobile]);
  return mobile;
}

// Sections further down the page rise into place as they are scrolled to.
export function useReveal(page) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waiting = [...document.querySelectorAll('main .sec:not(.duo), main .sec.duo > *')].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const show = (el) => el.classList.replace('wait', 'rise');
    const io = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    waiting.forEach((el) => { el.classList.add('wait'); io.observe(el); });
    return () => { io.disconnect(); waiting.forEach((el) => el.classList.remove('wait', 'rise')); };
  }, [page]);
}

export function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} | Young Edsplorer` : 'Young Edsplorer | Learning through travel'; }, [title]);
}

// Site-wide helpers: passport stamps (kept in the visitor's own browser) and the journey pop-up.
export const Site = createContext();
export const useSite = () => useContext(Site);
export function useStamps() {
  const [stamps, setStamps] = useState(() => { try { const v = JSON.parse(localStorage.getItem('yed-stamps')); return Array.isArray(v) ? v : []; } catch { return []; } });
  const [toast, setToast] = useState('');
  const held = useRef(stamps);
  const stamp = useRef((name) => {
    if (held.current.includes(name)) return;
    held.current = [...held.current, name];
    setStamps(held.current);
    setToast('Passport stamp earned: ' + name);
    try { localStorage.setItem('yed-stamps', JSON.stringify(held.current)); } catch { /* private browsing */ }
  }).current;
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); }, [toast]);
  return { stamps, stamp, toast };
}

// ---- Forms ----
export async function send(url, values) {
  let res;
  try { res = await fetch('/api' + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) }); }
  catch { throw Object.assign(new Error('We couldn’t reach the server. Check your connection and try again.'), { fields: {} }); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong. Please try again.'), { fields: data.errors || {} });
  return data;
}
export function useForm(url, onDone) {
  const [s, set] = useState({ busy: false, error: '', fields: {}, ref: '' });
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    set({ busy: true, error: '', fields: {}, ref: '' });
    try { const { ref } = await send(url, Object.fromEntries(new FormData(form))); set({ busy: false, error: '', fields: {}, ref }); onDone?.(); }
    catch (err) { set({ busy: false, error: err.message, fields: err.fields, ref: '' }); form.elements[Object.keys(err.fields)[0]]?.focus(); }
  };
  return { ...s, form: { onSubmit, noValidate: true } };
}
export function Field({ label, name, error, as: Tag = 'input', first, children, ...p }) {
  return (
    <label className="field" style={first && { marginTop: 0 }}>{label}
      <Tag name={name} aria-invalid={Boolean(error)} aria-describedby={error ? name + '-error' : undefined} {...p}>{children}</Tag>
      {error && <span className="error" id={name + '-error'}>{error}</span>}
    </label>
  );
}
// Hidden from people; automated spam fills it in and is ignored by the server.
export const Trap = () => <div className="trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" /></div>;
