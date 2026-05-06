import logo from "../Files/logo-restau.png";
import {PhoneIcon, ChevronLeftIcon} from "@heroicons/react/24/outline/index.js";
import {useNavigate} from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { useMenuData } from '../hooks/useMenuData';
import ContactSection from '../MainPage/ContactSection';
import { PHONE_NUMBER } from '../constants';

export default function TakeawayMenuPage(){
    const navigate = useNavigate()
    const menuData = useMenuData('onsite')
    return(
        <>
            <div
                className="h-16 flex flex-row justify-between fixed top-0 w-full z-20 bg-black bg-opacity-75 border-b-2 border-gray-700">
                <div className="w-16 p-2 sm:w-48">
                    <ChevronLeftIcon className="h-12 sm:h-full mr-2" color={"white"} onClick={() => navigate(-1)}/>
                </div>
                <a href="/" className="w-16">
                    <img src={logo} className="z-10" alt="logo restaurant"/>
                </a>
                <a href={`tel:${PHONE_NUMBER}`}
                   className="flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl mr-4 sm:mr-16 no-underline">
                    <PhoneIcon color="white" className="w-6 mr-2 ml-4"/>
                    <h1 className="mr-4 text-lg font-medium">Commander</h1>
                </a>
            </div>
            <div className="bg-gray-2000 text-orange-1050 h-fit px-6 sm:px-20 lg:px-28 pt-32 pb-20">
                <div className="mb-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">MENU</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Notre menu à emporter</h1>
                </div>
                <ResponsiveMasonry columnsCountBreakPoints={{1400: 3, 1000: 2, 100: 1}}>
                    <Masonry>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-20"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Potages</h1>
                                <div className="border-t border-gray-400 w-20"></div>
                            </div>
                            <ul>
                                {menuData.Soups.map((soup) => {
                                    return (
                                        <li key={soup.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{soup.number}</h1>
                                            <h1 className="flex-1">{soup.name}</h1>
                                            <h1 className="text-orange-1050">{soup.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-20"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Entrées</h1>
                                <div className="border-t border-gray-400 w-20"></div>
                            </div>
                            <ul>
                                {menuData.Starter.map((starter) => {
                                    return (
                                        <li key={starter.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{starter.number}</h1>
                                            <h1 className="flex-1">{starter.name}</h1>
                                            <h1 className="text-orange-1050">{starter.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Plats de crustacés</h1>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainShellFish.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{dish.number}</h1>
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Plats de volaille</h1>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainPoultry.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{dish.number}</h1>
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Plats de viande</h1>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainMeat.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{dish.number}</h1>
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Plats de riz et
                                    nouilles</h1>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                {menuData.MainRiceAndNoodle.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="mr-2">{dish.number}</h1>
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-10"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Suppléments</h1>
                                <div className="border-t border-gray-400 w-10"></div>
                            </div>
                            <ul>
                                <h1 className="text-white-1050 mb-4 font-bold text-center"> Tous nos plats sont
                                    accompagnés de riz blanc, si vous souhaitez remplacer celui-ci par un autre, un
                                    supplément sera ajouté.</h1>
                                {menuData.Extra.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    </Masonry>
                </ResponsiveMasonry>
            </div>
            <ContactSection />
        </>
    )
}