import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addSong, removeSong, toggleFavorite, setFilter } from './store/playlist';

function App() {
  const { songs, filter } = useSelector((state) => state.playlist);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const handleAdd = () => {
    if (title.trim() && artist.trim()) {
      dispatch(addSong({ title, artist }));
      setTitle("");
      setArtist("");
    }
  };

  const filteredSongs = songs.filter((song) => {
    if (filter === "favorites") return song.favorite;
    return true;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>🎵 Playlist</h1>

      <input
        type="text"
        placeholder='Song Title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder='Song Artist'
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />
      <button onClick={handleAdd}>Add Song</button>

      <hr />

      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("favorites"))}>Favorites</button>

      <hr />

      <ul>
        {filteredSongs.map((song) => (
          <li key={song.id}>
            <span
              onClick={() => dispatch(toggleFavorite(song.id))}
              style={{ cursor: 'pointer', textDecoration: song.favorite ? 'underline' : 'none' }}
            >
              {song.title} - {song.artist}
            </span>
            <button onClick={() => dispatch(removeSong(song.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
