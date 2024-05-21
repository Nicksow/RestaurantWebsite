import plat1 from '../Files/plat_1.jpg';
import plat2 from '../Files/plat_2.jpg';
import plat3 from '../Files/plat_3.jpg';
import plat4 from '../Files/plat_4.jpg';
import restaurantImage from "../Files/restaurantImage.jpg";
import restaurantImage2 from "../Files/restaurantImage2.jpg";
import restaurantImage3 from "../Files/restaurantImage3.jpg";
import restaurantImage4 from "../Files/restaurantImage4.jpg";

export default function PhotosComponent() {
    return(
        <>
            <section className="p-6 sm:p-12 h-fit bg-gray-1150 scroll-mt-16" id="Gallerie">
                <div className="ml-6 sm:ml-12 mb-8">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">PHOTOS</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Quelques photos du restaurant</h1>
                </div>
                <div className="flex flex-col lg:flex-row ">
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat1} alt={"plat1"} className="h-full object-cover"/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={restaurantImage} alt={"restaurantImage"} className="h-full object-cover"/>
                        </div>

                    </div>
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat3} alt={"plat3"} className="h-full object-cover"/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={restaurantImage3} alt={"restaurantImage3"} className="h-full object-cover"/>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row">
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={restaurantImage2} alt={"restaurantImage2"} className="h-full object-cover"/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat2} alt={"plat2"} className="h-full object-cover"/>
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={restaurantImage4} alt={"restaurantImage4"} className="h-full object-cover"/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat4} alt={"plat4"} className="h-full object-cover"/>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}