import logo from "../Files/logo-restau.png";
import restaurantImage from "../Files/restaurantImage.jpg";
import { useState } from "react";
import { useInView } from 'react-intersection-observer';
import { Bars3Icon, XMarkIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { PHONE_NUMBER } from '../constants';

export default function HomeComponent() {
    const tabs = ["Accueil", "A propos", "Menu", "Gallerie", "Contact"];
    const [isOpen, setIsOpen] = useState(false);
    const { ref, inView: fadeIn } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="Accueil">
            <div>
                <div className="h-16 flex flex-row justify-between fixed top-0 w-full z-20 bg-black bg-opacity-75 border-b-2 border-gray-700">
                    <a href="/" className="w-16 ml-8 lg:ml-16 flex items-center">
                        <img src={logo} className="z-10" alt="logo restaurant" />
                    </a>
                    <div className="lg:hidden flex items-center px-4 z-10 flex-1 justify-end mr-8">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white focus:outline-none"
                            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                        >
                            {isOpen
                                ? <XMarkIcon className="w-6 h-6" color="white" />
                                : <Bars3Icon className="w-6 h-6" color="white" />}
                        </button>
                    </div>
                    <nav className="hidden lg:flex font-semibold text-white-1050 z-10 flex-1 justify-end">
                        <ul className="flex flex-row">
                            {tabs.map((tab) => (
                                <li key={tab} className="h-16 w-32 flex text-xl items-center justify-center hover:text-orange-1050 transition-colors duration-200">
                                    <a href={`#${tab}`}>{tab}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <a href={`tel:${PHONE_NUMBER}`}
                        className="lg:flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl hidden mr-16 no-underline items-center">
                        <PhoneIcon color="white" className="w-6 mr-2 ml-4" />
                        <span className="mr-4 text-lg font-medium">Nous contacter</span>
                    </a>
                </div>

                {isOpen && (
                    <div className="lg:hidden fixed top-16 left-0 w-full bg-black bg-opacity-75 z-20 animate-slide-down">
                        <ul className="flex flex-col items-center">
                            {tabs.map((tab) => (
                                <li key={tab} className="w-full text-center py-2 border-b border-gray-700 mb-2">
                                    <a
                                        href={`#${tab}`}
                                        className="text-white-1050 text-xl hover:text-orange-1050 transition-colors duration-200"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {tab}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a href={`tel:${PHONE_NUMBER}`} className="flex flex-row text-white-1050 bg-orange-1050 my-4 w-56 p-1 rounded-3xl m-auto items-center">
                            <PhoneIcon color="white" className="w-6 mr-2 ml-4" />
                            <span className="mr-4 text-lg font-medium">Nous contacter</span>
                        </a>
                    </div>
                )}
            </div>
            <div className="h-screen flex flex-col justify-center relative" style={{
                background: `url(${restaurantImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div
                    ref={ref}
                    className={`ml-8 z-10 transition-all duration-1000 ease-out ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    <h1 className="text-white-1050 text-left text-4xl sm:text-6xl font-bold">
                        Bienvenue au <span className="text-orange-1050">Shanghai</span>
                    </h1>
                    <h2 className="mt-2 text-white-1050 text-left text-xl sm:text-2xl font-bold">
                        Tradition culinaire chinoise, simplement délicieuse.
                    </h2>
                </div>
            </div>
        </section>
    );
}
