
import Header from "./components/Header";
import Product from "./components/Product";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <h1 className="text-5xl font-bold p-5">
        React redux toolkit tutorials
      </h1>

      <div className="px-5">
        <Product />
      </div>
    </div>
  );
}

export default App;