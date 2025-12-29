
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
      <Header />
      <main className="mt-10 lg:mt-20">
        <section id="home">
          <Hero />
        </section>
        <PersonalDetails />
        <section id="services">
          <Services />
        </section>
      </main>
      <section id="resume">
        <Experience />
        <Stats />
        <Skills />
      </section>
      <section id="projects">
        <Portfolio />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}

export default App;
