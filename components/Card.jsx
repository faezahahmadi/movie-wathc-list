function Card({ title, right, children }) {
  return (
    <div>
      <section>
        <div className="cardHeader">
          <h2 className="sectionTitle">{title}</h2>
          {right ? <div>{right}</div> : null}
        </div>
        <div className="cardBody">{children}</div>
      </section>
    </div>
  );

}
export default Card;