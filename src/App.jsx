import { useEffect, useMemo, useState } from 'react';
import './App.css';

const INITIAL_QUOTES = [
  {
    id: 1,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Work",
    mood: "Motivational",
    source: "Speech",
    year: "—"
  },
  {
    id: 2,
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "Life",
    mood: "Reflective",
    source: "Quote",
    year: "1980"
  },
  {
    id: 3,
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "Confidence",
    mood: "Encouraging",
    source: "Speech",
    year: "—"
  },
  {
    id: 4,
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    category: "Growth",
    mood: "Wise",
    source: "Proverb",
    year: "Traditional"
  },
  {
    id: 5,
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    category: "Persistence",
    mood: "Driven",
    source: "Quote",
    year: "—"
  }
];

const emptyForm = {
  text: '',
  author: '',
  category: '',
  mood: '',
  source: '',
  year: ''
};

const App = () => {
  const [quotes, setQuotes] = useState(INITIAL_QUOTES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const categories = useMemo(() => {
    return ['All', ...new Set(quotes.map((quote) => quote.category))];
  }, [quotes]);

  const filteredQuotes = useMemo(() => {
    if (selectedCategory === 'All') return quotes;
    return quotes.filter((quote) => quote.category === selectedCategory);
  }, [quotes, selectedCategory]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * INITIAL_QUOTES.length);
    setCurrentIndex(randomIndex);
  }, []);

  useEffect(() => {
    if (filteredQuotes.length > 0) {
      setCurrentIndex(0);
    }
  }, [selectedCategory, filteredQuotes.length]);

  const generateNewQuote = () => {
    if (isAnimating || filteredQuotes.length === 0) return;

    setIsAnimating(true);

    setTimeout(() => {
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * filteredQuotes.length);
      } while (filteredQuotes.length > 1 && newIndex === currentIndex);

      setCurrentIndex(newIndex);
      setIsAnimating(false);
    }, 250);
  };

  const toggleFavorite = () => {
    const currentQuote = filteredQuotes[currentIndex];
    if (!currentQuote) return;

    setFavorites((prev) =>
      prev.includes(currentQuote.id)
        ? prev.filter((id) => id !== currentQuote.id)
        : [...prev, currentQuote.id]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddQuote = (e) => {
    e.preventDefault();

    if (!formData.text.trim() || !formData.author.trim()) {
      alert('Please enter quote text and author name.');
      return;
    }

    const newQuote = {
      id: Date.now(),
      text: formData.text.trim(),
      author: formData.author.trim(),
      category: formData.category.trim() || 'General',
      mood: formData.mood.trim() || 'Neutral',
      source: formData.source.trim() || 'User Added',
      year: formData.year.trim() || '—'
    };

    const updatedQuotes = [...quotes, newQuote];
    setQuotes(updatedQuotes);

    if (selectedCategory !== 'All' && selectedCategory !== newQuote.category) {
      setSelectedCategory('All');
    }

    setFormData(emptyForm);
    setShowForm(false);

    const newFilteredQuotes =
      selectedCategory === 'All'
        ? updatedQuotes
        : [...filteredQuotes, newQuote];

    setCurrentIndex(newFilteredQuotes.length - 1);
  };

  const currentQuote = filteredQuotes[currentIndex];

  if (!currentQuote && quotes.length === 0) {
    return (
      <main className="app">
        <div className="quote-card">
          <h1>Quote Generator</h1>
          <p>No quotes available.</p>
        </div>
      </main>
    );
  }

  const isFavorite = currentQuote ? favorites.includes(currentQuote.id) : false;

  return (
    <main className="app">
      <section className="quote-wrapper">
        <header className="top-bar">
          <div>
            <p className="eyebrow">Daily Inspiration</p>
            <h1>Quote Generator</h1>
          </div>

          <div className="top-actions">
            <select
              aria-label="Filter quotes by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button
              className="add-toggle-btn"
              onClick={() => setShowForm((prev) => !prev)}
            >
              {showForm ? 'Close Form' : 'Add New Quote'}
            </button>
          </div>
        </header>

        {showForm && (
          <form className="quote-form" onSubmit={handleAddQuote}>
            <h2>Add a New Quote</h2>

            <label htmlFor="text">Quote Text</label>
            <textarea
              id="text"
              name="text"
              value={formData.text}
              onChange={handleChange}
              placeholder="Enter quote text"
              rows="4"
            />

            <label htmlFor="author">Author</label>
            <input
              id="author"
              name="author"
              type="text"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
            />

            <label htmlFor="category">Category</label>
            <input
              id="category"
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
              placeholder="Example: Success"
            />

            <label htmlFor="mood">Mood</label>
            <input
              id="mood"
              name="mood"
              type="text"
              value={formData.mood}
              onChange={handleChange}
              placeholder="Example: Motivational"
            />

            <label htmlFor="source">Source</label>
            <input
              id="source"
              name="source"
              type="text"
              value={formData.source}
              onChange={handleChange}
              placeholder="Example: Book / Speech"
            />

            <label htmlFor="year">Year</label>
            <input
              id="year"
              name="year"
              type="text"
              value={formData.year}
              onChange={handleChange}
              placeholder="Example: 2024"
            />

            <button type="submit" className="primary-btn">
              Save Quote
            </button>
          </form>
        )}

        {currentQuote && (
          <article className={`quote-card ${isAnimating ? 'fade' : ''}`}>
            <span className="badge">{currentQuote.category}</span>

            <blockquote className="quote-text">
              “{currentQuote.text}”
            </blockquote>

            <p className="author">— {currentQuote.author}</p>

            <div className="quote-meta">
              <span>Mood: {currentQuote.mood}</span>
              <span>Source: {currentQuote.source}</span>
              <span>Year: {currentQuote.year}</span>
            </div>
          </article>
        )}

        <div className="actions">
          <button onClick={generateNewQuote} className="primary-btn">
            {isAnimating ? 'Loading...' : 'New Quote'}
          </button>

          <button onClick={toggleFavorite} className="secondary-btn">
            {isFavorite ? '★ Favorited' : '☆ Add Favorite'}
          </button>
        </div>

        <footer className="footer-info">
          <p>
            Showing {filteredQuotes.length === 0 ? 0 : currentIndex + 1} of {filteredQuotes.length} quotes
          </p>
          <p>Total favorites: {favorites.length}</p>
        </footer>
      </section>
    </main>
  );
};

export default App;