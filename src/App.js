import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import EditStudent from './EditStudent';
import Home from './Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </Router>
  );
}

export default App;
