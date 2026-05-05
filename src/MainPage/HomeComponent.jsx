import logo from "../Files/logo-restau.png";
import restaurantImage from "../Files/restaurantImage.jpg";
import {useEffect, useState} from "react";
import { useInView } from 'react-intersection-observer';
import { Bars3Icon, XMarkIcon ,PhoneIcon } from '@heroicons/react/24/outline';
import { PHONE_NUMBER} from '../constants';

export default function HomeComponent(){
    const tabs = ["Accueil", "A propos", "Menu","Gallerie", "Contact"];
    const [fadeIn, setFadeIn] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            setFadeIn(true);
        }
    }, [inView]);
    return(
        <section id="Accueil">
            <div>
                <div
                    className="h-16 flex flex-row justify-between fixed top-0 w-full z-20 bg-black bg-opacity-75 border-b-2 border-gray-700">
                    <a href="/" className="w-16 ml-8 lg:ml-16">
                        <img src={logo} className=" z-10" alt="logo restaurant"/>
                    </a>
                    <div className="lg:hidden flex items-center px-4 z-10 flex-1 justify-end mr-8">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white focus:outline-none"
                            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                        >
                            {isOpen ? <XMarkIcon className="w-6 h-6" color="white"/> :
                                <Bars3Icon className="w-6 h-6" color="white"/>}
                        </button>
                    </div>
                    <ul className="hidden lg:flex font-semibold flex-row text-white-1050 z-10 lg:flex-1 lg:justify-end">
                        {tabs.map((tab) => (
                            <nav key={tab}>
                                <li className="h-full w-32 flex text-xl items-center justify-center hover:text-orange-1050">
                                    <a href={`#${tab}`} className="hover:cursor-pointer"> {tab} </a>
                                </li>
                            </nav>
                        ))}
                    </ul>

                    <a href={`tel:${PHONE_NUMBER}`}
                       className="lg:flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl hidden mr-16 no-underline">
                        <PhoneIcon color="white" className="w-6 mr-2 ml-4"/>
                        <span className="mr-4 text-lg font-medium">Nous contacter</span>
                    </a>
                </div>

                {isOpen && (
                    <div className="lg:hidden fixed top-16 left-0 w-full bg-black bg-opacity-75 z-20">
                        <ul className="flex flex-col items-center">
                            {tabs.map((tab) => (
                                <nav key={tab}>
                                    <li className="w-full text-center py-2 border-b border-gray-700 mb-2">
                                        <a href={`#${tab}`} className="text-white-1050 text-xl hover:text-orange-1050"
                                           onClick={() => setIsOpen(false)}>
                                            {tab}
                                        </a>
                                    </li>
                                </nav>
                            ))}
                        </ul>
                        <a href={`tel:${PHONE_NUMBER}`} className="flex flex-row text-white-1050 bg-orange-1050 my-4 w-56 p-1 rounded-3xl m-auto">
                            <PhoneIcon color="white" className="w-6 mr-2 ml-4"/>
                            <h1 className="mr-4 text-lg font-medium ">Nous contacter</h1>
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
                <div ref={ref} className={`ml-8 z-10 ${fadeIn ? 'animate-fade-in' : ''}`}>
                    <h1 className="text-white-1050 text-left text-4xl sm:text-6xl font-bold">Bienvenue au
                        <span className="text-orange-1050"> Shanghai </span>
                    </h1>
                    <h2 className="mt-2 text-white-1050 text-left text-xl sm:text-2xl font-bold">Tradition culinaire chinoise,
                        simplement délicieuse.</h2>
                </div>
            </div>
        </section>
    )
}