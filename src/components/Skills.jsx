import { skills } from "../assets/details";

export default function Skills() {
  return <section className="wrap chapter" id="skills">
    <h2>Technical <em>skills</em></h2>
    <div className="grid grid-flow-dense skill-grid">
      {[skills[1], skills[0], skills[2], skills[3]].map(({category,items}) =>
        <article key={category}>
          <h3>{category}</h3>
          <ul>{items.map(({name,icon}) => <li key={name}>{icon}{name}</li>)}</ul>
        </article>)}
    </div>
  </section>;
}
