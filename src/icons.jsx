// Line icons and the two organic photo outlines from the design.
const SUBJECT={Science:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',History:'<path d="M3 9l9-6 9 6zM5 11v8M10 11v8M14 11v8M19 11v8M3 21h18"/>',Culture:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',Technology:'<path d="M5 19l3-7c2-5 7-8 11-8 0 4-3 9-8 11zM8 12l4 4M5 19l4-1"/>'};
const NAV={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',journeys:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',play:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',contest:'<path d="M8 4h8v6a4 4 0 01-8 0zM8 6H4c0 3 1 4 4 4M16 6h4c0 3-1 4-4 4M12 14v5M8 20h8"/>',login:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>'};
NAV.workshops=SUBJECT.Science;NAV.safety='<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>';NAV.contact='<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>';delete NAV.login;
NAV.search='<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>';

export const SUBJECT_NAMES=Object.keys(SUBJECT);
export const Icon=({name,...p})=><svg viewBox="0 0 24 24" aria-hidden="true" {...p} dangerouslySetInnerHTML={{__html:NAV[name]||SUBJECT[name]}}/>;
export const Shapes=()=>(
  <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs>
    <clipPath id="heroClip" clipPathUnits="objectBoundingBox"><path d="M0.065 0.074C0.110 0.020 0.224 0.087 0.364 0.067C0.491 0.051 0.530 0.000 0.618 0.014C0.745 0.027 0.695 0.133 0.771 0.200C0.822 0.247 0.885 0.360 0.913 0.467C0.955 0.560 0.898 0.600 0.885 0.654C0.866 0.720 0.873 0.813 0.988 0.886C1.000 0.933 0.898 0.933 0.809 0.944C0.720 0.954 0.695 1.000 0.606 0.983C0.491 0.962 0.389 0.989 0.275 0.968C0.160 0.949 0.046 0.980 0.023 0.893C0.005 0.813 0.031 0.720 0.015 0.600C0.000 0.467 0.046 0.387 0.028 0.267C0.015 0.161 0.033 0.114 0.065 0.074Z"/></clipPath>
    <clipPath id="cloudClip" clipPathUnits="objectBoundingBox"><path d="M0.554 0.048C0.800 0.000 0.969 0.191 0.953 0.428C1.000 0.643 0.923 0.833 0.707 0.905C0.431 1.000 0.154 0.917 0.108 0.774C0.000 0.643 0.016 0.476 0.170 0.416C0.369 0.357 0.338 0.095 0.554 0.048Z"/></clipPath>
  </defs></svg>);
