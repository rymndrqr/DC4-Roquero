
import './css/App.css'
import './App.css'
import {Home} from './pages/Home'
import {Routes, Route} from "react-router-dom"
import Favorite from './pages/Favorite'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
    <div>
      <Navbar />
    </div>
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/favorites" element={<Favorite />}/>
      </Routes>
    </main>
    </>
  );
}


export default App;
