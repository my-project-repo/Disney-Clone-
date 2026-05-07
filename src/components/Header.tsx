import { useState } from 'react'
import logo from "../assets/images/logo.png"
import {
    HiHome,
    HiMagnifyingGlass,
    HiStar,
    HiPlayCircle,
    HiTv
  } from "react-icons/hi2";
  import { HiPlus,HiDotsVertical } from "react-icons/hi";
import HeaderElement from './HeaderElement';
import { Link } from 'react-router-dom';
const Header = () => {
    const [toggle,setToggle] = useState(false);

    const menu = [
        {
          name: "HOME",
          icon: HiHome,
          path: "/",
        },
        {
          name: "SEARCH",
          icon: HiMagnifyingGlass,
          path: "/",
        },
        {
          name: "WATCHLIST",
          icon: HiPlus,
          path: "/watchlist",
        },
        {
          name: "ORIGINALS",
          icon: HiStar,
          path: "/originals",
        },
        {
          name: "MOVIES",
          icon: HiPlayCircle,
          path: "/movies",
        },
        {
          name: "SERIES",
          icon: HiTv,
          path: "/series",
        },
      ];
  return (
    <div className='flex items-center justify-between p-5 w-full'>
        <div className='flex items-center justify-between pr-7'>
        <img className='w-25 md:w-35' src={logo} alt="Disney logo" />
        <div id='medium-screen' className='flex gap-8 md:hidden'>
        {
        menu.map((ele , index:number)=>{
            if (index < 3)
            return <HeaderElement key={index+12} name={''} icon={ele.icon} />
        })
      }
      <div className="mt-2" onClick={()=>setToggle(!toggle)}>
      <HeaderElement key={12} name={""} icon={HiDotsVertical} />
      <div id='toggle-menu' className={`
      absolute mt-5 px-10 py-7 bg-[#121212] flex flex-col gap-5 rounded-2xl
      transition-all duration-300 ease-in-out
      ${toggle  ? "opacity-100 translate-y-0 scale-100" 
        : "opacity-0 -translate-y-2 scale-95 pointer-events-none"}
    `}>
        {
            menu.map((ele, index)=>{
                if (index >= 3)
                    return <HeaderElement key={index} name={ele.name} icon={ele.icon} />
            })
        }
      </div>

      </div>
        </div>
        <div id='large-screen' className='hidden md:flex items-center gap-4 lg:gap-8 flex-1 ml-6 overflow-x-auto hide-scrollbar'>
        {
        menu.map((ele , index:number)=>{
            return <Link to={ele.path}><HeaderElement key={index+49} name={ele.name} icon={ele.icon} /></Link> 
        })
      }
        </div>
        </div>
        <img className='w-11 rounded-full' src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745" alt="" />
        
    </div>
  )
}

export default Header
