import React, { Component } from 'react'
import Navbar from './components/Navbar'
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

export class App extends Component {
  apiKey = import.meta.env.VITE_NEWS_API;

  state={
    progress:0
  }
  setProgress=(progress)=>{
    this.setState({ progress: progress})
  }
  render() {
    return (
      <div>
        {/* <Router> */}
         <Navbar/>
         <LoadingBar
         height={2.5}
        color="#f11946"
        progress={this.state.progress}
        // onLoaderFinished={() => setProgress(0)}
      />

         <Routes>
          <Route path='/' element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="general"/>}></Route>
          <Route path='/business' element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="business"/>}></Route>
          <Route path='/entertainment' element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="entertainment"/>}></Route>
          <Route path='/sport' element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="sports"/>}></Route>
          <Route path='/health'  element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="health"/>}></Route>
          <Route path='/science'  element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="science"/>}></Route>
          <Route path='/technology' element={<News setProgress={this.setProgress} apiKey = {this.apiKey} pagesize={10} category="technology"/>}></Route> 
         </Routes>
        {/* </Router> */}
      </div>
    )
  }
}

export default App

