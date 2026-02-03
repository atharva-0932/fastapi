import { useState } from 'react'
import { DollarSign, Film, Sparkles, Loader2 } from 'lucide-react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [budget, setBudget] = useState('')
  const [genre, setGenre] = useState('1')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handlePredict = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          budget: parseFloat(budget),
          genre: parseInt(genre),
        }),
      })

      if (!response.ok) {
        throw new Error('API request failed. Is the backend running?')
      }

      const data = await response.json()
      setResult(data.prediction)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Movie Predictor</h1>
      <p className="subtitle">AI-powered box office success prediction</p>

      <form onSubmit={handlePredict}>
        <div className="form-group">
          <label htmlFor="budget">
            <DollarSign size={16} inline="true" style={{ marginBottom: '-3px', marginRight: '4px' }} />
            Budget (Millions)
          </label>
          <input
            id="budget"
            type="number"
            placeholder="e.g. 150"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
            step="0.1"
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="genre">
            <Film size={16} inline="true" style={{ marginBottom: '-3px', marginRight: '4px' }} />
            Genre
          </label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="1">Action</option>
            <option value="0">Drama</option>
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? (
            <Loader2 className="loader" />
          ) : (
            <>
              <Sparkles size={18} />
              Predict Success
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="result-container" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <p className="result-value result-flop" style={{ fontSize: '1rem' }}>{error}</p>
        </div>
      )}

      {result && (
        <div className="result-container">
          <p className="result-label">Prediction Result</p>
          <p className={`result-value ${result.includes('HIT') ? 'result-hit' : 'result-flop'}`}>
            {result}
          </p>
        </div>
      )}
    </div>
  )
}

export default App
