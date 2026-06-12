
import { useDispatch } from 'react-redux'
import { addItems, removeAllItems, removeItems } from '../redux/slice';

const Product = () => {

  const dispatch = useDispatch()

  return (
    <div className="bg-white p-10 flex items-center gap-10 rounded-md shadow">
      <div className="w-1/2">
        <img
          src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
          alt=""
          className="w-full"
        />
      </div>

      <div className="w-1/2">
        <h1 className="text-5xl font-bold mb-4">
          Wireless Headphones
        </h1>

        <h2 className="text-red-500 text-3xl font-bold mb-5">
          $129.99
        </h2>

        <p className="text-gray-600 mb-6">
          Experience high-quality sound with these
          wireless headphones. Featuring noise
          cancellation, long-lasting battery life,
          and a sleek modern design for everyday use.
        </p>

        <div className='flex items-center gap-10'>
            <button className="bg-blue-600 text-white px-8 py-3 rounded" onClick={()=> dispatch(addItems())}>
          Add to Cart
        </button>
         <button className="bg-red-600 text-white px-8 py-3 rounded" onClick={()=>dispatch(removeItems())} >
          Remove from cart
        </button>
         <button className="bg-yellow-600 text-white px-8 py-3 rounded" onClick={()=>dispatch(removeAllItems())}>
          clear Cart
        </button>

        </div>
       
      </div>
    </div>
  );
};

export default Product;