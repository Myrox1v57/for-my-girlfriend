import { useState } from 'react'
import './App.css'
import gif1 from './assets/gif.gif'
import gif2 from './assets/giphy.gif'

function App() {
  
    const [yesButtonSize, setYesButtonSize] = useState(1);
    const [showYesPage, setShowYesPage] = useState(false);
    //function when click "No" button to grow the yes button 
    const handleNoClick = () => {
      setYesButtonSize(prevSize => prevSize + 0.2); // grow the yes button
    };
    //function when click "Yes" button to show the yes page
    const handleYesclick = () => {
      setShowYesPage(true);
    }
    // Render the yes page if showYesPage is true
    if (showYesPage) {
      return (
        <div className="App">
          <img src={gif1} alt="celebration" className="gif-image"/>
          <h1>Yaaaaaaay! 💖🌹</h1>
          <h2>You made me the happiest person! 😊</h2>
        </div>
      );
    }
  return (
    <div className="App">
      <img src={gif2} alt="gif2" className="gif-image"/>
      <div>
        <h1>Hello my dear girl!!!</h1>
        <h2>Will you be my Valentine?🌹</h2>
      </div>
      <div className="buttons">
        <button className="yes-button learn-more" onClick={handleYesclick} style={{ transform: `scale(${yesButtonSize})` }}>Yes</button>
        <button className="no-button learn-more" onClick={handleNoClick}>No</button>
      </div>
    </div>
    )
}

export default App
