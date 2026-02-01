import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage.jsx'
import RulesPage from './pages/RulesPage.jsx'
import CommentsPage from './pages/CommentsPage.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  const navigateTo = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      {currentPage === 'landing' && <LandingPage onNavigate={navigateTo} />}
      {currentPage === 'rules' && <RulesPage onNavigate={navigateTo} />}
      {currentPage === 'comments' && <CommentsPage onNavigate={navigateTo} />}
    </div>
  )
}

export default App
