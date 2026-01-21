// import React from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
// import { faEnvelope } from "@fortawesome/free-regular-svg-icons"
// import banner from "../../public/asset/banner.png"


// const Banner = () => {
//   return (
//     <>
//       <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex my-10 ">
//         <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-32">
//           <div className="space-y-12">
//             <h1 className="text-4xl font-bold">
//               {" "}
//               hello, welcome here to learn something{" "}
//               <span className="text-pink-500">new Everyday!!!</span>
//             </h1>
//             <p className="text-xl ">
//               Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
//               ipsam eveniet, animi in quaerat aliquid, explicabo nihil tenetur
//               modi quo esse deserunt voluptate distinctio eos nam.
//             </p>
         
//           <label className="input input-boredered flex items-center gap-2">
//              <FontAwesomeIcon
//              icon={faEnvelope}
//                className="opacity-70 text-lg w-8 h-8"
//                  />
//               <g
//                 strokeLinejoin="round"
//                 strokeLinecap="round"
//                 strokeWidth="2.5"
//                 fill="none"
//                 stroke="currentColor"
//               >
//                 <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
//                 <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
//               </g>
//             <input type="email" className="grow" placeholder="Email" />
//           </label>
//            </div>
//            <button className="btn mt-6 btn-secondary">Secondary</button>
//         </div>

//         <div className=" order-1 w-full md:w-1/2 ">
//         <img src={banner} className="w-92 h-92 max-w-full " alt="Banner" />
        
//         </div>
//       </div>
//     </>
//   );
// };

// export default Banner;
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import banner from "../../public/asset/banner.png";

const Banner = () => {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center my-10">
      
      {/* LEFT CONTENT */}
      <div className="w-full md:w-1/2 order-2 md:order-1 mt-12 md:mt-32">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold">
            hello, welcome here to learn something{" "}
            <span className="text-pink-500">new Everyday!!!</span>
          </h1>

          <p className="text-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere,
            ipsam eveniet, animi in quaerat aliquid, explicabo nihil tenetur modi
            quo esse deserunt voluptate distinctio eos nam.
          </p>

          <label className="input input-bordered flex items-center gap-2 w-full max-w-sm">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="opacity-70 text-lg"
            />
            <input
              type="email"
              className="grow"
              placeholder="Email"
            />
          </label>

          <button className="btn btn-secondary mt-4">
            Secondary
          </button>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center items-center">
        <img
          src={banner}
          alt="Banner"
          className="w-full max-w-md"
        />
      </div>

    </div>
  );
};

export default Banner;

