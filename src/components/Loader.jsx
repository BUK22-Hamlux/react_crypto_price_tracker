export default function Loader({ text = "Loading..." }) {
  return (
    <div className="loader-wrap">
      <div className="loader-ring">
        <div />
        <div />
        <div />
        <div />
      </div>
      <p className="loader-text">{text}</p>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="coin-row skeleton">
      {Array(9)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="skel-block" />
        ))}
    </div>
  );
}
