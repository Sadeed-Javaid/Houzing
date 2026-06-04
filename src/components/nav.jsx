import React from 'react'
import Logo from '../assets/MainLogo.svg'
import SearchIcon from "../assets/SearchIcon.svg"

const nav = () => {
  return (
    <div>
        <div className="bg-[#ECF2F9] h-[80px] w-full flex items-center justify-between px-[228px]">

          <img src={Logo} alt="" className="h-[46px] w-[188px]" />

          <div className='flex items-center justify-center gap-5  ' >

            <ul className='flex items-center justify-center gap-8 ' >
              <li className='text-[14px] text-[#0061E0] font-bold underline '>Home</li>
              <li className='text-[14px] text-[#7C8893] '>About</li>
              <li className='text-[14px] text-[#7C8893]'>Projects</li>
              <li className='text-[14px] text-[#7C8893]'>Blog</li>
              <li className='text-[14px] text-[#7C8893]'>Contact</li>
            </ul>

            <img src={SearchIcon} alt="" className="h-[52px] w-[52px] pt-[9px]" />

            <button className='h-[35px] w-[134px] bg-[#0061E0] outline-none text-white text-[16px]' >Get Started</button>

          </div>



        </div>
    </div>
  )
}

export default nav