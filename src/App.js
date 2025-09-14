import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SandalCard from './components/SandalCard';
import './App.css';

const App = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <main className="container mx-auto p-8">
        <section id="products" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SandalCard 
            title="Leather Sandals"
            image="assets/images/sandal1.jpg"
            price="$29.99"
          />
          <SandalCard 
            title="Comfortable Slippers"
            image="assets/images/sandal2.jpg"
            price="$19.99"
          />
          {/* Add more sandal cards here */}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
