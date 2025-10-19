import { IoIosArrowDropdown } from "react-icons/io";
 import img2 from "../image/gallery/about2.jpg"
import { useState } from "react";
const Aboutstorythree = () => {

    const [isMenopen, setIsMenuopen]= useState(false)
  return (
<section className="bg-white gap-x-25 bg-items-center lg:p-30 p-2 md:flex"> 
    <div >
        <h1 className="text-4xl font-bold py-8 font-sans uppercase ">All We Do for You</h1>
        <div className=" md:text-white bg-red-500 flex gap-70 py-4 px-5 text-center font-bold text-2xl capitalize">
            <h3>for hair</h3>
            <IoIosArrowDropdown className="text-4xl " onClick={()=>setIsMenuopen(!isMenopen)}/>
        </div>
       <div className={`gap-10 pt-3 flex ${isMenopen  ? "hidden" : "visible"}`} >
        <div className="text-2xl pt-3 cursor-pointer">
            <h4 className="pt-2">Trim your Hair</h4>
             <hr className="lg:w-90 text-gray-300"/>
            <h4 className="pt-6">Special Beard Treatment</h4>
            <hr className="lg:w-90 text-gray-300 md:"/>
            <h4 className="pt-6">Color your Beard</h4>
            <hr className="lg:w-90 text-gray-300"/>
            <h4 className="pt-6">Wax your Beard</h4>
        
        </div>
        

        <div className="text-md font-bold capitalize font-sans pt-2">
            <p className="pt-4">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            
        </div>

        </div>
        <div className="text-white md:text-white bg-black flex gap-70 py-4 px-2 text-center  font-bold text-2xl capitalize">
            <h3>for Beard</h3>
            <IoIosArrowDropdown className="text-4xl" onClick={()=>setIsMenuopen(!isMenopen)}/>
        </div>

     </div>

     <div className="pt-2 md:w-110">
        <img src={img2} alt={img2}/>
     </div>
     
     </section>
  )
  
}
export default Aboutstorythree