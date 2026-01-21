import React from 'react'
import { Link } from 'react-router-dom'

import icons1 from '../img/icons1.svg'
import icons2 from '../img/icons2.svg'
import icons3 from '../img/icons3.svg'
import icons4 from '../img/icons4.svg'
import icons5 from '../img/icons5.png'
import icons6 from '../img/icons6.svg'

function Footer() {
  return (
    <footer className="bg-[#111] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Desktop va Mobil Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-y-12 lg:gap-x-8">
          
          {/* 1. Logo va Ijtimoiy tarmoqlar (Rasmda chap tarafda) */}
          <div className="flex flex-col space-y-4">
            <Link to="/" className="text-[22px] font-bold tracking-wider uppercase">
              KVADRAT.KG
            </Link>
            <div className="space-y-4">
              <p className="text-[14px] text-gray-400 font-medium">Наши социальные сети</p>
              <div className="flex gap-3">
                
                <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#BD1306] flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src={icons1} alt="ig" className="w-[18px] h-[18px] invert" />
                </a>
                {/* WhatsApp */}
                <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#BD1306] flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src={icons2} alt="wa" className="w-[18px] h-[18px] invert" />
                </a>
                {/* Telegram */}
                <a href="#" className="w-[34px] h-[34px] rounded-full bg-[#BD1306] flex items-center justify-center hover:opacity-80 transition-opacity">
                  <img src={icons3} alt="tg" className="w-[18px] h-[18px] invert" />
                </a>
              </div>
            </div>
          </div>

          {/* 2 & 3. Linklar bo'limi (Rasmda o'rtadagi 2 ustun) */}
          <div className="grid grid-cols-2 lg:col-span-2 gap-4 lg:gap-8 ml-30 mt-6 text-[15px]">
            {/* Ustun 1 */}
            <div className="flex flex-col space-y-5">
              <Link to="/apartments" className="text-gray-300 hover:text-white transition-colors">Квартиры</Link>
              <Link to="/sales-office" className="text-gray-300 hover:text-white transition-colors">Офис продаж</Link>
              <Link to="/mortgage" className="text-gray-300 hover:text-white transition-colors">Ипотека</Link>
              <Link to="/investments" className="text-gray-300 hover:text-white transition-colors">Инвестиции</Link>
            </div>
            {/* Ustun 2 */}
            <div className="flex flex-col space-y-5">
              <Link to="/builders" className="text-gray-300 hover:text-white transition-colors">Застройщики</Link>
              <Link to="/promo" className="text-gray-300 hover:text-white transition-colors">Акции</Link>
              <Link to="/contacts" className="text-gray-300 hover:text-white transition-colors">Контакты</Link>
              <Link to="/complexes" className="text-gray-300 hover:text-white transition-colors">Жилые комплексы</Link>
            </div>
          </div>

          {/* 4. Kontaktlar (Rasmda o'ng tarafda) */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-[16px] font-semibold uppercase tracking-wide text-white lg:mb-2">Контакты</h4>
            <div className="space-y-5">
              {/* Telefon */}
              <a href="tel:+996400567455" className="flex items-center gap-4 group">
                <div className="w-[38px] h-[38px] rounded-full  flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <img src={icons4} alt="tel" className=" " />
                </div>
                <span className="text-[15px] text-gray-300 group-hover:text-white transition-colors">+996 400 567 455</span>
              </a>
              {/* Email */}
              <a href="mailto:apartm_@gmail.com" className="flex items-center gap-4 group">
                <div className="w-[38px] h-[38px] rounded-full  flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <img src={icons5} alt="mail" className=" " />
                </div>
                <span className="text-[15px] text-gray-300 group-hover:text-white transition-colors">apartm_@gmail.com</span>
              </a>
              {/* Manzil */}
              <div className="flex items-center gap-4">
                <div className="w-[38px] h-[38px] rounded-full  flex items-center justify-center flex-shrink-0">
                  <img src={icons6} alt="loc" className="" />
                </div>
                <span className="text-[15px] text-gray-300">г.Бишкек ул.45 Мира</span>
              </div>
            </div>
          </div>

        </div>

        {/* Mualliflik huquqi (Pastki chiziqdan keyin) */}
        <div className="mt-20 pt-8  flex flex-col lg:flex-row justify-between items-center gap-4 text-[13px] text-gray-500">
          
          <div className="flex gap-6">

                      </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer