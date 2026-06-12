
import { ShoppingCart } from "lucide-react";
import { useSelector } from 'react-redux'

const AddToCart = () => {

    const selector = useSelector(state => state.cart.value)
    console.log(selector)

  return (
    <div className="relative cursor-pointer">
      <ShoppingCart size={32} className="text-white" />

      <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
        {selector}
      </span>
    </div>
  );
};

export default AddToCart;