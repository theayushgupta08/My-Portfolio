import { BrowserRouter } from 'react-router-dom';
import { About, Contact, Experience, Education, Hero, Navbar, Tech, Works, StarsCanvas, Statistics, Footer } from './components';
import Certificates from './components/Certificates';
import Chatbot from './components/Chatbot';
import Awards from './components/Awards';

import { Analytics } from '@vercel/analytics/react';

const App = () => {

  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <Analytics />
        <Chatbot />
        <div className="relative">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Education />
        <Works />
        <Statistics />
        <Certificates />
        <Awards />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
