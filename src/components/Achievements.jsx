import { achievements } from "../data/data";
function Achievements() { return <section className="mx-auto max-w-6xl px-6 py-16 md:px-10"><p className="font-semibold uppercase tracking-[0.2em] text-[#0F6B62]">Highlights</p><div className="mt-6 grid gap-5 md:grid-cols-2">{achievements.map(item => <article className="card p-6" key={item.title}><h2 className="text-xl font-bold">{item.title}</h2><p className="mt-2 leading-7 text-slate-600">{item.description}</p></article>)}</div></section> }
export default Achievements;
