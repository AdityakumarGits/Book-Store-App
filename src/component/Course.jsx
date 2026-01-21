import React from "react";
import list from "../../public/list.json"
import Cards from "./Cards";
import  { Link } from "react-router-dom"

const course = () => {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div className="mt-30 items-center justify-center text-center">
        <h1 className="text-2xl md:text-4xl">
          We're delighted to have you{" "}
          <span className="text-pink-500">here! :)</span>
        </h1>
        <p className="mt-12">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
          rerum, velit culpa veniam iusto accusantium totam unde maiores sunt
          mollitia reiciendis tempora dignissimos vero illo ducimus excepturi
          porro aliquam provident?
        </p>
         <Link to="/">
           <button className="bg-pink-500 text-white px-4 py-2 rounded-md mt-6 hover:bg-pink-600 duration-300">
             Back
           </button>
         </Link>
      </div>
         <div className="mt-12 grid grid-cols-1 md:grid-cols-3">
           {list.map((item) => (
             <Cards key={item.id} item={item} />
           ))}
         </div>
    </div>
  );
};

export default course;
