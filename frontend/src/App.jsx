import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import CreatePage from './pages/CreatePage'; // ✅ تعديل الاسم
import Navbar from './components/Navbar';
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer';
import Hero from './components/Hero';

const App = () => {
  return (
    <>
      <Navbar />
      
      <Toaster position="bottom-left" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-page" element={<CreatePage />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
