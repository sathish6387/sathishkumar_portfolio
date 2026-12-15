export default function About() {
  const bio = "I’m a web developer based in Tiruppur, Tamil Nadu. I spent a year building PHP and MySQL applications at AV7. These days, I focus on React interfaces that work well on screens of every size. My recent projects include a food delivery app with restaurant filters and a music player with playlists.";
  return <section id="about" className="wrap chapter">
    <h2>About <em>me</em></h2>
    <p className="bio">{bio.split(" ").map((word, i) => <span key={i}>{word} </span>)}</p>
    <p className="degree">Bachelor of Computer Applications</p>
  </section>;
}
