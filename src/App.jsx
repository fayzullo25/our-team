import Navbar from "./components/navbar";
import About from "./components/about";
import Directors from "./components/directors";
import Clients from "./components/clients";
import Footer from "./components/footer";

function App() {
  return (
    <div className="md:bg-[#004047]">
      <header className="bg-[#014E56]">
        <Navbar />
        <About />
      </header>
      <main>
        <section className="bg-[#004047]">
          <Directors />
        </section>
        <section className="bg-[#012F34]">
          <Clients />
        </section>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
