import React, { useContext } from "react";
import { ThemeCon } from "../context/ThemeContex";
import { CartCon } from "../context/CartContext";

const CartPanel = () => {
  const { theme, setTheme } = useContext(ThemeCon);
  const { cart, setCart } = useContext(CartCon);

  return (
    <div className="flex flex-col border border-gray-200 rounded-lg w-md m-12 h-112">
      <div
        className={`${theme === "light" ? "bg-[#FAF9F6]" : "bg-slate-950"} p-4 `}
      >
        <h2 className="text-2xl font-semibold">Cart</h2>
      </div>

      <div className=" flex flex-col flex-1 p-4 min-h-0 ">
        <div className="flex-1  min-h-0 overflow-y-auto pr-2">
          {cart.length >= 1 ? (
            <div className="flex flex-col gap-4 overflow-y-auto">
              {cart.map((item) => {
                return (
                  <div
                    className="flex items-center justify-between px-6 "
                    key={item.id}
                  >
                    <div>
                      <img className="h-24" src={`${item.image}`} alt="" />
                    </div>

                    <div className="flex flex-col gap-1 items-center">
                      <h3 className="text-lg font-semibold"> {`₹${item.price}`}</h3>

                      <div className="flex gap-3 border rounded-2xl px-2 text-lg">
                        <button
                          className="rounded cursor-pointer transition duration-100 ease-in-out active:scale-90  w-5 flex items-center justify-center"
                          onClick={() => {
                            if (item.qty === 1) {
                              const confirmation = confirm(
                                "Do you want to delete this item",
                              );
                              confirmation
                                ? setCart((prev) =>
                                    prev.filter((elem) => elem.id !== item.id),
                                  )
                                : item;
                            } else {
                              setCart((prev) =>
                                prev.map((elem) => {
                                  if (elem.id === item.id) {
                                    return { ...elem, qty: elem.qty - 1 };
                                  } else {
                                    return elem;
                                  }
                                }),
                              );
                            }
                          }}
                        >
                          {item.qty === 1 ? (
                            <img src="./src/assets/icons/trash.png" alt="" />
                          ) : (
                            <img src="./src/assets/icons/minus.png" alt="" />
                          )}
                        </button>
                        <span>{item.qty}</span>
                        <button
                          className=" rounded cursor-pointer transition duration-100 ease-in-out active:scale-90 w-5 flex items-center justify-center"
                          onClick={() => {
                            setCart((prev) =>
                              prev.map((elem) => {
                                if (elem.id === item.id) {
                                  return { ...elem, qty: elem.qty + 1 };
                                } else {
                                  return elem;
                                }
                              }),
                            );
                          }}
                        >
                          <img src="./src/assets/icons/add.png" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p>No Items in cart</p>
          )}
        </div>
        <div className="border-t-2 border-gray-200 flex items-center justify-between pt-2">
          <h3 className="font-semibold text-lg">
            Total Item:{" "}
            <span>
              {cart.reduce((acc, current) => {
                return acc + current.qty;
              }, 0)}
            </span>
          </h3>
          <h3 className="font-semibold text-lg">
            Total Price: {" "}
            <span>
             {`₹${cart.reduce((acc, current) => {
                return acc + current.price * current.qty;
              }, 0)}`}
            </span>
          </h3>
        </div>
      </div>
      <div className="flex justify-center pb-4">
        <button
          type="button"
          className="bg-indigo-600 rounded-lg p-2 px-4 text-white font-semibold cursor-pointer active:scale-95 transition ease-in-out duration-200"
        >
          Proceed to checkout
        </button>
      </div>
    </div>
  );
};

export default CartPanel;
