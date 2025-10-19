import { data6 } from "./aboutdata"
const Aboutstoryfour = () => {
  return (
    <section className="bg-[url('./image/gallery/section-bg.jpg')]">
    <div className=" py-10 pl-15  md:flex relative ">
        
        {
            data6.map((data6)=>{
                const {id, text, decsription, img} = data6
                return(
                    <div className="  text-white font-sans text-center py-3 px-5">

                        <div key={id} className="bg-black py-20 w-64  rounded-3xl hover:bg-white hover:text-black ">
                            <div className=" flex justify-center">
                                <img src={img} alt={img} className=""/>
                            </div>
                            <h2 className="text-3xl pb-2">{text}</h2>
                            <p className="">{decsription}</p>
                        </div>
                    </div>
                )
            })
        }

    </div>
    </section>
  )
}
export default Aboutstoryfour