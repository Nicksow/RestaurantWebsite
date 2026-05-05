import { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const POPUP_DELAY_MS = 3000;

const MenuPopup = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const hasBeenShown = sessionStorage.getItem('NYPopupShown');

        if (!hasBeenShown) {
            const timer = setTimeout(() => {
                setIsOpen(true);
                sessionStorage.setItem('NYPopupShown', 'true');
            }, POPUP_DELAY_MS);

            return () => clearTimeout(timer);
        }
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[1000] bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative bg-gray-1150 border-orange-1050 border-4 rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-md transition-all duration-300 transform scale-100 opacity-100">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-3 right-3 text-white hover:text-gray-400 transition"
                    aria-label="Fermer la fenêtre popup"
                >
                    <XMarkIcon className="h-6 w-6" />
                </button>
                <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-orange-1050 mb-3">
                        Menu du Nouvel An 2026 Disponible !
                    </h2>
                    <p className="text-white mb-6">
                        Découvrez notre menu spécial concocté par notre chef.
                    </p>
                    <Link
                        to="/MenuNouvelAn"
                        className="inline-block w-full px-6 py-3 bg-orange-1050 text-black font-semibold rounded-lg shadow-lg hover:opacity-90 transition-opacity duration-200"
                        onClick={() => setIsOpen(false)}
                    >
                        Découvrir le Menu
                    </Link>
                    <p className="text-xs text-gray-300 mt-4">
                        Les places sont limitées. Réservez vite !
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MenuPopup;
