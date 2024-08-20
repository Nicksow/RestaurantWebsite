import {useState} from "react";

const Banner = () => {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
    };
    if (!isVisible) return null;
    return (
        <div className="fixed top-0 left-0 w-full bg-orange-1050 text-black p-4 text-center z-50">
            <p className="m-0">
                Le restaurant chinois Shanghai est fermé pour congé annuel.
            </p>
            <p className="m-0">
                Nous vous accueillerons à nouveau à partir du 9 septembre.
            </p>
            <p className="m-0">
                Merci de votre fidélité et à bientôt !
            </p>
            <button
                className="absolute right-4 top-4 text-black text-2xl focus:outline-none"
                onClick={handleClose}
            >
                &times;
            </button>
        </div>
    );
};

export default Banner;
