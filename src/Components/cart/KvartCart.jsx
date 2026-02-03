import { useState } from 'react';

// property - bu Home'dan keladigan bitta uyning ma'lumotlari
function KvartCart({ property }) {
    const [currentImg, setCurrentImg] = useState(0);

    const nextImg = (e) => {
        e.stopPropagation(); // Kartochka bosilib ketmasligi uchun
        setCurrentImg((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
    };

    const prevImg = (e) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
    };

    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-lg flex flex-col group border border-gray-100">
            {/* Rasm Slider Qismi */}
            <div className="relative h-48 overflow-hidden cursor-pointer">
                <img
                    src={property.images[currentImg]}
                    alt={property.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />

                {/* Navigatsiya tugmalari */}
                <div className="absolute inset-0 flex justify-between items-center px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={prevImg} className="bg-black/50 text-white w-7 h-7 flex items-center justify-center rounded-full hover:bg-black">❮</button>
                    <button onClick={nextImg} className="bg-black/50 text-white w-7 h-7 flex items-center justify-center rounded-full hover:bg-black">❯</button>
                </div>

                {/* Nuqtalar */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {property.images.map((_, index) => (
                        <div
                            key={index}
                            className={`h-1 rounded-full transition-all ${index === currentImg ? 'bg-red-600 w-3' : 'bg-white/50 w-1'}`}
                        />
                    ))}
                </div>
            </div>

            {/* Ma'lumotlar qismi */}
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-[14px] font-bold text-gray-800 leading-tight h-10 line-clamp-2">
                    {property.title}
                </h3>
                <p className="text-gray-500 text-[11px] mt-2 italic font-medium">Площадь: {property.area} м²</p>

                <div className="mt-auto pt-4 flex justify-between items-end">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-medium uppercase leading-none">Цена</span>
                        <span className="text-[16px] font-black text-gray-900">${property.price}</span>
                    </div>
                    <button className="bg-[#E92B43] text-white px-4 py-2 rounded-lg text-[12px] font-bold hover:bg-[#c92236] transition-colors">
                        Подробнее
                    </button>
                </div>
            </div>
        </div>
    );
}

export default KvartCart;