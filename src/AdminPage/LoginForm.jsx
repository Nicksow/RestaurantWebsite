import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch {
            setError('Email ou mot de passe incorrect.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-2000 flex items-center justify-center">
            <form onSubmit={handleSubmit} className="bg-gray-1150 p-8 rounded-lg w-80 border border-gray-700">
                <h1 className="text-orange-1050 font-mermaid text-3xl text-center mb-6">Administration</h1>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="Email"
                    autoFocus
                    className="w-full p-3 rounded bg-gray-2000 text-white-1050 border border-gray-700 mb-3 focus:outline-none focus:border-orange-1050"
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    placeholder="Mot de passe"
                    className="w-full p-3 rounded bg-gray-2000 text-white-1050 border border-gray-700 mb-4 focus:outline-none focus:border-orange-1050"
                />
                {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-orange-1050 text-black font-bold p-3 rounded hover:opacity-90 transition disabled:opacity-50"
                >
                    {loading ? 'Connexion...' : 'Connexion'}
                </button>
            </form>
        </div>
    );
}
