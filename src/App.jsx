import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import OrderPizza from './pages/OrderPizza'
import Success from './pages/Success'
import './App.css'

function App() {
  const [orderData, setOrderData] = useState(null)

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/order-pizza"
            element={<OrderPizza onOrderData={setOrderData} />}
          />
          <Route
            path="/success"
            element={<Success orderData={orderData} />}
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
