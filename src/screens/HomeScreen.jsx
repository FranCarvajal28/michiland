import { useState } from "react";

function HomeScreen({ onTravel, onFood, onSeries, onMusic }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const options = [
    { label: "✈️ Viajar", onClick: onTravel },
    { label: "🍔 Comer", onClick: onFood },
    { label: "🎬 Ver una peli o serie", onClick: onSeries },
    { label: "🎵 Escuchar música", onClick: onMusic },
  ];

  return (
    <main className="screen home-screen">
      <section className={`home-hero ${isMenuOpen ? "home-hero--open" : ""}`}>
        <div className="magic-sky" aria-hidden="true">
          <span className="sky-star sky-star--one" />
          <span className="sky-star sky-star--two" />
          <span className="sky-star sky-star--three" />
          <span className="sky-cloud sky-cloud--one" />
          <span className="sky-cloud sky-cloud--two" />
        </div>

        <div className="globe-stage">
          <h1>MICHILAND</h1>
          <button
            className="globe-button"
            type="button"
            aria-expanded={isMenuOpen}
            aria-label="Abrir opciones de Michiland"
            onClick={() => setIsMenuOpen(true)}
          >
            <span className="globe" aria-hidden="true">
              <span className="globe__shine" />
              <span className="globe__continent globe__continent--one" />
              <span className="globe__continent globe__continent--two" />
              <span className="globe__continent globe__continent--three" />
              <span className="globe__ring globe__ring--vertical" />
              <span className="globe__ring globe__ring--horizontal" />
            </span>
          </button>
          <p className="home-hint">Toca el mundo para entrar</p>
        </div>

        <div className="michi-scene" aria-hidden={!isMenuOpen}>
          <div className="speech-bubble">
            Hola Michi! ¿Qué te apetece hacer hoy?
          </div>

          <div className="cat-couple" aria-hidden="true">
            <span className="cat cat--left">
              <span className="cat__ear cat__ear--left" />
              <span className="cat__ear cat__ear--right" />
              <span className="cat__face">
                <span className="cat__bangs cat__bangs--boy" />
                <span className="cat__eye cat__eye--left" />
                <span className="cat__eye cat__eye--right" />
                <span className="cat__nose" />
                <span className="cat__mouth" />
                <span className="cat__whisker cat__whisker--left" />
                <span className="cat__whisker cat__whisker--right" />
                <span className="cat__blush cat__blush--left" />
                <span className="cat__blush cat__blush--right" />
              </span>
              <span className="cat__body" />
              <span className="cat__paw cat__paw--hug" />
              <span className="cat__tail" />
            </span>
            <span className="cat cat--right">
              <span className="cat__ear cat__ear--left" />
              <span className="cat__ear cat__ear--right" />
              <span className="cat__face">
                <span className="cat__hair cat__hair--girl" />
                <span className="cat__hair-lock cat__hair-lock--left" />
                <span className="cat__hair-lock cat__hair-lock--right" />
                <span className="cat__eye cat__eye--left" />
                <span className="cat__eye cat__eye--right" />
                <span className="cat__lashes cat__lashes--left" />
                <span className="cat__lashes cat__lashes--right" />
                <span className="cat__nose" />
                <span className="cat__mouth" />
                <span className="cat__whisker cat__whisker--left" />
                <span className="cat__whisker cat__whisker--right" />
                <span className="cat__blush cat__blush--left" />
                <span className="cat__blush cat__blush--right" />
              </span>
              <span className="cat__body" />
              <span className="cat__paw cat__paw--hug" />
              <span className="cat__tail" />
            </span>
            <span className="heart-pop">♥</span>
          </div>

          <div className="option-grid home-option-grid">
            {options.map((option, index) => (
              <button
                key={option.label}
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                style={{ "--option-delay": `${index * 90}ms` }}
                onClick={option.onClick}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomeScreen;
