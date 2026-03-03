import "./App.css";
import movies from "./movies.json";
import Section from "./components/Section";
import Title from "./components/Title";
import logo from "./assets/logo.jpg";
function App() {
  return (
    <div className="container">
      <Title className="logo" src={logo} />
      {movies.map((movie, index) => (
        <Section key={index} category={movie.category} images={movie.images} />
      ))}
    </div>
  );
}

export default App;
