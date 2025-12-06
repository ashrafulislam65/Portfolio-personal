
import Header from './components/Header';
import Hero from './components/Hero';
import PersonalDetails from './components/PersonalDetails';
import Services from './components/Services';
import Experience from './components/Experience';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-gray-700 dark:text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <main className="mt-10 lg:mt-20">
          <Hero />
          <PersonalDetails />
          <Services />
        </main>
      </div>
      <Experience />
      <Stats />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
