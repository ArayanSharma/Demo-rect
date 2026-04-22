import { useEffect, useState } from "react";
import '../index.css'

const stats = [
  { num: "120+", label: "Projects shipped" },
  { num: "98%",  label: "Client satisfaction" },
  { num: "4x",   label: "Faster delivery" },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`hero${visible ? " hero--visible" : ""}`}>
      <div className="glow-orb orb1" />
      <div className="glow-orb orb2" />
      <div className="glow-orb orb3" />
      <div className="grid-lines" />

      <div className="badge">
        <span className="badge-pulse" />
        Software development studio
      </div>

      <h1 className="headline">
        <span className="line">Ship faster.</span>
        <span className="line">
          Build{" "}
          <span className="w-teal">smarter</span>.
        </span>
        <span className="line">
          Grow{" "}
          <span className="w-orange">without limits</span>.
        </span>
      </h1>

      <p className="subtext">
        Expert developers delivering clean code,
        on time, every time.
      </p>

      <div className="btns">
        <button className="btn-primary">
          Start a project
        </button>
        <button className="btn-ghost">
          See our work
        </button>
      </div>

      <div className="stats">
        {stats.map(({ num, label }) => (
          <div className="stat" key={label}>
            <span className="stat-num">{num}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}