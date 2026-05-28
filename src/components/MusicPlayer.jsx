function MusicPlayer({ spotifyUrl }) {
  if (!spotifyUrl) {
    return (
      <p className="empty-state">
        Añade aquí tu enlace de Spotify cuando quieras conectar la playlist.
      </p>
    );
  }

  return (
    <div className="spotify-embed">
      <iframe
        title="Playlist de Spotify de Michiland"
        src={spotifyUrl}
        width="100%"
        height="100%"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  );
}

export default MusicPlayer;
