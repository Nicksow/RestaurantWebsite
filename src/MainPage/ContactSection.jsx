import PropTypes from 'prop-types';
import data from '../Files/data.json';
import facebookLogo from '../Files/facebook_logo.png';
import { PHONE_NUMBER, ADDRESS, FACEBOOK_URL, MAPS_EMBED_URL } from '../constants';

export default function ContactSection({ bgClass = 'bg-gray-1150', id }) {
    return (
        <>
            <section className={`p-6 sm:p-12 h-1000 lg:h-700 ${bgClass} scroll-mt-16`} id={id}>
                <div className="ml-6 sm:ml-12">
                    <div className="mb-2 flex items-center space-x-4">
                        <p className="text-sm font-semibold text-gray-400">CONTACT</p>
                        <div className="border-t border-gray-400 w-28"></div>
                    </div>
                    <h2 className="font-mermaid text-5xl text-orange-1050">Nous contacter</h2>
                </div>
                <div className="flex flex-col-reverse lg:flex-row">
                    <div className="flex-1 content-center p-4">
                        <a href={FACEBOOK_URL} className="m-4">
                            <img src={facebookLogo} alt="Facebook - Restaurant Shanghai" loading="lazy"/>
                        </a>
                        <h3 className="text-2xl font-bold text-orange-1050 mb-8">{"Heures d'ouverture"}</h3>
                        {data.OpenHour.map((item) => (
                            <div className="flex flex-row mb-4 border-b border-white-1000" key={item.day}>
                                <p className="text-sm sm:text-xl text-white-1050 flex-1">{item.day}</p>
                                <p className="text-sm sm:text-xl text-white-1050">{item.hour}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col flex-1 m-8 h-300 lg:h-500">
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-orange-1050 mb-4">Où nous trouver</h3>
                            <p className="text-xl text-white-1050">{ADDRESS}</p>
                            <a
                                href={`tel:${PHONE_NUMBER}`}
                                className="text-xl text-white-1050 border-b-2 hover:text-blue-500 hover:border-blue-600"
                            >
                                {PHONE_NUMBER}
                            </a>
                        </div>
                        <div className="lg:relative flex-1">
                            <iframe
                                className="lg:absolute flex-1 inset-0 w-full h-full rounded-2xl"
                                src={MAPS_EMBED_URL}
                                style={{ border: 0, height: "100%" }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Carte Restaurant Shanghai"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <div className="h-12 bg-black text-white-1050 text-center content-center">
                <p>© Restaurant Shanghai - Tous droits réservés</p>
            </div>
        </>
    );
}

ContactSection.propTypes = {
    bgClass: PropTypes.string,
    id: PropTypes.string,
};
