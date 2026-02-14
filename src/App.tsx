import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Result from './pages/Result';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="builder" element={<Builder />} />
          <Route path="result" element={<Result />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          {/* Add more routes here later */}
          <Route path="*" element={<div className="text-center mt-10">404 - Not Found</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
