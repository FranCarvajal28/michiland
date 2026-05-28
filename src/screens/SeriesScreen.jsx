import BackButton from "../components/BackButton";
import DestinationCard from "../components/DestinationCard";

function SeriesScreen({ series, onBack, onOpenSeries }) {
  return (
    <main className="screen">
      <section className="content">
        <BackButton onClick={onBack} />
        <p className="eyebrow">Películas y series</p>
        <h1>Elige una historia</h1>
        <div className="destination-grid">
          {series.map((item) => (
            <DestinationCard
              key={item.id}
              destination={item}
              onOpen={() => onOpenSeries(item.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default SeriesScreen;
