import { cast } from '../../lib/db.mjs'; import { person, text } from '../../lib/md.mjs';
export const getStaticPaths = () => cast.map((o) => ({ params: { id: o.id.slice(4) }, props: { o } })); export const GET = ({ props }) => text(person(props.o, true));
