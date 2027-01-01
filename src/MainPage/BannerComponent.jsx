import { useState, useEffect } from "react";
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export default function Banner() {
    const [dismissed, setDismissed] = useState(false);
    const [config, setConfig] = useState({ enabled: false, text: '' });

    useEffect(() => {
        const unsub = onSnapshot(
            doc(db, 'config', 'banner'),
            (snap) => { if (snap.exists()) setConfig(snap.data()); },
            () => {}
        );
        return unsub;
    }, []);

    if (!config.enabled || dismissed) return null;

    return (
        <div className="fixed top-0 left-0 w-full bg-orange-1050 text-black p-4 text-center z-50 animate-slide-down">
            {config.text.split('\n').map((line, i) => (
                <p key={i} className="m-0">{line}</p>
            ))}
            <button
                className="absolute right-0 top-0 sm:right-4 sm:top-4 text-black text-3xl focus:outline-none"
                onClick={() => setDismissed(true)}
            >
                &times;
            </button>
        </div>
    );
}
