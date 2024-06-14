import plat1 from '../Files/plat_1.jpg';
import plat2 from '../Files/plat_2.jpg';
import plat3 from '../Files/plat_3.jpg';
import plat4 from '../Files/plat_4.jpg';
import plat5 from '../Files/plat_5.jpg';
import plat6 from '../Files/plat_6.jpg';
import plat7 from '../Files/plat_7.jpg';
import plat8 from '../Files/plat_8.jpg';

export default function PhotosComponent() {
    return(
        <>
            <section className="p-6 sm:p-12 h-fit bg-gray-1150 scroll-mt-16" id="Gallerie">
                <div className="ml-6 sm:ml-12 mb-8">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">GALLERIE</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Quelques photos du restaurant</h1>
                </div>
                <div className="flex flex-col lg:flex-row ">
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat1} alt={"plat1"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat2} alt={"plat2"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>

                    </div>
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat3} alt={"plat3"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat4} alt={"plat4"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row">
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat5} alt={"plat5"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat6} alt={"plat6"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 sm:flex-row">
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat7} alt={"plat7"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                        <div className="h-auto flex-1 border-r-4 border-b-4 border-gray-750">
                            <img src={plat8} alt={"plat8"} className="h-full object-cover" style={{objectFit: 'cover'}}/>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}