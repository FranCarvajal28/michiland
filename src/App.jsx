import { useState } from "react";
import "./App.css";
import GlobalMusic from "./components/GlobalMusic";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import TravelScreen from "./screens/TravelScreen";
import DestinationScreen from "./screens/DestinationScreen";
import FoodScreen from "./screens/FoodScreen";
import SeriesScreen from "./screens/SeriesScreen";
import MusicScreen from "./screens/MusicScreen";
import { destinations } from "./data/destinations";
import { foodCategories } from "./data/food";
import { seriesCategories } from "./data/series";

const CORRECT_PIN = "24072020";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState("home");
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [selectedFoodId, setSelectedFoodId] = useState(null);
  const [selectedSeriesId, setSelectedSeriesId] = useState(null);

  const selectedDestination = destinations.find(
    (destination) => destination.id === selectedDestinationId,
  );
  const selectedFoodCategory = foodCategories.find(
    (category) => category.id === selectedFoodId,
  );
  const selectedSeries = seriesCategories.find(
    (seriesItem) => seriesItem.id === selectedSeriesId,
  );

  const activeStoryItem =
    screen === "destination"
      ? selectedDestination
      : screen === "food-story"
        ? selectedFoodCategory
        : screen === "series-story"
          ? selectedSeries
          : null;

  function handleLogin(pin) {
    if (pin === CORRECT_PIN) {
      setIsLoggedIn(true);
      setScreen("home");
      return;
    }

    alert("PIN incorrecto");
  }

  function openDestination(destinationId) {
    setSelectedDestinationId(destinationId);
    setScreen("destination");
  }

  function openFoodCategory(categoryId) {
    setSelectedFoodId(categoryId);
    setScreen("food-story");
  }

  function openSeries(seriesId) {
    setSelectedSeriesId(seriesId);
    setScreen("series-story");
  }

  function goHome() {
    setSelectedDestinationId(null);
    setSelectedFoodId(null);
    setSelectedSeriesId(null);
    setScreen("home");
  }

  function renderScreen() {
    if (screen === "travel") {
      return (
        <TravelScreen
          destinations={destinations}
          onBack={goHome}
          onOpenDestination={openDestination}
        />
      );
    }

    if (screen === "destination" && selectedDestination) {
      return (
        <DestinationScreen
          destination={selectedDestination}
          onBack={() => setScreen("travel")}
        />
      );
    }

    if (screen === "food") {
      return (
        <FoodScreen
          categories={foodCategories}
          onBack={goHome}
          onOpenCategory={openFoodCategory}
        />
      );
    }

    if (screen === "food-story" && selectedFoodCategory) {
      return (
        <DestinationScreen
          destination={selectedFoodCategory}
          onBack={() => setScreen("food")}
        />
      );
    }

    if (screen === "series") {
      return (
        <SeriesScreen
          series={seriesCategories}
          onBack={goHome}
          onOpenSeries={openSeries}
        />
      );
    }

    if (screen === "series-story" && selectedSeries) {
      return (
        <DestinationScreen
          destination={selectedSeries}
          eyebrow={null}
          onBack={() => setScreen("series")}
        />
      );
    }

    if (screen === "music") {
      return <MusicScreen onBack={goHome} />;
    }

    return (
      <HomeScreen
        onTravel={() => setScreen("travel")}
        onFood={() => setScreen("food")}
        onSeries={() => setScreen("series")}
        onMusic={() => setScreen("music")}
      />
    );
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <>
      <GlobalMusic shouldPause={screen === "music" || Boolean(activeStoryItem?.music)} />
      {renderScreen()}
    </>
  );
}

export default App;
