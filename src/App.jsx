import { useEffect, useState } from 'react';

const JOKE_API = 'https://official-joke-api.appspot.com/random_joke';
const CAT_IMAGE_API = 'https://api.thecatapi.com/v1/images/search';

export default function App() {
  const [joke, setJoke] = useState({ setup: '', punchline: '' });
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLaughAndPurr = async () => {
    setLoading(true);
    setError('');

    try {
      const [jokeResponse, catResponse] = await Promise.all([
        fetch(JOKE_API),
        fetch(CAT_IMAGE_API),
      ]);

      if (!jokeResponse.ok || !catResponse.ok) {
        throw new Error('Unable to load fun stuff right now.');
      }

      const jokePayload = await jokeResponse.json();
      const catData = await catResponse.json();
      const catImageUrl = Array.isArray(catData) && catData[0]?.url;

      if (!jokePayload?.setup || !jokePayload?.punchline) {
        throw new Error('No joke found. Try again.');
      }

      setJoke({ setup: jokePayload.setup, punchline: jokePayload.punchline });
      if (!catImageUrl) {
        throw new Error('No cat photo available. Try again.');
      }
      setImageUrl(catImageUrl);
    } catch (err) {
      setError(err.message || 'Unexpected error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaughAndPurr();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.pill}>Fresh chuckle inbound</div>
        <h1 style={styles.title}>Laugh & Purr</h1>
        <p style={styles.subtitle}>A random joke paired with the most adorable cats I could find.</p>
        {loading && <p style={styles.status}>Brewing jokes & chasing cats...</p>}
        {error && !loading && <p style={styles.error}>{error}</p>}
        {!loading && !error && (
          <div>
            <p style={styles.setup}>{joke.setup}</p>
            <p style={styles.punchline}>{joke.punchline}</p>
            {imageUrl && (
              <div style={styles.imageWrap}>
                <img src={imageUrl} alt="Random cat" style={styles.image} />
              </div>
            )}
          </div>
        )}
        <button
          type="button"
          className="refresh-button"
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {}),
          }}
          onClick={fetchLaughAndPurr}
          disabled={loading}
        >
          {loading ? 'Fetching...' : 'Get Another Joke'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #f7fbff 0%, #dfe9f3 100%)',
    padding: '1.5rem',
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    background: '#ffffff',
    borderRadius: '26px',
    padding: '2.75rem 2.25rem 2.25rem',
    boxShadow: '0 35px 75px rgba(23, 47, 94, 0.18)',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.25rem 0.85rem',
    borderRadius: '999px',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#a32896',
    background: 'rgba(255, 130, 214, 0.2)',
    marginBottom: '0.85rem',
  },
  title: {
    margin: 0,
    marginBottom: '1rem',
    fontSize: '2rem',
    color: '#1f3556',
    letterSpacing: '0.02em',
  },
  subtitle: {
    margin: 0,
    marginBottom: '1.5rem',
    color: '#51627a',
    fontSize: '1rem',
  },
  status: {
    fontSize: '1rem',
    color: '#5c6f82',
    marginBottom: '1.5rem',
  },
  error: {
    color: '#b00020',
    fontWeight: 600,
    marginBottom: '1.5rem',
  },
  setup: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#1f3556',
    marginBottom: '0.5rem',
  },
  punchline: {
    fontSize: '1.05rem',
    color: '#324155',
    marginBottom: '1.5rem',
  },
  imageWrap: {
    width: '100%',
    maxWidth: '360px',
    margin: '0 auto 1.75rem',
    padding: '6px',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, #f86ad5, #91e5ff)',
  },
  image: {
    width: '100%',
    borderRadius: '16px',
    display: 'block',
    objectFit: 'cover',
  },
  button: {
    width: '100%',
    padding: '0.9rem 1rem',
    borderRadius: '14px',
    border: 'none',
    background: 'linear-gradient(120deg, #ff8dd8, #7cc8ff)',
    color: '#ffffff',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'transform 0.18s ease, box-shadow 0.18s ease',
    boxShadow: '0 15px 30px rgba(250, 124, 195, 0.35)',
  },
  buttonDisabled: {
    background: 'linear-gradient(120deg, #f5c3e9, #cde7ff)',
    boxShadow: 'none',
    cursor: 'not-allowed',
  },
};
