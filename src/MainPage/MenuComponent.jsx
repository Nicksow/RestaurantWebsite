import { Button } from "@material-tailwind/react";
import takeaway from "../Files/takeaway.jpeg";
import restaurantImage3 from "../Files/restaurantImage3.jpg";
import { Link } from "react-router-dom";
import { useInView } from 'react-intersection-observer';

export default function MenuComponent() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

    return (
        <section className="p-6 sm:p-12 bg-gray-2000 text-white-1050 scroll-mt-16" id="Menu">
            <div
                ref={ref}
                className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
                <div className="ml-6 sm:ml-12 mb-8">
                    <div className="mb-2 flex items-center space-x-4">
                        <p className="text-sm font-semibold text-gray-400">MENU</p>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h2 className="font-mermaid text-5xl text-orange-1050">Découvrez nos menus</h2>
                </div>
                <div className="flex flex-col h-auto p-2 lg:h-400 lg:flex-row">
                    <div className="flex-1 flex flex-col p-4 relative m-4 border-8 border-gray-1050"
                        style={{ backgroundImage: `url(${takeaway})`, backgroundSize: "cover" }}>
                        <div className="absolute inset-0 bg-black opacity-50"></div>
                        <div className="text-3xl sm:text-4xl font-bold flex-1 text-center content-center relative mb-4 sm:mb-0">
                            <h3 className="font-mermaid text-orange-1050">Menu</h3>
                            <p className="text-4xl sm:text-5xl font-bold">A Emporter</p>
                            <p className="text-lg">-10% sur les commandes à emporter</p>
                            <p className="text-sm">Pas de carte en dessous de 20€</p>
                        </div>
                        <Link to="/MenuAEmporter" className="flex-1 m-auto content-center relative">
                            <Button className="bg-orange-1050 text-xl text-black w-48 sm:w-60 h-16 rounded-lg transition ease-in-out duration-300 hover:-translate-y-1 hover:scale-105">Découvrir</Button>
                        </Link>
                    </div>
                    <div className="flex-1 flex flex-col p-4 relative m-4 border-8 border-gray-1050"
                        style={{ backgroundImage: `url(${restaurantImage3})`, backgroundSize: "cover" }}>
                        <div className="absolute inset-0 bg-black opacity-50"></div>
                        <div className="text-3xl sm:text-4xl font-bold flex-1 text-center content-center relative mb-4 sm:mb-0">
                            <h3 className="font-mermaid text-orange-1050">Menu</h3>
                            <p className="text-4xl sm:text-5xl font-bold">Sur Place</p>
                        </div>
                        <Link to="/Menu" className="flex-1 m-auto content-center relative">
                            <Button className="bg-orange-1050 text-xl text-black w-48 sm:w-60 h-16 rounded-lg transition ease-in-out duration-300 hover:-translate-y-1 hover:scale-105">Découvrir</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
