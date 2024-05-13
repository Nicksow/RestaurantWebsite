import restaurantImage4 from "../Files/restaurantImage4.jpg";

export default function AboutComponent(){

    return(
        <section className="scroll-mt-16" id="A propos">
            <div className="bg-gray-1150 h-fit lg:py-12 lg:px-20 md:py-6 md:px-10 py-4 px-3 flex md:flex-row flex-col ">
                <div className="md:m-auto md:w-400 md:h-400 lg:w-500 lg:h-500 lg:mr-4 flex-shrink-0 border-8 border-gray-1050 transition ease-in-out hover:-translate-y-1 hover:scale-105">
                    <img className="h-full object-cover" src={restaurantImage4} alt="Votre image de restaurant"/>
                </div>

                <div className="m-auto lg:text-lg text-sm font-semibold text-white-1050 md:p-4 p-2 lg:ml-4 flex flex-col">
                    <h1 className="mb-4">Bienvenue chez Shanghai, votre destination ultime pour une expérience culinaire chinoise des
                        plus savoureuse. Se trouvant aux abord de Tournai, notre restaurant vous accueille et vous
                        invite à découvrir une cuisine chinoise unique et authentique dans un cadre traditionnel.</h1>
                    <h1 className="mb-4">Plongez dans un monde de saveurs exquises avec nos spécialités à la vapeur, nos plats cuits à la
                        Tie Pan et bien plus encore.</h1>
                    <h1 className="mb-4">Notre ambiance allie convivialité et chaleur familiale, créant le cadre parfait pour une soirée
                        {/* eslint-disable-next-line react/no-unescaped-entities */}
                        entre amis ou en famille. Laissez-vous emporter par les arômes envoûtants de l'orient, alors que
                        {/* eslint-disable-next-line react/no-unescaped-entities */}
                        chaque bouchée vous transporte aux portes de l'Asie.</h1>
                    <h1 className="mb-4"> À bientôt pour un voyage gustatif exquis !</h1>
                </div>
            </div>
        </section>
    )
}