import { renderPage } from '../lib/renderPage.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Capabilities from '../components/Capabilities.jsx';
import Projects from '../components/Projects.jsx';
import Manufacturing from '../components/Manufacturing.jsx';
import Clients from '../components/Clients.jsx';
import CtaBand from '../components/CtaBand.jsx';

// Home page: the sections in the order they appear.
renderPage(
  <>
    <Hero />
    <About />
    <Capabilities />
    <Projects />
    <Manufacturing />
    <Clients />
    <CtaBand />
  </>,
);
