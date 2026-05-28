import BackButton from "../components/BackButton";
import DestinationCard from "../components/DestinationCard";

function TravelScreen({ destinations, onBack, onOpenDestination }) {
  return (
    <main className="screen">
      <section className="content">
        <BackButton onClick={onBack} />
        <p className="eyebrow">Viajar</p>
        <h1>Elige destino</h1>
        <div className="destination-grid">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onOpen={() => onOpenDestination(destination.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default TravelScreen;
