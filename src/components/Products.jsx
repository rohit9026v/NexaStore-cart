import React from "react";
import { products } from "../data/Products";
import Productlist from "./Productlist";

const Products = () => {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-4">Products</h2>
      <div className="grid grid-cols-2 gap-4 ">
        {products.map((item) => {
          return (
            <Productlist
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Products;
