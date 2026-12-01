import React, { useContext } from "react";
import { CartCon } from "../context/CartContext";

const Productlist = ({ id, name, price, image }) => {
  const { cart, setCart } = useContext(CartCon);

  function handleClick(id) {
    const existed = cart.find((item) => item.id === id);
    existed
      ? setCart((prev) =>
          prev.map((item) => {
            if (item.id === id) {
              return { ...item, qty: item.qty + 1 };
            } else {
              return item;
            }
          }),
        )
      : setCart((prev) => [...prev, { id, name, price, image, qty: 1 }]);
  }

  return (
    <div className="flex border w-102 rounded-lg p-4 gap-8 items-center border-gray-200">
      <div className="h-32 rounded-lg overflow-hidden">
        <img className="h-full " src={`${image}`} alt="" />
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-gray-600 font-semibold">{`₹${price}`}</p>
        </div>
        <div>
          <button
            type="button"
            className="bg-indigo-600 rounded-lg p-2 px-4 text-white font-semibold cursor-pointer active:scale-95 transition ease-in-out duration-200"
            onClick={() => {
              handleClick(id);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Productlist;
