import React, { useState } from 'react'
import Navbar from './components/Navbar'
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const apiKey = import.meta.env.VITE_NEWS_API;

  const [progress, setProgress] = useState(0);

  return (
    <div>
      <Navbar />
      <LoadingBar
        height={2.5}
        color="#f11946"
        progress={progress}
      />

      <Routes>
        <Route path='/' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="general" />}></Route>
        <Route path='/business' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="business" />}></Route>
        <Route path='/entertainment' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="entertainment" />}></Route>
        <Route path='/sport' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="sports" />}></Route>
        <Route path='/health' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="health" />}></Route>
        <Route path='/science' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="science" />}></Route>
        <Route path='/technology' element={<News setProgress={setProgress} apiKey={apiKey} pagesize={10} category="technology" />}></Route>
      </Routes>
    </div>
  )
}

export default App
