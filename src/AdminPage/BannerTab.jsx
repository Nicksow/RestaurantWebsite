import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { SaveButton } from './AdminComponents';

export default function BannerTab() {
    const [enabled, setEnabled] = useState(false);
    const [text, setText] = useState('');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        getDoc(doc(db, 'config', 'banner')).then((snap) => {
            if (snap.exists()) {
                setEnabled(snap.data().enabled ?? false);
                setText(snap.data().text ?? '');
            }
        });
    }, []);

    const save = async () => {
        setSaving(true);
        await setDoc(doc(db, 'config', 'banner'), { enabled, text });
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
                <span className="text-white-1050">Afficher la bannière</span>
                <button
                    onClick={() => setEnabled(!enabled)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-orange-1050' : 'bg-gray-600'}`}
                >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${enabled ? 'translate-x-1' : '-translate-x-5'}`} />
                </button>
                <span className={`text-sm ${enabled ? 'text-orange-1050' : 'text-gray-500'}`}>
                    {enabled ? 'Activée' : 'Désactivée'}
                </span>
            </div>
            <div className="mb-6">
                <label className="block text-gray-400 text-sm mb-2">
                    Texte de la bannière <span className="text-xs">(une ligne = un paragraphe)</span>
                </label>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={5}
                    className="w-full p-3 rounded bg-gray-1150 text-white-1050 border border-gray-700 focus:outline-none focus:border-orange-1050 resize-vertical"
                    placeholder={"Le restaurant est fermé du ... au ...\nMerci de votre compréhension."}
                />
            </div>
            <SaveButton saving={saving} saved={saved} onClick={save} />
        </div>
    );
}
