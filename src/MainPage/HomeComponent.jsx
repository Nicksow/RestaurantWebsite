import logo from "../Files/logo-restau.png";
import restaurantImage from "../Files/restaurantImage.jpg";
import "../style.css";
import {useEffect, useState} from "react";

export default function HomeComponent(){
    const tabs = ["Accueil", "A propos", "Menu", "Gallerie", "Contact"];
    const [fadeIn, setFadeIn] = useState(false);

    // Fonction pour activer l'animation de fondu
    const handleFadeIn = () => {
        setFadeIn(true);
    };
    useEffect(() => {
        handleFadeIn(); // Appeler la fonction handleFadeIn après le rendu initial
    }, []);
    return(
        <section className="scroll-mt-16" id="Accueil">
            {/*navbar*/}
            <div>
                <div className="h-16 flex flex-row justify-between fixed top-0 z-20">
                    <div className="absolute inset-0 bg-black opacity-75 border-b-2 border-gray-700"></div>
                    <img src={logo} className="float-left px-12 z-10" alt="logo restaurant"/>
                    <ul className="font-semibold flex flex-row text-white-1050 z-10">
                        {tabs.map((tab) => (
                            <nav key={tab}>
                                <li className="h-full w-32 flex text-xl items-center justify-center hover:text-orange-1050">
                                    <a href={`#${tab}`} className="hover:cursor-pointer"> {tab} </a>
                                </li>
                            </nav>
                        ))}
                    </ul>
                </div>
            </div>

            {/*background*/}
            <div className="h-screen flex flex-col justify-center relative" style={{
                background: `url(${restaurantImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className={`ml-8 z-10 ${fadeIn ? 'fade-in' : ''}`} onAnimationEnd={() => setFadeIn(false)}>
                    <h1 className="text-white-1050 text-left text-6xl font-bold">Bienvenue au
                        <span className="text-orange-1050"> Shanghai </span>
                    </h1>
                    <h2 className="mt-2 text-white-1050 text-left text-2xl font-bold">Tradition culinaire chinoise, simplement délicieuse. </h2>
                </div>
            </div>
        </section>
    )
}