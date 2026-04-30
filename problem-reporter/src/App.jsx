import { useState, useEffect } from 'react'

function App() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [location, setLocation] = useState('')
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  // Fetch problems on component mount
  useEffect(() => {
    fetchProblems()
  }, [])

  const fetchProblems = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/problems')
      if (response.ok) {
        const data = await response.json()
        setProblems(data)
      }
    } catch (error) {
      console.error('Error fetching problems:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!title.trim() || !content.trim() || !location.trim()) {
      setMessage({ 
        type: 'error', 
        text: 'Please fill in all fields' 
      })
      return
    }

    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await fetch('http://localhost:3001/api/problems', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          location: location.trim(),
        }),
      })

      if (response.ok) {
        setMessage({ 
          type: 'success', 
          text: 'Problem reported successfully! Thank you for your feedback.' 
        })
        setTitle('')
        setContent('')
        setLocation('')
        fetchProblems()
      } else {
        setMessage({ 
          type: 'error', 
          text: 'Failed to submit problem. Please try again.' 
        })
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Network error. Please check if the server is running.' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <h1>🐛 Problem Reporter</h1>
      <p className="subtitle">Help us improve by reporting issues you encounter</p>

      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label htmlFor="title">Problem Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Brief summary of the problem"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Problem Description *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Describe the problem in detail. What happened? What did you expect?"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Where did you find it? *</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Settings page, Login screen, Mobile app v2.1"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Problem Report'}
        </button>
      </form>

      {message.text && (
        <div className={`${message.type}-message`}>
          {message.text}
        </div>
      )}

      <div className="problems-list">
        <h2>Recent Problems Reported</h2>
        {problems.length === 0 ? (
          <p className="no-problems">No problems reported yet. Be the first!</p>
        ) : (
          problems.map((problem) => (
            <div key={problem.id} className="problem-card">
              <h3>{problem.title}</h3>
              <p>{problem.content}</p>
              <div className="location">
                <strong>📍 Location:</strong> {problem.location}
              </div>
              <div className="date">
                📅 {new Date(problem.created_at).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
