import "./HeadText.scss";

function HeadText({ label }) {
  return (
    <section className="headtext">
      <div className="headtext__inner">
        <div className="headtext__card">
          {label && <span className="headtext__label">{label}</span>}
        </div>
      </div>
    </section>
  );
}

export default HeadText;
