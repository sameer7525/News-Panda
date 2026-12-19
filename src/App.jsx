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
        <Route path='/' element={<News key="general"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="general" />}></Route>
        <Route path='/business' element={<News key="business"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="business" />}></Route>
        <Route path='/entertainment' element={<News key="entertainment"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="entertainment" />}></Route>
        <Route path='/sport' element={<News key="sports"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="sports" />}></Route>
        <Route path='/health' element={<News key="health"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="health" />}></Route>
        <Route path='/science' element={<News key="science"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="science" />}></Route>
        <Route path='/technology' element={<News key="technology"setProgress={setProgress} apiKey={apiKey} pagesize={10} category="technology" />}></Route>
      </Routes>
    </div>
  )
}

export default App
