import BackButton from "../components/BackButton";
import DestinationCard from "../components/DestinationCard";

function FoodScreen({ categories, onBack, onOpenCategory }) {
  return (
    <main className="screen">
      <section className="content">
        <BackButton onClick={onBack} />
        <p className="eyebrow">Comer</p>
        <h1>Recuerdos con sabor</h1>
        {categories.length > 0 ? (
          <div className="destination-grid">
            {categories.map((category) => (
              <DestinationCard
                key={category.id}
                destination={category}
                onOpen={() => onOpenCategory(category.id)}
              />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Crea carpetas dentro de assets/food para ver tus categorias de
            comida aqui.
          </p>
        )}
      </section>
    </main>
  );
}

export default FoodScreen;
