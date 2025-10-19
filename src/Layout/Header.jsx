import { Link,NavLink } from "react-router-dom"
import {FiMenu} from 'react-icons/fi'
import { pageLinks } from "../data"
import logo from "../logo/logo.png"
import { useState } from "react"

const Header = () => {

  const [isOpen, setIsopen] = useState(false)
  const toggleMenu = ()=>{setIsopen(!isOpen)}
  return (
    <header className="bg-primary flex h-[70px] ">
      <div className="flex grow justify-between items-center mr-4 ">
        <Link to="/">
        <img src={logo} alt="logo"/>
        </Link>
        <nav className=" hidden lg:flex space-x-6">
          {
            pageLinks.map((link)=>{
              const {id,name,path} =link
              return(
                <NavLink key={id} to={path} className="uppercase text-sm font-semibold text-white">
                  {name}
                </NavLink>
              )
            })
          }
        </nav>
      </div>
      <button className=" hidden lg:block uppercase text-white font-bold text-base bg-secondary px-5 w-[200px] ms-auto">Free Quote</button>
     
      <button className="text-white px-8 cursor-pointer lg:hidden" onClick={toggleMenu}>
        <FiMenu className="text-2xl"/>
      </button>
      
      {/* mobile navigation */}

      <nav className={`lg:hidden absolute h-screen top-0 left-0 bg-white transition-all duration-300 w-[250px] py-10 ${isOpen ? "translate-x-0": "-translate-x-full"}`} >
        {
          pageLinks.map((link)=>{
            const {id, name, path}= link
            return(
              <NavLink key={id} to={path} className="uppercase text-sm font-semibold hover:text-secondary transition duration-300 -tracking-wide block lg:hidden text-black py-4 px-6">{name}</NavLink>
            )
          })
        }
      </nav>
    </header>
  )
}
export default Header