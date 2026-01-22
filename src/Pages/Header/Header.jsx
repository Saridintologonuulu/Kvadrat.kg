import { useState } from 'react'
import { Link } from 'react-router-dom'


function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="relative bg-[#BD1306] text-white">

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-[94px]">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold tracking-wider">
              KVADRAT.KG
            </Link>
          </div>


          <div className="hidden lg:flex items-center space-x-8 text-[15px]">
            <Link to="/" className="hover:opacity-80 transition-opacity">Главная</Link>
            <Link to="/buy" className="hover:opacity-80 transition-opacity">Купить недвижимость</Link>
            <Link to="/services" className="hover:opacity-80 transition-opacity">Услуги</Link>
            <Link to="/about" className="hover:opacity-80 transition-opacity">О компании</Link>
            <Link to="/faq" className="hover:opacity-80 transition-opacity">FAQ</Link>
          </div>


          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 focus:outline-none">
              {/* Hamburger icon rasm bo'lsa shuni o'rniga qo'ying */}
              <div className="w-6 h-0.5 bg-white mb-1.5"></div>
              <div className="w-6 h-0.5 bg-white mb-1.5"></div>
              <div className="w-6 h-0.5 bg-white"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobil Menu (Drawer) */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}>
        

        <div 
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Yon Panel (Drawer) */}
        <div className={`absolute top-0 right-0 h-full w-[280px] bg-[#BD1306] flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          
          {/* Yopish tugmasi */}
          <div className="p-6 flex justify-end">
            <button onClick={() => setIsOpen(false)} className="text-2xl font-light">✕</button>
          </div>

          {/* Mobil Link */}
          <div className="flex flex-col flex-grow text-[17px]">
            <Link to="/" onClick={() => setIsOpen(false)} className="px-8 py-4 border-b border-white/10">Главная</Link>
            <Link to="/buy" onClick={() => setIsOpen(false)} className="px-8 py-4 border-b border-white/10">Купить недвижимость</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="px-8 py-4 border-b border-white/10 bg-black/10">Услуги</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="px-8 py-4 border-b border-white/10">О компании</Link>
            <Link to="/faq" onClick={() => setIsOpen(false)} className="px-8 py-4 border-b border-white/10">FAQ</Link>
          </div>


          <div className="p-8 space-y-8">
            <div className="flex space-x-4">

              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                <img src="/icons/phone.png" alt="phone" className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                <img src="/icons/insta.png" alt="instagram" className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                <img src="/icons/tg.png" alt="telegram" className="w-5 h-5" />
              </a>
            </div>

            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#242424] py-4 rounded text-sm font-bold tracking-[2px]"
            >
              СВЯЗАТЬСЯ
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header