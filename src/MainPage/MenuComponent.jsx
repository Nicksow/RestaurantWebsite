import { Button } from "@material-tailwind/react";
import takeaway from "../Files/takeaway.jpeg";
import restaurantImage3 from "../Files/restaurantImage3.jpg";

export default function MenuComponent() {

    return (
        <section className="flex flex-row h-400 scroll-mt-16" id="Menu">
            <div className="flex-1 flex flex-col p-4 relative border-r-2" style={{backgroundImage:`url(${takeaway})`,backgroundSize:"cover"}}>
                <div className="absolute inset-0 bg-black opacity-25"></div>
                <div className="text-4xl font-bold flex-1 text-center content-center relative" >
                    <h1 className="text-orange-1050">Menu</h1>
                    <h1 className="text-5xl text-white-1050">A Emporter</h1>
                    <h1 className="text-xl text-white-1050"> -10% sur les commandes à emporter</h1>
                    <h2 className="text-sm text-white-1050">Pas de carte en dessous de 20€</h2>
                </div>
                <div className="flex-1 m-auto content-center relative">
                    <Button className="bg-orange-1050 text-xl text-black w-60 h-16 rounded-lg">Découvrir</Button>
                </div>
            </div>
            <div className="flex-1 flex flex-col p-4 relative"
                 style={{backgroundImage: `url(${restaurantImage3})`, backgroundSize: "cover"}}>
                <div className="absolute inset-0 bg-black opacity-25"></div>
                <div className="text-4xl font-bold flex-1 text-center content-center relative">
                    <h1 className="text-orange-1050">Menu</h1>
                    <h1 className="text-5xl text-white-1050">Sur Place</h1>
                </div>
                <div className="flex-1 m-auto content-center relative">
                    <Button className="bg-orange-1050 text-xl text-black w-60 h-16 rounded-lg">Découvrir</Button>
                </div>
            </div>
        </section>
    )
}