import { useState } from 'react'
import './App.css'

function App() {
  const [languages, setLanguages] = useState([
    { name: "PHP", votes: 0 },
    { name: "Python", votes: 0 },
    { name: "JavaScript", votes: 0 },
    { name: "Java", votes: 0 }
  ])

  const handleVote = (language) => {
    setLanguages(
      languages.map((l) =>
        l.name === language
          ? { ...l, votes: l.votes + 1 }
          : l
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl">
        
        <h1 className="text-3xl font-bold text-center mb-2">
          🗳️ Vote for your favorite language
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Choose your favorite programming language
        </p>

        <div className="grid grid-cols-2 gap-4">
          {languages.map((l) => (
            <button
              key={l.name}
              onClick={() => handleVote(l.name)}
              className="p-5 bg-gray-50 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-400 transition"
            >
              <div className="text-xl font-semibold">
                {l.name}
              </div>

              <div className="text-gray-500 mt-2">
                {l.votes} votes
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}

export default App