import logo from "../Files/logo-restau.png";
import { PhoneIcon, ChevronLeftIcon } from "@heroicons/react/24/outline/index.js";
import { useNavigate } from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import data from '../Files/data.json';
import ContactSection from '../MainPage/ContactSection';
import { PHONE_NUMBER } from '../constants';

function MenuItem({ item }) {
    return (
        <li className="text-white-1050 flex flex-row mb-2">
            {item.number && <span className="mr-2">{item.number}</span>}
            <span className="flex-1">{item.name}</span>
            <span className="text-orange-1050">{item.price}</span>
        </li>
    );
}

function MenuCard({ title, lineWidth = "w-10", children }) {
    return (
        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
            <div className="flex items-center space-x-4 justify-center mb-4">
                <div className={`border-t border-gray-400 ${lineWidth}`}></div>
                <h2 className="text-center font-mermaid text-2xl">{title}</h2>
                <div className={`border-t border-gray-400 ${lineWidth}`}></div>
            </div>
            <ul>{children}</ul>
        </div>
    );
}

export default function OnSiteMenuPage() {
    const navigate = useNavigate();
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
                    <h1 className="font-mermaid text-5xl text-orange-1050">Notre menu sur place</h1>
                </div>
                <ResponsiveMasonry columnsCountBreakPoints={{ 1400: 3, 1000: 2, 100: 1 }}>
                    <Masonry>
                        <MenuCard title="Potages" lineWidth="w-20">
                            {data.OnSiteMenu.Soups.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Entrées" lineWidth="w-20">
                            {data.OnSiteMenu.Starter.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Plats de crustacés">
                            {data.OnSiteMenu.MainShellFish.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Plats de volaille">
                            {data.OnSiteMenu.MainPoultry.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Plats de viande">
                            {data.OnSiteMenu.MainMeat.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Plats de riz et nouilles">
                            {data.OnSiteMenu.MainRiceAndNoodle.map((item) => <MenuItem key={item.number} item={item} />)}
                        </MenuCard>
                        <MenuCard title="Suppléments">
                            <p className="text-white-1050 mb-4 font-bold text-center">
                                Tous nos plats sont accompagnés de riz blanc, si vous souhaitez remplacer celui-ci par un autre, un supplément sera ajouté.
                            </p>
                            {data.OnSiteMenu.Extra.map((item) => <MenuItem key={item.name} item={item} />)}
                        </MenuCard>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-12"></div>
                                <div className="flex flex-col">
                                    <h2 className="text-center font-mermaid text-2xl">Menu 34€/pers</h2>
                                    <p className="text-center font-mermaid text-2xl">min 2 pers</p>
                                </div>
                                <div className="border-t border-gray-400 w-12"></div>
                            </div>
                            <ul>
                                <li className="text-white-1050 flex flex-col mb-2 text-center">
                                    <p className="flex-1 mb-2 text-xl font-bold">Sans potage : {data.OnSiteMenu.Menu34.NoPotage}</p>
                                    <p className="flex-1 mb-2 text-xl font-bold">Juste la table de riz : {data.OnSiteMenu.Menu34.NoPotageAndStarter}</p>
                                    <p className="flex-1 my-2 text-xl font-mermaid">Potage</p>
                                    <p className="flex-1 mb-2">{data.OnSiteMenu.Menu34.Potage}</p>
                                    <p className="flex-1 my-2 text-xl font-mermaid">Entrée</p>
                                    {data.OnSiteMenu.Menu34.Starter.map((dish) => (
                                        <p key={dish} className="flex-1 mb-2">{dish}</p>
                                    ))}
                                    <p className="flex-1 my-2 text-xl font-mermaid">Plat</p>
                                    {data.OnSiteMenu.Menu34.Main.map((dish) => (
                                        <p key={dish} className="flex-1 mb-2">{dish}</p>
                                    ))}
                                    <p className="flex-1 my-2 text-xl font-mermaid">Dessert</p>
                                    <p className="flex-1 mb-2">{data.OnSiteMenu.Menu34.Dessert}</p>
                                </li>
                            </ul>
                        </div>
                        <MenuCard title="Menu 25€" lineWidth="w-16">
                            <li className="text-white-1050 flex flex-col mb-2 text-center">
                                <p className="flex-1 my-2 text-xl font-mermaid">Potage</p>
                                <p className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Potage}</p>
                                <p className="flex-1 my-2 text-xl font-mermaid">Entrée</p>
                                <p className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Starter}</p>
                                <p className="flex-1 my-2 text-xl font-mermaid">Plat</p>
                                {data.OnSiteMenu.Menu25.Main.map((dish) => (
                                    <p key={dish} className="flex-1 mb-2">{dish}</p>
                                ))}
                                <p className="flex-1 my-2 text-xl font-mermaid">Dessert</p>
                                <p className="flex-1 mb-2">{data.OnSiteMenu.Menu25.Dessert}</p>
                            </li>
                        </MenuCard>
                        <div className="w-full h-fit lg:w-400 bg-gray-1150 border-gray-750 border-4 p-4 mb-4 mx-auto">
                            <div className="flex items-center space-x-4 justify-center mb-4">
                                <div className="border-t border-gray-400 w-6"></div>
                                <div className="flex flex-col">
                                    <h2 className="text-center font-mermaid text-2xl">Fondue Chinoise</h2>
                                    <p className="text-center font-mermaid text-2xl">39€/pers - min 2 pers</p>
                                </div>
                                <div className="border-t border-gray-400 w-6"></div>
                            </div>
                            <ul>
                                <li className="text-white-1050 flex flex-col mb-2 text-center">
                                    <p className="flex-1 mb-2 text-xl font-bold">{data.OnSiteMenu.Menu39.Note}</p>
                                    <p className="flex-1 my-2 text-xl font-mermaid">Entrée</p>
                                    <p className="flex-1 mb-2">{data.OnSiteMenu.Menu39.Starter}</p>
                                    <p className="flex-1 my-2 text-xl font-mermaid">Plat</p>
                                    <p className="flex-1 mb-2">{data.OnSiteMenu.Menu39.Main}</p>
                                    <p className="flex-1 mb-2 text-xl font-bold">Veuillez réserver à l&apos;avance</p>
                                </li>
                            </ul>
                        </div>
                    </Masonry>
                </ResponsiveMasonry>
            </div>
            <ContactSection />
        </>
    );
}
