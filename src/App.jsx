import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [cards, setCards] = useState([])

  const fetchData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/comments")
      const data = await res.json()
      setCards(data.slice(0, 20)) // 20 cards show karenge for better look
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <Navbar />
      <div className="main">
        <h1 className="heading">Comments Data</h1>
        <div className="container">
          {cards.map((item) => (
            <div key={item.id} className="card">
              <div className="card-header">
                <h3>{item.name}</h3>
                <span>{item.email}</span>
              </div>
              <p className="card-body">{item.body}</p>
              <button className="card-btn">Read More</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
