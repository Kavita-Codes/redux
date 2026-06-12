import AddToCart from "./AddToCart";

const Header = () => {
  return (
    <div className="bg-blue-900 text-white flex justify-between items-center px-8 py-4">
      <h1 className="text-3xl font-bold">MyShop</h1>

      <div className="flex items-center gap-8">
        <h2>Home</h2>
        <h2>Products</h2>

        <AddToCart />
      </div>
    </div>
  );
};

export default Header;