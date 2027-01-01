import logo from "../Files/logo-restau.png";
import { PhoneIcon, ChevronLeftIcon } from "@heroicons/react/24/outline/index.js";
import { useNavigate } from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { useMenuData } from '../hooks/useMenuData';
import ContactSection from '../MainPage/ContactSection';
import { PHONE_NUMBER } from '../constants';

export default function OnSiteMenuPage() {
    const navigate = useNavigate();
    const menuData = useMenuData('onsite');

    return (
        <>
            <div className="h-16 flex flex-row justify-between fixed top-0 w-full z-20 bg-black bg-opacity-75 border-b-2 border-gray-700">
                <div className="w-16 p-2 sm:w-48">
                    <button
                        onClick={() => navigate(-1)}
                        aria-label="Retour"
                        className="h-full flex items-center bg-transparent border-none cursor-pointer"
                    >
                        <ChevronLeftIcon className="h-10 sm:h-full" color="white" />
                    </button>
                </div>
                <a href="/" className="w-16 flex items-center">
                    <img src={logo} className="z-10" alt="logo restaurant" />
                </a>
                <a href={`tel:${PHONE_NUMBER}`}
                    className="flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl mr-4 sm:mr-16 no-underline items-center">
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
                    <h1 className="font-mermaid text-5xl text-orange-1050">Notre menu sur place</h1>
                </div>
                <ResponsiveMasonry columnsCountBreakPoints={{ 1400: 3, 1000: 2, 100: 1 }}>
                    <Masonry>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-20"></div>
                                <h2 className="text-center font-mermaid text-2xl">Potages</h2>
                                <div className="border-t border-gray-400 w-20"></div>
                            </div>
                            <ul>
                                {menuData.Soups.map((soup) => (
                                    <li key={soup.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{soup.number}</span>
                                        <span className="flex-1">{soup.name}</span>
                                        <span className="text-orange-1050">{soup.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-20"></div>
                                <h2 className="text-center font-mermaid text-2xl">Entrées</h2>
                                <div className="border-t border-gray-400 w-20"></div>
                            </div>
                            <ul>
                                {menuData.Starter.map((starter) => (
                                    <li key={starter.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{starter.number}</span>
                                        <span className="flex-1">{starter.name}</span>
                                        <span className="text-orange-1050">{starter.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h2 className="text-center font-mermaid text-2xl">Plats de crustacés</h2>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainShellFish.map((dish) => (
                                    <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{dish.number}</span>
                                        <span className="flex-1">{dish.name}</span>
                                        <span className="text-orange-1050">{dish.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h2 className="text-center font-mermaid text-2xl">Plats de volaille</h2>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainPoultry.map((dish) => (
                                    <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{dish.number}</span>
                                        <span className="flex-1">{dish.name}</span>
                                        <span className="text-orange-1050">{dish.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h2 className="text-center font-mermaid text-2xl">Plats de viande</h2>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainMeat.map((dish) => (
                                    <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{dish.number}</span>
                                        <span className="flex-1">{dish.name}</span>
                                        <span className="text-orange-1050">{dish.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h2 className="text-center font-mermaid text-2xl">Plats de riz et nouilles</h2>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainRiceAndNoodle.map((dish) => (
                                    <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                        <span className="mr-2">{dish.number}</span>
                                        <span className="flex-1">{dish.name}</span>
                                        <span className="text-orange-1050">{dish.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h2 className="text-center font-mermaid text-2xl">Suppléments</h2>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <p className="text-white-1050 mb-4 font-bold text-center">
                                Tous nos plats sont accompagnés de riz blanc, si vous souhaitez remplacer celui-ci par un autre, un supplément sera ajouté.
                            </p>
                            <ul>
                                {menuData.Extra.map((dish) => (
                                    <li key={dish.name} className="text-white-1050 flex flex-row mb-2">
                                        <span className="flex-1">{dish.name}</span>
                                        <span className="text-orange-1050">{dish.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-12"></div>
                                <div className="flex flex-col">
                                    <h2 className="text-center font-mermaid text-2xl">Menu 34€/pers</h2>
                                    <p className="text-center font-mermaid text-lg">min 2 pers</p>
                                </div>
                                <div className="border-t border-gray-400 w-12"></div>
                            </div>
                            <div className="text-white-1050 flex flex-col mb-2 text-center">
                                <p className="mb-2 text-xl font-bold">Sans potage : {menuData.Menu34.NoPotage}</p>
                                <p className="mb-2 text-xl font-bold">Juste la table de riz : {menuData.Menu34.NoPotageAndStarter}</p>
                                <p className="my-2 text-xl font-mermaid">Potage</p>
                                <p className="mb-2">{menuData.Menu34.Potage}</p>
                                <p className="my-2 text-xl font-mermaid">Entrée</p>
                                {menuData.Menu34.Starter.map((dish) => (
                                    <p key={dish} className="mb-2">{dish}</p>
                                ))}
                                <p className="my-2 text-xl font-mermaid">Plat</p>
                                {menuData.Menu34.Main.map((dish) => (
                                    <p key={dish} className="mb-2">{dish}</p>
                                ))}
                                <p className="my-2 text-xl font-mermaid">Dessert</p>
                                <p className="mb-2">{menuData.Menu34.Dessert}</p>
                            </div>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-16"></div>
                                <h2 className="text-center font-mermaid text-2xl">Menu 25€</h2>
                                <div className="border-t border-gray-400 w-16"></div>
                            </div>
                            <div className="text-white-1050 flex flex-col mb-2 text-center">
                                <p className="my-2 text-xl font-mermaid">Potage</p>
                                <p className="mb-2">{menuData.Menu25.Potage}</p>
                                <p className="my-2 text-xl font-mermaid">Entrée</p>
                                <p className="mb-2">{menuData.Menu25.Starter}</p>
                                <p className="my-2 text-xl font-mermaid">Plat</p>
                                {menuData.Menu25.Main.map((dish) => (
                                    <p key={dish} className="mb-2">{dish}</p>
                                ))}
                                <p className="my-2 text-xl font-mermaid">Dessert</p>
                                <p className="mb-2">{menuData.Menu25.Dessert}</p>
                            </div>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-6"></div>
                                <div className="flex flex-col">
                                    <h2 className="text-center font-mermaid text-2xl">Fondue Chinoise</h2>
                                    <p className="text-center font-mermaid text-lg">39€/pers - min 2 pers</p>
                                </div>
                                <div className="border-t border-gray-400 w-6"></div>
                            </div>
                            <div className="text-white-1050 flex flex-col mb-2 text-center">
                                <p className="mb-2 text-xl font-bold">{menuData.Menu39.Note}</p>
                                <p className="my-2 text-xl font-mermaid">Entrée</p>
                                <p className="mb-2">{menuData.Menu39.Starter}</p>
                                <p className="my-2 text-xl font-mermaid">Plat</p>
                                <p className="mb-2">{menuData.Menu39.Main}</p>
                                <p className="mb-2 text-xl font-bold">Veuillez réserver à l&apos;avance</p>
                            </div>
                        </div>
                    </Masonry>
                </ResponsiveMasonry>
            </div>
            <ContactSection />
        </>
    );
}
