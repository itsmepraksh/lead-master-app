import Footer from "./components/Footer";
import Nav from "./components/Nav";
import AppRouter from "./routes/AppRouter";

const App = () => {
  return (
    <div className="bg-zinc-800 text-white">
      <Nav />
      <AppRouter />
      <Footer />
    </div>
  );
};

export default App;
