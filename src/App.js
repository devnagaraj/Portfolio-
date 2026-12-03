import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Appbar from "./components/Appbar";
import Banner from "./components/Banner";
import About from "./components/About";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Appbar />
      <Banner />
      <About />
      <Resume />
      <Contact/>
      <div className="text-center my-3 small">
        <div className="d-flex justify-content-center gap-2 mb-2 fs-5">
          <i className="bi bi-github"></i>
          <i className="bi bi-linkedin"></i>
        </div>
        <div>© 2026 Nagarajan. All rights reserved</div>
      </div>
    </>
  );
}

export default App;