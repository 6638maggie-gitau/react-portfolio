import React from 'react'
import Nav from './Components/Nav';
import { BrowsearRouter as Router,Routes,Route} from "react-router-dom"
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/"element={<Nav />}/>
        </Routes>
      </Router>
    </div>
  );
};

export default App