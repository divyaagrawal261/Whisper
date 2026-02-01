import { useState, useEffect } from 'react'

const API_BASE_URL = import.meta.env.VITE_URL || 'http://localhost:8080'

function CommentsPage({ onNavigate }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/comments/`)
      if (!response.ok) throw new Error('Failed to fetch comments')
      const data = await response.json()
      setComments(Array.isArray(data.comments) ? data.comments : [])
      setError('')
    } catch (err) {
      setError('Could not load comments')
      console.error(err)
    }
  }

  const handlePostComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) {
      setError('Comment cannot be empty')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_BASE_URL}/comments/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment: newComment })
      })
      if (!response.ok) throw new Error('Failed to post comment')
      
      setNewComment('')
      setError('')
      await fetchComments()
    } catch (err) {
      setError('Could not post comment')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="comments-page-container">
      <div className="comments-page-header">
        <button className="back-btn" onClick={() => onNavigate('landing')}>
          ← Back
        </button>
        <h1>💬 Share Your Thoughts</h1>
        <p>Anonymous. Authentic. Heard.</p>
      </div>

      <div className="comments-page-content">
        {/* Post Comment Section */}
        <section className="post-section">
          <h2>What's on your mind?</h2>
          <form onSubmit={handlePostComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your inner thoughts... (your identity is completely protected)"
              className="comment-input"
              rows="5"
              disabled={loading}
            />
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? '🔄 Posting...' : '📤 Post Anonymously'}
            </button>
          </form>
          {error && <div className="error-message">{error}</div>}
        </section>

        {/* Comments Feed Section */}
        <section className="comments-feed-section">
          <div className="feed-header">
            <h2>What Others Are Thinking</h2>
            <span className="comment-count">{comments.length} thoughts shared</span>
          </div>
          
          {comments.length === 0 ? (
            <div className="empty-state">
              <p>🌱 No thoughts yet. Be the first to share something real.</p>
            </div>
          ) : (
            <div className="comments-list">
              {comments.map((comment, index) => (
                <div key={index} className="comment-card">
                  <div className="comment-avatar">
                    {String.fromCharCode(65 + (index % 26))}
                  </div>
                  <div className="comment-content">
                    <p className="comment-text">{comment.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default CommentsPage
