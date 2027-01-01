import plat1 from '../Files/plat_1.jpg';
import plat2 from '../Files/plat_2.jpg';
import plat3 from '../Files/plat_3.jpg';
import plat4 from '../Files/plat_4.jpg';
import plat5 from '../Files/plat_5.jpg';
import plat6 from '../Files/plat_6.jpg';
import plat7 from '../Files/plat_7.jpg';
import plat8 from '../Files/plat_8.jpg';
import { useInView } from 'react-intersection-observer';

const photos = [
    { src: plat1, alt: "Canard à l'orange" },
    { src: plat2, alt: "Fondue Chinoise" },
    { src: plat3, alt: "Nems" },
    { src: plat4, alt: "Riz sauté aux scampis" },
    { src: plat5, alt: "Scampis sautés à la sauce basilic piquante" },
    { src: plat6, alt: "Scampis sautés sauce Thaï" },
    { src: plat7, alt: "Scampis sautés au poivre et sel" },
    { src: plat8, alt: "Beignets de scampis à la sauce aigre-douce" },
];

export default function PhotosComponent() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="p-6 sm:p-12 h-fit bg-gray-1150 scroll-mt-16" id="Gallerie">
            <div className="ml-6 sm:ml-12 mb-8">
                <div className="mb-2 flex items-center space-x-4">
                    <p className="text-sm font-semibold text-gray-400">GALERIE</p>
                    <div className="border-t border-gray-400 w-28"></div>
                </div>
                <h2 className="font-mermaid text-5xl text-orange-1050">Quelques photos du restaurant</h2>
            </div>
            <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {photos.map((photo, idx) => (
                    <div
                        key={photo.alt}
                        className={`overflow-hidden transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                        style={{ transitionDelay: inView ? `${idx * 80}ms` : '0ms' }}
                    >
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
