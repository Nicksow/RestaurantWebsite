import logo from "../Files/logo-restau.png";
import {PhoneIcon, ChevronLeftIcon} from "@heroicons/react/24/outline/index.js";
import {useNavigate} from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import data from '../Files/data.json';
import facebookLogo from "../Files/facebook_logo.png";

export default function OnSiteMenuPage(){
    const phoneNumber ="+32 69 58 14 88";
    const navigate = useNavigate()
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
                <a href={`tel:${phoneNumber}`}
                   className="flex flex-row text-white-1050 bg-orange-1050 m-3 p-1 rounded-3xl mr-4 sm:mr-16 no-underline">
                    <PhoneIcon color="white" className="w-6 mr-2 ml-4"/>
                    <h1 className="mr-4 text-lg font-medium">Nous contacter</h1>
                </a>
            </div>
            <div className="bg-gray-2000 text-orange-1050 h-fit px-6 sm:px-20 lg:px-28 pt-32 pb-20">
                <div className="mb-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">MENU</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Notre menu sur place</h1>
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
                                {data.OnSiteMenu.Soups.map((soup) => {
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
                                {data.OnSiteMenu.Starter.map((starter) => {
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
                                {data.OnSiteMenu.MainShellFish.map((dish) => {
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
                                {data.OnSiteMenu.MainPoultry.map((dish) => {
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
                                {data.OnSiteMenu.MainMeat.map((dish) => {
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
                                {data.OnSiteMenu.MainRiceAndNoodle.map((dish) => {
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
                                {data.OnSiteMenu.Extra.map((dish) => {
                                    return (
                                        <li key={dish.number} className="text-white-1050 flex flex-row mb-2">
                                            <h1 className="flex-1">{dish.name}</h1>
                                            <h1 className="text-orange-1050">{dish.price}</h1>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-12"></div>
                                <div className="flex flex-col">
                                    <h1 className="text-center font-mermaid text-2xl items-center">Menu 34€/pers</h1>
                                    <h1 className="text-center font-mermaid text-2xl items-center">min 2 pers</h1>
                                </div>
                                <div className="border-t border-gray-400 w-12"></div>
                            </div>
                            <ul>
                                <li key={data.OnSiteMenu.Menu34.price}
                                    className="text-white-1050 flex flex-col mb-2 text-center">
                                    <h1 className="flex-1 mb-2 text-xl font-bold">Sans potage
                                        : {data.OnSiteMenu.Menu34.NoPotage}</h1>
                                    <h1 className="flex-1 mb-2 text-xl font-bold">Juste la table de riz
                                        : {data.OnSiteMenu.Menu34.NoPotageAndStarter}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Potage</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu34.Potage}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Entrée</h1>
                                    {data.OnSiteMenu.Menu34.Starter.map((dish) => {
                                        return (
                                            <h1 key={dish} className="flex-1 mb-2">{dish}</h1>
                                        )
                                    })}
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Plat</h1>
                                    {data.OnSiteMenu.Menu34.Main.map((dish) => {
                                        return (
                                            <h1 key={dish} className="flex-1 mb-2">{dish}</h1>
                                        )
                                    })}
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Dessert</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu34.Dessert}</h1>
                                </li>
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-16"></div>
                                <h1 className="text-center font-mermaid text-2xl items-center">Menu 25€</h1>
                                <div className="border-t border-gray-400 w-16"></div>
                            </div>
                            <ul>
                                <li key={data.OnSiteMenu.Menu25.price}
                                    className="text-white-1050 flex flex-col mb-2 text-center">
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Potage</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Potage}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Entrée</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Starter}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Plat</h1>
                                    {data.OnSiteMenu.Menu25.Main.map((dish) => {
                                        return (
                                            <h1 key={dish} className="flex-1 mb-2">{dish}</h1>
                                        )
                                    })}
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Dessert</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Dessert}</h1>
                                </li>
                            </ul>
                        </div>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-6"></div>
                                <div className="flex flex-col">
                                    <h1 className="text-center font-mermaid text-2xl items-center">Fondue Chinoise </h1>
                                    <h1 className="text-center font-mermaid text-2xl items-center">39€/pers - min 2
                                        pers</h1>
                                </div>
                                <div className="border-t border-gray-400 w-6"></div>
                            </div>
                            <ul>
                                <li key={data.OnSiteMenu.Menu39.price}
                                    className="text-white-1050 flex flex-col mb-2 text-center">
                                    <h1 className="flex-1 mb-2 text-xl font-bold">{data.OnSiteMenu.Menu39.Note}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Entrée</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu39.Starter}</h1>
                                    <h1 className="flex-1 my-2 text-xl font-mermaid">Plat</h1>
                                    <h1 className="flex-1 mb-2">{data.OnSiteMenu.Menu39.Main}</h1>
                                    <h1 className="flex-1 mb-2 text-xl font-bold">Veuillez réserver à l'avance</h1>
                                </li>
                            </ul>
                        </div>
                    </Masonry>
                </ResponsiveMasonry>
            </div>
            <div className="p-6 sm:p-12 h-1000 lg:h-700 bg-gray-1150 scroll-mt-16">
                <div className="ml-6 sm:ml-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">CONTACT</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Nous contacter</h1>
                </div>
                <div className="flex flex-col-reverse lg:flex-row">
                    <div className="flex-1 content-center p-4">
                        <a href="https://www.facebook.com/p/Restaurant-Chinois-Shang-Hai-100054663884710/?locale=fr_FR"
                           className="m-4">
                            <img src={facebookLogo} alt="FacebookLogo"/>
                        </a>

                        {/* eslint-disable-next-line react/no-unescaped-entities */}
                        <h1 className="text-2xl font-bold text-orange-1050 mb-8">Heures d'ouverture</h1>
                        {data.OpenHour.map((data) => {
                            return (
                                <div className="flex flex-row mb-4 border-b border-white-1000" key={data.day}>
                                    <h1 className="text-sm sm:text-xl text-white-1050 flex-1">{data.day}</h1>
                                    <h1 className="text-sm sm:text-xl text-white-1050">{data.hour}</h1>
                                </div>
                            )
                        })}

                    </div>
                    <div className="flex flex-col flex-1 m-8 h-300 lg:h-500">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-orange-1050 mb-4">Où nous trouver</h1>
                            <h1 className="text-xl text-white-1050">Chaussée de Lannoy 28, 7503 Tournai</h1>
                            <a href={`tel:${phoneNumber}`}
                               className="text-xl text-white-1050 border-b-2 hover:text-blue-500 hover:border-blue-600">+32
                                069 58 14 88</a>

                        </div>
                        <div className="lg:relative flex-1">
                            <iframe className="lg:absolute flex-1 inset-0 w-full h-full rounded-2xl"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4018.405043583317!2d3.3595970810917213!3d50.61900921479938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2df91f461247d%3A0xef8ac910d13ef693!2sChau.%20de%20Lannoy%2028%2C%207503%20Tournai!5e0!3m2!1sfr!2sbe!4v1715611443635!5m2!1sfr!2sbe"
                                    style={{border: 0, height: "100%"}} loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-12 bg-black text-white-1050 text-center content-center">
                <h1>© Restaurant Shanghai - Tous droits réservés</h1>
            </div>
        </>
    )
}