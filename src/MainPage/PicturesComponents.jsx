import { useState, useEffect } from 'react';
import plat_1 from '../Files/plat_1.jpg';
import plat_2 from '../Files/plat_2.jpg';
import plat_3 from '../Files/plat_3.jpg';
import plat_4 from '../Files/plat_4.jpg';


export default function PicturesComponent() {
    const images = [
        plat_1,
        plat_2,
        plat_3,
        plat_4,
        plat_4,
        plat_3,
        plat_2,
        plat_1,
    ];
    const interval = 5000;
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(images.length / 4));
        }, interval);

        return () => clearTimeout(timer);
    }, [currentIndex, images.length, interval]);

    const goToIndex = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className="relative">
            <div className="h-72 bg-amber-700 relative overflow-hidden">
                <div className="flex transition-transform duration-500 ease-in-out transform"
                     style={{transform: `translateX(-${currentIndex * 100}%)`}}>
                    {images.map((image, index) => (
                        <div key={index} className="w-1/4 flex-shrink-0">
                            <img src={image} alt={`Image ${index + 1}`} className="w-full h-full object-cover"/>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                {Array.from({length: Math.ceil(images.length / 4)}, (_, i) => (
                    <button
                        key={i}
                        className={`w-4 h-4 rounded-full mx-1 focus:outline-none ${currentIndex === i ? 'bg-white' : 'bg-gray-400'}`}
                        onClick={() => goToIndex(i)}
                    ></button>
                ))}
            </div>
            <button
                className="absolute top-1/2 transform -translate-y-1/2 left-2 bg-white rounded-full p-2 focus:outline-none"
                onClick={() => goToIndex((currentIndex - 1 + Math.ceil(images.length / 4)) % Math.ceil(images.length / 4))}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/>
                </svg>
            </button>
            <button
                className="absolute top-1/2 transform -translate-y-1/2 right-2 bg-white rounded-full p-2 focus:outline-none"
                onClick={() => goToIndex((currentIndex + 1) % Math.ceil(images.length / 4))}
            >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/>
                </svg>
            </button>
        </div>
    );
}
