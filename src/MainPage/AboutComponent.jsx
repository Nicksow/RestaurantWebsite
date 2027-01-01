import restaurantImage4 from "../Files/restaurantImage4.jpg";
import { useInView } from 'react-intersection-observer';

export default function AboutComponent() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

    return (
        <section className="scroll-mt-16 bg-gray-1150" id="A propos">
            <div
                ref={ref}
                className={`bg-gray-1150 h-fit lg:py-12 lg:px-20 md:px-10 py-6 px-4 grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
                <div className="order-2 md:order-1 m-auto flex flex-col text-center lg:m-auto lg:text-lg font-sans text-white-1050 p-2">
                    <h2 className="mb-4 font-mermaid text-3xl text-orange-1050">
                        Bienvenue au Shanghai, invitez votre famille et vos amis pour partager une expérience culinaire chinoise authentique.
                    </h2>
                    <p className="mb-4">
                        Se trouvant aux abords de Tournai, plongez dans un monde de saveurs exquises avec nos spécialités à la vapeur, nos plats cuits à la Tie Pan, notre fondue chinoise et bien plus encore. Laissez-vous emporter par les arômes envoûtants de l&apos;orient, alors que chaque bouchée vous transporte aux portes de l&apos;Asie.
                    </p>
                    <p className="mb-4">
                        À bientôt pour un voyage gustatif exquis !
                    </p>
                </div>
                <div className="order-1 md:order-2 m-4 flex-shrink-0 border-8 border-gray-1050 transition ease-in-out duration-300 hover:-translate-y-1 hover:scale-105">
                    <img className="w-full h-full object-cover" src={restaurantImage4} alt="Salle du restaurant Shanghai à Froyennes" loading="lazy" />
                </div>
            </div>
        </section>
    );
}
