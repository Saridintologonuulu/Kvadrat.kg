import React, { useState } from 'react';

// Komponentlarni import qilamiz
import Banner from '../banner/Banner.jsx';
import Services from '../../Components/services/Services.jsx';
import CategoryHeader from '../../Components/cart/CategoryHeader.jsx';
import KvartCart from '../../Components/cart/KvartCart.jsx';
import AdvantageSection from '../../Components/Section/AdvantageSection.jsx';
import Faq from '../../Components/Faq/Faq.jsx';
import Reviews from '../../Components/Reviews/Reviews.jsx';
// Rasmlarni import qilamiz (Yo'llarni o'zingniki bilan tekshirib ol)
import cartImg from '../img/квартриа.png';

function Home() {
    // 1. Ma'lumotlar bazasi (Mock Data)
    const propertyData = [
        {
            id: 1,
            title: "3 - комнатная квартира на улице Киевская 30",
            area: "77.3",
            price: "12млн",
            images: [cartImg, cartImg, cartImg, cartImg, cartImg],
            category: "apartments"
        },
        {
            id: 2,
            title: "Премиум пентхаус в центре города",
            area: "120.5",
            price: "25млн",
            images: [cartImg, cartImg, cartImg],
            category: "houses"
        },
        {
            id: 3,
            title: "Уютная студия для молодых семей",
            area: "42.0",
            price: "5.5млн",
            images: [cartImg, cartImg, cartImg, cartImg],
            category: "apartments"
        },
        {
            id: 4,
            title: "Коммерческое помещение под офис",
            area: "200.0",
            price: "40млн",
            images: [cartImg, cartImg],
            category: "commercial"
        },
        // Yana uylar qo'shish mumkin...
    ];

    // 2. Filtrlash holati (State)
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Filtrlash mantiqi
    const filteredProperties = selectedCategory === 'all' 
        ? propertyData 
        : propertyData.filter(item => item.category === selectedCategory);

    return (
        /* 1. Asosiy konteyner - qora fon va butun ekran bo'yi */
        <div className="bg-[#0A0A0A] min-h-screen overflow-x-hidden font-sans">
            
            {/* Banner qismi (Sening koding) */}
            <Banner />

            {/* Xizmatlarimiz (Nashi uslugi) */}
            <Services />

            {/* Kategoriya va Sarlavha (Biz yozgan Dropdown qismi) */}
            {/* Bu yerga setSelectedCategory funksiyasini uzatsak, dropdown ishlaganda kartochkalar ham o'zgaradi */}
            <CategoryHeader onCategoryChange={setSelectedCategory} />

            {/* Kvartiralar Gridi */}
            <main className="max-w-[1200px] mx-auto py-10 px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProperties.length > 0 ? (
                        filteredProperties.map((house) => (
                            <KvartCart key={house.id} property={house} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <p className="text-gray-500 text-lg">В этой категории пока нет предложений.</p>
                        </div>
                    )}
                </div>
            </main>

            <AdvantageSection />
            <Faq />
            <Reviews />

        </div>
    );
}

export default Home;