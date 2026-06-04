import React from 'react'
import MainLogo from '../assets/mainLogoWhite.png'
import Facebook from '../assets/Facebook.svg'
import Google from '../assets/Google.svg'
import LinkedIn from '../assets/LinkedIn.svg'
import Twitter from '../assets/Twitter.svg'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-6 px-6">
  <div className="max-w-[856px] mx-auto">

    {/* Top Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 ml-0 mb-12">

      {/* Col 1 — Brand */}
      <div>
        {/* Logo Placeholder — drop your logo here */}
        <div className="flex items-center gap-2 mb-4">
          <img src={MainLogo} alt="Logo" className="w-[168px] h-[43px]" />
        </div>
        <p className="text-[10px] w-[190px] text-white leading-relaxed mb-5">
          Lorem Ipsum Is Simply Dummy Text Of The And Typesetting Industry. Lorem Ipsum Is
          Dummy Text Of The Printing.
        </p>
        {/* Social Icons */}
        <div className="flex items-center gap-2">
          
          <img src={Facebook} alt="Facebook" className="w-8 h-8" />
          <img src={Google} alt="Google" className="w-8 h-8" />
          <img src={LinkedIn} alt="LinkedIn" className="w-8 h-8" />
          <img src={Twitter} alt="Twitter" className="w-8 h-8" />
        </div>
      </div>

      {/* Col 2 — Quick Links */}
      <div className='ml-7 mt-2 ' >
        <h4 className="text-[19px] font-medium text-white mb-4">Quick Links</h4>
        <ul className="space-y-2.5">
          {["Home", "About Us", "Blog", "FAQ", "Services"].map((link, i) => (
            <li key={i}>
              <a href="#" className="text-[13px] text-white hover:text-white transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 3 — Services */}
      <div className='ml-7 mt-2 ' >
        <h4 className="text-[19px] font-medium text-white mb-4">Services</h4>
        <ul className="space-y-2.5">
          {["Wish List", "Login", "Submit a Request", "Appointment", "Promotional Offers"].map((link, i) => (
            <li key={i}>
              <a href="#" className="text-[13px] text-white hover:text-white transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 4 — Contract */}
      <div className='ml-7 mt-2 ' >
        <h4 className="text-[19px] font-medium text-white mb-4">Contract</h4>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <svg className="w-4 h-4 text-white mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="text-[13px] text-white leading-snug">124 Brooklyn, New York<br />United States</span>
          </li>
          <li className="flex items-center gap-3">
            <svg className="w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
            </svg>
            <span className="text-[13px] text-white">+11 2 3456 7890</span>
          </li>
          <li className="flex items-center gap-3">
            <svg className="w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span className="text-[13px] text-white">info@houzing.com</span>
          </li>
        </ul>
      </div>

    </div>

    {/* Divider */}
    <div className="border-t border-gray-700 mb-6" />

    {/* Bottom Bar */}
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white">
      <p>© Copyright Medh 2022 All Right Reserved.</p>
      <div className="flex items-center gap-3">
        <a href="#" className="hover:text-white transition-colors">Terms Of Use</a>
        <span>|</span>
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
      </div>
    </div>

  </div>
</footer>
  )
}

export default Footer