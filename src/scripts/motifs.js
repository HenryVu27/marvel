// Flat silhouettes for places, drawn in a circle of radius 1. Kept simple so they read at 40 px.
const P = (d) => new Path2D(d);
export const MOTIF = {
  city: P('M-1 .9V.3H-.8V0H-.55V.4H-.45V-.35H-.3V-.5H-.2V-.35H-.05V.25H.05V-.1H.3V.35H.4V-.25L.52-.4L.64-.25V.2H.8V.45H1V1H-1Z'),
  jungle: P('M-1 1V.3Q-.8-.1-.6.25Q-.5-.3-.2.1Q-.05-.35.2.1Q.4-.3.55.2Q.8-.15 1 .3V1Z'), desert: P('M-1 1V.5Q-.6.1-.1.45Q.3.05 1 .4V1Z'),
  ice: P('M-1 1V.5L-.7-.05L-.5.4L-.2-.35L.05.35L.3-.1L.55.4L.8.05L1 .45V1Z'), ocean: P('M-1 1V.2Q-.8 0-.6.2T-.2.2T.2.2T.6.2T1 .2V1Z'),
  ruins: P('M-1 1V.6H-.75V-.1H-.55V.6H-.35V.1L-.2.2V.6H.05V-.2H.25V.6H.45V.25L.6.15V.6H1V1Z'), throne: P('M-.35 1V-.5L-.2-.75L0-.55L.2-.75L.35-.5V.3H.6V1ZM-.6 1V.3H-.35V1ZM-1 1V.75H1V1Z'),
  fortress: P('M-1 1V.2H-.8V0H-.65V.2H-.5V-.35H-.35V-.2H-.2V-.5H-.05V-.35H.05V-.5H.2V-.2H.35V-.35H.5V.2H.65V0H.8V.2H1V1Z'), forest: P('M-1 1V.6L-.75-.05L-.5.55L-.25-.3L0 .5L.25-.2L.5.5L.75-.1L1 .6V1Z'),
  fire: P('M-1 1V.5Q-.8.3-.8-.05Q-.55.15-.5.4Q-.35 0-.4-.4Q0-.15.02.3Q.15.1.15-.15Q.5.1.5.45Q.65.3.7.05Q.95.3 1 .6V1Z'), crystal: P('M-1 1V.65L-.8.2L-.6.6L-.45-.2L-.25-.5L-.05-.15V.55L.15.05L.35-.15L.5.1V.6L.7.3L1 .7V1Z'),
  void: P('M0-.55A.55.55 0 1 0 .01-.55ZM0-.35A.35.35 0 1 1-.01-.35Z'), machine: P('M-1 1V.35H-.7V.1H-.5V.35H-.3V-.2H.1V.35H.25V-.05A.2.2 0 0 1 .65-.05V.35H1V1Z'),
  farm: P('M-1 1V.55H-.3V.1L0-.15L.3.1V.55H.45V-.1Q.6-.3.75-.1V.55H1V1Z'), school: P('M-1 1V.35H-.35V.05L-.1-.15V-.45H.1V-.15L.35.05V.35H1V1Z'), tower: P('M-1 1V.7H-.2V-.4L0-.8L.2-.4V.7H1V1Z'),
  mountain: P('M-1 1V.55L-.55-.1L-.3.25L.1-.55L.5.15L.7-.05L1 .5V1Z'), gas: P('M-1-.1Q0 .15 1-.1V.15Q0 .4-1 .15ZM-1 .4Q0 .65 1 .4V.6Q0 .85-1 .6Z'), ring: P('M-1.25.1Q0 .75 1.25-.1Q0 1.05-1.25.1Z'),
  swamp: P('M-1 1V.55H-.7V.05Q-.8-.2-.6-.3Q-.45-.2-.55.05V.55H-.1V.2H0V.55H.35V-.1Q.2-.4.45-.45Q.7-.35.5-.1V.55H1V1Z'), library: P('M-.8 1V-.1H-.65V-.3H-.45V-.1H-.4V-.4H-.15V0H-.1V-.25H.1V0H.15V-.45H.35V-.1H.5V-.3H.7V1Z'),
  prison: P('M-1 1V-.1H-.8V1H-.6V-.1H-.4V1H-.2V-.1H0V1H.2V-.1H.4V1H.6V-.1H.8V1H1V-.25H-1V1Z'), island: P('M-.8.55Q0 .1.8.55ZM-1 1V.65H1V1ZM-.05.35Q0-.1-.15-.35Q-.45-.35-.5-.1Q-.4-.5-.1-.45Q.2-.6.4-.25Q.15-.4.02-.32Q.12-.05.08.35Z'),
  bridge: P('M-1 .35H1V.55H-1ZM-1 .35Q-.7-.35-.45.35ZM-.45.35Q0-.7.45.35ZM.45.35Q.7-.35 1 .35ZM-.5 1V.4H-.4V1ZM.4 1V.4H.5V1Z'), mushroom: P('M-1 1V.75H-.55V.25H-.85Q-.45-.35-.05.25H-.4V.75H.2V0H-.1Q.4-.7.9 0H.45V.75H1V1Z'),
};
// Hand-cut paper outline for places on the ground, eight versions.
let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
export const CUT = Array.from({ length: 8 }, () => { const n = 11 + Math.floor(r() * 3), a0 = r(); let d = ''; for (let i = 0; i < n; i++) { const a = ((i + a0 + (r() - 0.5) * 0.45) / n) * Math.PI * 2, q = 1 + r() * 0.07; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(3) + ' ' + (Math.sin(a) * q).toFixed(3); } return P(d + 'Z'); });
export const DISC = P('M1 0A1 1 0 1 1-1 0A1 1 0 1 1 1 0Z');
// Energy dots that crowd the rim of a universe, after the way space was drawn in 1960s comics.
export const KRACKLE = Array.from({ length: 5 }, () => { let d = ''; const blobs = 4 + Math.floor(r() * 3); for (let b = 0; b < blobs; b++) { const a = r() * 6.283, span = 0.3 + r() * 0.5; for (let i = 0; i < 26; i++) { const t = (r() + r() - 1) * span, q = 1.0 + Math.abs(r() + r() - 1) * 0.16 * (1 - Math.abs(t) / span * 0.6), rad = 0.012 + 0.042 * r() * (1 - Math.abs(t) / span * 0.7); const x = Math.cos(a + t) * q, y = Math.sin(a + t) * q; d += `M${(x + rad).toFixed(3)} ${y.toFixed(3)}a${rad.toFixed(3)} ${rad.toFixed(3)} 0 1 0 0 .001Z`; } } return P(d); });
