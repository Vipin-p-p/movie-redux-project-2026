
import './App.css'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import View from './Pages/View'
import Wishlist from './Pages/Wishlist'
import SeatSelection from './Pages/SeatSelection'
import MyBookings from './Pages/MyBookings'
import PagesNotFound from './Pages/PagesNotFound'

import Footer from './Components/Footer'
import Header from './Components/Header'


function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:id" element={<View />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/booking/:id" element={<SeatSelection />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/*" element={<PagesNotFound />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App
