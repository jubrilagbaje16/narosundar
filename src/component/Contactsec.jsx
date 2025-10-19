import { LuHouse } from "react-icons/lu";
import { IoIosPhonePortrait } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { useState } from "react"

const Contactsec = () => {

    const [user, setUser] = useState({ message:"", name:"", email:"", subject:"" })

    const handleChange = (e)=>{
        setUser({...user, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e)=>{
        e.preventDefault()
        if(!user.message || !user.name || !user.email || !user.subject){
           alert('please fill detail')
           setUser({message:"", name:"", email:"", subject:"" })
           return
        }

        console.log(user)
        alert("succefully submitted")
        setUser({message:"", name:"", email:"", subject:"" })
    }

  return (
    <div className="px-20 py-5">
    <h1 className="text-3xl py-8 capitalize font-bold  font-sans">get in touch</h1>
   <section className="md:flex gap-30">
    <div className="pb-5">
    <form onSubmit={handleSubmit}>
        <div className="">
           <textarea className=" w-[10] md:w-150 h-50 border-gray-300 capitalize font-sans pl-1 border-2" placeholder="message" name="message" value={user.message} onChange={handleChange} />
        </div>

        <div className="md:flex gap-y-5 gap-x-1">
            <input className=" md:w-73 h-10 font-sans capitalize border-1 border-gray-300"  type="text" placeholder="enter your name" name="name" value={user.name} onChange={handleChange}/>
            <br/>
            <input className="  md:w-74 h-10  pl-1  font-sans capitalize border-1 border-gray-300" type="email" placeholder="email" name="email" value={user.email} onChange={handleChange} />
        </div>
        <div className=" mt-2">
            <input className=" md:w-150 h-10 font-sans capitalize border-1 border-gray-300" type="text" placeholder="enter subject" name="subject" value={user.subject} onChange={handleChange} />
        </div>

        <button className="mt-2 border-red-600 py-3 px-10 capitalize text-lg  text-red-600 border-1 hover:bg-red-600 hover:text-white">send</button>
    </form>
    </div>

    <div className="">
        <div className="flex gap-3 py-2">
        <LuHouse className="text-2xl text-gray-400" />
        <div className="text-1xl font-thin text-gray-500">
        <p className="text-black">Buttonwood, California.</p>
        <p>Rosemead, CA 91770</p>
        </div>
        </div>

        <div className="flex gap-3 py-2">
        <IoIosPhonePortrait className="text-2xl text-gray-400" />
        <div className="text-1xl font-thin text-gray-500">
        <p className="text-black">+1 253 565 2365</p>
        <p>Mon to Fri 9am to 6pm</p>
        </div>
        </div>


        <div className="flex gap-3 py-2">
        <MdOutlineEmail className="text-2xl text-gray-400" />
        <div className="text-1xl font-thin text-gray-500">
        <p className="text-black">support@colorlib.com</p>
        <p>Send us your query anytime!</p>
        </div>
        </div>
        
    </div>
   </section>
   </div>
  )
}
export default Contactsec