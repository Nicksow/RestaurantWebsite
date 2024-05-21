import data from '../Files/data.json';
import facebookLogo from '../Files/facebook_logo.png';

export default function InformationComponent() {
    const phoneNumber ="+32 069 58 14 88";
    return(
        <>
            <section className="p-6 sm:p-12 h-900 lg:h-700 bg-gray-2000 scroll-mt-16" id="Contact">
                <div className="ml-6 sm:ml-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <h1 className="text-sm font-semibold text-gray-400">CONTACT</h1>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h1 className="font-mermaid text-5xl text-orange-1050">Nous contacter</h1>
                </div>
                <div className="flex flex-col-reverse lg:flex-row">
                    <div className="flex-1 content-center p-4">
                        <a href="https://www.facebook.com/p/Restaurant-Chinois-Shang-Hai-100054663884710/?locale=fr_FR" className="m-4">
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
            </section>
            <div className="h-12 bg-black text-white-1050 text-center content-center">
                <h1>© Restaurant Shanghai - Tous droits réservés</h1>
            </div>
        </>


    )
}
