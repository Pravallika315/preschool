import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Alphabets from './pages/Alphabets';
import Numbers from './pages/Numbers';
import Colors from './pages/Colors';
import Fruits from './pages/Fruits';
import Vegetables from './pages/Vegetables';
import Animals from './pages/Animals';
import Shapes from './pages/Shapes';
import Morals from './pages/Morals';
import GoodHabits from './pages/GoodHabits';
import AnimalSoundGame from './pages/AnimalSoundGame';
import Certificate from './pages/Certificate';
import Game from './components/Game';
import Reveal from './components/Reveal';
import LoginForm from './components/LoginForm';
import Navbar from './components/Navbar';
import SignupForm from './components/SignupForm';
import Dashboard from './pages/Dashboard';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/alphabets" element={<Alphabets />} />
      <Route path="/numbers" element={<Numbers />} />
      <Route path="/colors" element={<Colors />} />
      <Route path="/fruits" element={<Fruits />} />
      <Route path="/vegetables" element={<Vegetables />} />
      <Route path="/animals" element={<Animals />} />
      <Route path="/shapes" element={<Shapes />} />
      <Route path="/morals" element={<Morals />} />
      <Route path="/habits" element={<GoodHabits />} />
      <Route path="/guess-sound" element={<AnimalSoundGame />} />
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/game" element={<Game />} />
      <Route path="/reveal" element={<Reveal />} />
      <Route path="/LoginForm" element={<LoginForm/>} />
      <Route path="/Navbar" element={<Navbar/>} />
      <Route path="/SignupForm" element={<SignupForm/>} />    
      <Route path="/dashboard" element={<Dashboard />} /> 
    </Routes>
  );
}

export default AppRoutes;
