import { db } from '../../lib/db.mjs'; import { person, text } from '../../lib/md.mjs';
export const getStaticPaths = () => db.characters.map((o) => ({ params: { id: o.id }, props: { o } })); export const GET = ({ props }) => text(person(props.o));
