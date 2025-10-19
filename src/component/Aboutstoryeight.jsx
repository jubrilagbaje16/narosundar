import { FaRegStar } from "react-icons/fa";
import { data7 } from "./aboutdata"
const Aboutstoryeight = () => {
  return (
    <section className="pt-10">
         <h1 className="text-5xl pb-8 font-bold font-sans text-center">Customers Say About Us</h1>
         <div className="md:flex">
        {
            data7.map((data7)=>{
                const {id, text, img, name} = data7
                return(
                    
                    <div key={id} className=" p-15 border-gray-300 border-1">
                        
                        <div>
                            <ul className="flex text-red-600">
                                <li><FaRegStar/></li>
                                <li><FaRegStar/></li>
                                <li><FaRegStar/></li>
                                <li><FaRegStar/></li>
                                <li><FaRegStar/></li>
                            </ul>
                        </div>
                        <p className="text-xl font-sans pt-2">{text}</p>
                        <div className="flex items-center gap-2 pt-4">
                            <img src={img} alt={img}/>
                            <h2 className="font-sans">{name}</h2>
                        </div>
                    </div>
                   
                )
            })
        }
        </div>
    </section>
  )
}
export default Aboutstoryeight