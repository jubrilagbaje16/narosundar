import inst1 from '../image/gallery/instra1.jpg'
import inst2 from '../image/gallery/instra2.jpg'
import inst3 from '../image/gallery/instra3.jpg'
import inst4 from '../image/gallery/instra4.jpg'

const Aboutstoryfive = () => {
  return (
    <section>
        <div className='flex overflow-auto '>
            <img src={inst1} alt={inst1} className=" w-70"/>
            <img src={inst4} alt={inst4} className=" w-70"/>
            <img src={inst2} alt={inst2} className=" w-70"/>
            <img src={inst3} alt={inst3} className=" w-70"/>
            <img src={inst4} alt={inst4} className=" w-70"/>
            <img src={inst2} alt={inst2} className=" w-70"/>
        </div>
    </section>
  )
}
export default Aboutstoryfive