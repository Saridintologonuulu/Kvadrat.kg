import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#BD1306] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-[70px] md:h-[94px]">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold tracking-wider">
              KVADRAT.KG
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 text-[15px]">
            <Link to="/" className="hover:opacity-80 transition-opacity">Главная</Link>
            <Link to="/buy" className="hover:opacity-80 transition-opacity">Купить недвижимость</Link>
            <Link to="/services" className="hover:opacity-80 transition-opacity">Услуги</Link>
            <Link to="/about" className="hover:opacity-80 transition-opacity">О компании</Link>
            <Link to="/faq" className="hover:opacity-80 transition-opacity">FAQ</Link>
          </div>

          {/* Hamburger Button */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 focus:outline-none">
              <div className="w-7 h-0.5 bg-white mb-1.5"></div>
              <div className="w-7 h-0.5 bg-white mb-1.5"></div>
              <div className="w-7 h-0.5 bg-white"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobil Menu Overlay */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}>
        
        {/* Orqa fon xiralashishi */}
        <div 
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Yon Panel */}
        <div className={`absolute top-0 right-0 w-[280px] bg-[#BD1306] rounded-bl-[30px] shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          
          {/* 1. X yopish tugmasi (Rasmdagidek yuqori o'ng burchakda) */}
          <div className="p-6 flex justify-end">
            <button 
                onClick={() => setIsOpen(false)} 
                className="text-white text-3xl font-light hover:rotate-90 transition-transform duration-300"
            >
              ✕
            </button>
          </div>

          {/* 2. Menyu elementlari (Hover effekti bilan) */}
          <div className="flex flex-col pt-2 pb-6">
            <Link 
                to="/" 
                onClick={() => setIsOpen(false)} 
                className="px-8 py-4 text-[16px] border-b border-white/10 transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
                Главная
            </Link>
            <Link 
                to="/buy" 
                onClick={() => setIsOpen(false)} 
                className="px-8 py-4 text-[16px] border-b border-white/10 transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
                Купить недвижимость
            </Link>
            <Link 
                to="/services" 
                onClick={() => setIsOpen(false)} 
                className="px-8 py-4 text-[16px] border-b border-white/10 transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
                Услуги
            </Link>
            <Link 
                to="/about" 
                onClick={() => setIsOpen(false)} 
                className="px-8 py-4 text-[16px] border-b border-white/10 transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
                О компании
            </Link>
            <Link 
                to="/faq" 
                onClick={() => setIsOpen(false)} 
                className="px-8 py-4 text-[16px] border-b border-white/10 transition-colors duration-200 hover:bg-[#2A2A2A]"
            >
                FAQ
            </Link>
          </div>

          {/* 3. Ijtimoiy tarmoqlar va Tugma */}
          <div className="px-8 pb-10 space-y-8">
            <div className="flex justify-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#3A3A3A] flex items-center justify-center hover:scale-110 transition-transform">
                <img src="/icons/phone.png" alt="phone" className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#3A3A3A] flex items-center justify-center hover:scale-110 transition-transform">
                <img src="/icons/insta.png" alt="insta" className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#3A3A3A] flex items-center justify-center hover:scale-110 transition-transform">
                <img src="/icons/tg.png" alt="tg" className="w-5 h-5" />
              </a>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#2A2A2A] text-white py-4 rounded-xl text-[14px] font-bold tracking-widest uppercase hover:bg-black transition-all active:scale-95"
            >
              СВЯЗАТЬСЯ
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header