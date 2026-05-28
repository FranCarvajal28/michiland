function DestinationCard({ destination, onOpen }) {
  return (
    <article className="destination-card" onClick={onOpen}>
      <img src={destination.cover} alt={destination.title} />
      <div className="destination-card__content">
        <h3>{destination.title}</h3>
        <button type="button">Entrar</button>
      </div>
    </article>
  );
}

export default DestinationCard;
