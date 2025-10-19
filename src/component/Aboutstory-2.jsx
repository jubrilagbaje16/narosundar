 import { data3 } from "./aboutdata"
 import { data4 } from "./aboutdata"
 
const Aboutstorytwo = () => {

  return (
    <section className=" bg-white md:flex gap-20">
        <div className="w-full">
        <div className="flex">
     {
        data3.map((data3)=>{
            const {id, img} = data3
            return(
            <div key={id}>
               <img src={img} alt={img}/>
            </div>
            
            )
        })
     }
     </div>

     < div className="flex">
     {
        data4.map((data4)=>{
            const {id, img} = data4
            return(
                <div key={id}>
                    <img src={img} alt={img}/>
                </div>
            )
        })
     }
     </div>
     </div>
     
     <div className="w-full ">
        <h1 className="text-4xl font-bold py-8 font-sans ">OUR TOP PRICES</h1>
        <hr className="lg:w-95"/>
       <div className="flex gap-10 pt-3">
        <div className="text-2xl pt-3 ">
            <h4 className="pt-2">Special Beard Treatment</h4>
             <hr className="lg:w-90 text-gray-300"/>
            <h4 className="pt-6">Special Beard Treatment</h4>
            <hr className="lg:w-90 text-gray-300 md:"/>
            <h4 className="pt-6">Color your Beard</h4>
            <hr className="lg:w-90 text-gray-300"/>
            <h4 className="pt-6">Wax your Beard</h4>
            <hr className="lg:w-90 text-gray-300"/>
            <h4 className="pt-6">Wax your Beard</h4>
        </div>

        <div className="text-md font-bold capitalize font-sans pt-2">
            <p className="pt-4">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
            <p className="pt-8">from <span className="text-red-600">$40</span></p>
        </div>

        </div>
     </div>
    
    </section>
  )
}
export default Aboutstorytwo