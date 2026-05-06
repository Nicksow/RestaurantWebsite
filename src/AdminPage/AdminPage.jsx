import { useState, useEffect } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import LoginForm from './LoginForm';
import BannerTab from './BannerTab';
import OnsiteTab from './OnsiteTab';

const TABS = [
    { id: 'banner', label: 'Bannière' },
    { id: 'onsite', label: 'Menu' },
];

export default function AdminPage() {
    const [user, setUser] = useState(undefined);
    const [activeTab, setActiveTab] = useState('banner');

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => setUser(u));
        return unsub;
    }, []);

    if (user === undefined) return <div className="min-h-screen bg-gray-2000" />;

    if (!user) return <LoginForm />;

    return (
        <div className="min-h-screen bg-gray-2000 text-white-1050">
            <header className="bg-gray-1150 border-b border-gray-700 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
                <h1 className="text-orange-1050 font-mermaid text-2xl">Administration — Shanghai</h1>
                <button
                    onClick={() => signOut(auth)}
                    className="text-gray-400 hover:text-white-1050 text-sm transition"
                >
                    Déconnexion
                </button>
            </header>
            <nav className="flex border-b border-gray-700 bg-gray-1150 px-4">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition ${
                            activeTab === tab.id
                                ? 'border-orange-1050 text-orange-1050'
                                : 'border-transparent text-gray-400 hover:text-white-1050'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>
            <main className="p-6">
                {activeTab === 'banner' && <BannerTab />}
                {activeTab === 'onsite' && <OnsiteTab />}
            </main>
        </div>
    );
}
