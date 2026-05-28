import BackButton from "../components/BackButton";
import MusicPlayer from "../components/MusicPlayer";

const SPOTIFY_PLAYLIST_URL =
  "https://open.spotify.com/embed/playlist/6Lnr8nM4zI4BXG0ji4CKN6?utm_source=generator";

function MusicScreen({ onBack }) {
  return (
    <main className="screen music-screen">
      <section className="music-content">
        <BackButton onClick={onBack} />
        <div className="music-heading">
          <p className="eyebrow">Musica</p>
          <h1>La banda sonora de Michiland 🎵</h1>
        </div>
        <MusicPlayer spotifyUrl={SPOTIFY_PLAYLIST_URL} />
      </section>
    </main>
  );
}

export default MusicScreen;
