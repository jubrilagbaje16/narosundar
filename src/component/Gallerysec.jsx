import inst1 from '../image/gallery/instra1.jpg'
import inst2 from '../image/gallery/instra2.jpg'
import inst3 from '../image/gallery/instra3.jpg'
import inst4 from '../image/gallery/instra4.jpg'
const Gallerysec = () => {
  return (
       <section className="p-6">
                <h1 className=" py-6 text-center uppercase text-4xl font-sans font-bold">gallery</h1>
                <div className='md:flex justify-center p-1 gap-x-4 gap-y-2'>
                <img src={inst2} alt={inst2} className=" w-100 p-1"/>
                <img src={inst4} alt={inst4} className=" w-100 p-1"/>
                <img src={inst1} alt={inst1} className=" w-100 p-1"/>
                </div>

                <div className='md:flex justify-center p-1 gap-x-4 gap-y-2'>
                <img src={inst3} alt={inst3} className=" w-100 p-1"/>
                <img src={inst4} alt={inst4} className=" w-100 p-1"/>
                <img src={inst2} alt={inst2} className=" w-100 p-1"/>
                </div>
        </section>
  )
}
export default Gallerysec