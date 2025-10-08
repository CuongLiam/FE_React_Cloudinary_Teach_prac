import React, { useContext } from 'react'
import { Link, Outlet } from 'react-router'
import type { User } from '../../types/user.type'
import './home.scss'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

export default function Home() {
  return (
    <div className='home_page'>
      {/* Header */}
      <Header/>
      {/* Body */}
      <div id='container'>  
        <div className='content'>
            <Outlet/>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}
