import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import GroceryList from './components/GroceryList'
import { useSelector } from 'react-redux'
function App() {

  const darkMode = useSelector(store => store.groceryList.darkMode);

  return (
    <>
      <div className={darkMode ? "darkMode" : "lightMode"}>
        <h1>Redux inköpslista</h1>
        <Header/>
        <GroceryList/>
      </div>
    </>
  )
}

export default App
