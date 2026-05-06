import logo from "../Files/logo-restau.png";
import { PhoneIcon, ChevronLeftIcon } from "@heroicons/react/24/outline/index.js";
import { useNavigate } from "react-router-dom";
import { useMenuData } from '../hooks/useMenuData';
import ContactSection from '../MainPage/ContactSection';
import { PHONE_NUMBER } from '../constants';

export default function NewYearMenuPage() {
    const navigate = useNavigate();
    const menuData = useMenuData('newyear');
    return (
        <>
            <div className="h-16 flex flex-row justify-between fixed top-0 w-full z-20 bg-black bg-opacity-75 border-b-2 border-gray-700">
                <div className="w-16 p-2 sm:w-48">
                    <ChevronLeftIcon className="h-12 sm:h-full mr-2" color="white" onClick={() => navigate(-1)} />
                </div>
                <a href="/" className="w-16">
                    <img src={logo} className="z-10" alt="logo restaurant" />
                </a>
                <a href={`tel:${PHONE_NUMBER}`}
                   className="flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl mr-4 sm:mr-16 no-underline">
                    <PhoneIcon color="white" className="w-6 mr-2 ml-4" />
                    <span className="mr-4 text-lg font-medium">Nous contacter</span>
                </a>
            </div>
            <div className="bg-gray-2000 text-orange-1050 h-fit px-6 sm:px-20 lg:px-28 pt-32 pb-20">
                <div className="mb-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <p className="text-sm font-semibold text-gray-400">MENU</p>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Nouvel An 2026</h1>
                </div>
                <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                    <div className="flex items-center space-x-4 justify-center mb-4">
                        <div className="border-t border-gray-400 w-12"></div>
                        <div className="flex flex-col">
                            <h2 className="text-center font-mermaid text-2xl">Menu {menuData.pricePerPerson}€/pers</h2>
                            <p className="text-center font-mermaid text-2xl">min 2 pers</p>
                        </div>
                        <div className="border-t border-gray-400 w-12"></div>
                    </div>
                    <ul>
                        <li className="text-white-1050 flex flex-col mb-2 text-center">
                            <p className="flex-1 mb-2">{menuData.aperitif}</p>
                            <p className="flex-1 my-2 text-xl font-mermaid">Entrée n°1</p>
                            <p className="flex-1 mb-2">
                                &quot;{menuData.firstCourse.name}&quot;
                                <br />
                                <span className="text-xs font-normal">{menuData.firstCourse.description}</span>
                            </p>
                            <p className="flex-1 my-2 text-xl font-mermaid">Entrée n°2</p>
                            <p className="flex-1 mb-2">
                                &quot;{menuData.secondCourse.name}&quot;
                                <br />
                                <span className="text-xs font-normal">{menuData.secondCourse.description}</span>
                            </p>
                            <p className="flex-1 my-2 text-xl font-mermaid">Plat n°1</p>
                            <p className="flex-1 mb-2">{menuData.thirdCourse}</p>
                            <p className="flex-1 my-2 text-xl font-mermaid">Plat n°2</p>
                            <p className="flex-1 mb-2">{menuData.fourthCourse}</p>
                            <p className="flex-1 my-2 text-xl font-mermaid">Dessert</p>
                            <p className="flex-1 mb-2">{menuData.dessert}</p>
                        </li>
                        <p className="text-center mb-2 text-xl font-bold">Veuillez réserver à l&apos;avance.</p>
                    </ul>
                </div>
            </div>
            <ContactSection />
        </>
    );
}
