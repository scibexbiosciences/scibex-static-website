const particles = [
  [24, 38], [31, 25], [39, 43], [46, 31], [53, 49], [60, 35], [68, 46],
  [75, 29], [81, 43], [36, 58], [47, 66], [61, 61], [72, 70], [83, 60],
  [29, 72], [55, 22], [67, 19], [19, 53], [88, 34], [44, 80], [64, 82],
  [77, 82], [91, 52], [14, 34], [33, 15], [50, 12], [80, 16], [94, 70],
];

const bonds = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [2, 9], [9, 10], [10, 11], [11, 12], [12, 13], [9, 14], [3, 15],
  [15, 16], [8, 17], [6, 18], [10, 19], [11, 20], [12, 21], [13, 22],
  [0, 23], [1, 24], [15, 25], [16, 26], [18, 27],
];

export default function ScientificHeroArt() {
  return (
    <figure className="hero-art" aria-label="Conceptual illustration of a molecular point field">
      <svg viewBox="0 0 100 100" role="img" aria-hidden="true">
        <g className="hero-bonds">
          {bonds.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={particles[from][0]}
              y1={particles[from][1]}
              x2={particles[to][0]}
              y2={particles[to][1]}
              pathLength={1}
            />
          ))}
        </g>
        <g className="hero-particles">
          {particles.map(([cx, cy], index) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={index % 5 === 0 ? 1.25 : 0.72}
              className={index % 5 === 0 ? "hero-particle hero-particle-core" : "hero-particle"}
            />
          ))}
        </g>
      </svg>
      <figcaption>Conceptual illustration</figcaption>
    </figure>
  );
}
