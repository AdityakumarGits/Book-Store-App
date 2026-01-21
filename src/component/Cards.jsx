// import React from 'react'

// const Cards = ({item}) => {
//   return (
//     <>
//     <div className='mt-4 my-3 p-3'>
//         <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white">
//   <figure>
//     <img
//       src={item.image}
//       alt="Books" />
//   </figure>
//   <div className="card-body">
//     <h2 className="card-title">
//      {item.name}
//       <div className="badge badge-secondary">{item.category}</div>
//     </h2>
//     <p>{item.title}</p>
//     <div className="card-actions flex  justify-between">
//       <div className="badge badge-outline">${item.price}</div>
//       <div className="cursor-pointer px-2 py-1 rounded-full border-2  hover:bg-pink-500 text-white duration-200">Buy Now</div>
//     </div>
//   </div>
// </div>
//     </div>
//     </>
//   )
// }

// export default Cards
import React from "react";

const Cards = ({ item }) => {
  return (
    <div className="mt-4 my-3 p-3">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl 
        hover:scale-105 transition-transform duration-200 
        dark:bg-slate-900 dark:text-white">

        <figure className="px-4 pt-4">
          <img
            src={item.image}
            alt={item.name}
            className="rounded-xl h-48 w-full object-cover"
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title flex justify-between">
            {item.name}
            <div className="badge badge-secondary">
              {item.category}
            </div>
          </h2>

          <p className="text-sm opacity-80">{item.title}</p>

          <div className="card-actions flex justify-between items-center mt-4">
            <div className="badge badge-outline text-lg">
              ${item.price}
            </div>

            <button className="px-3 py-1 rounded-full border-2 
              hover:bg-pink-500 hover:text-white 
              transition duration-200">
              Buy Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cards;

