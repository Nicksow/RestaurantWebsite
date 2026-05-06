import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import localData from '../Files/data.json';
import { sortSections, ITEM_SECTIONS } from './adminUtils';
import { SaveButton, FieldInput, FieldTextarea, SectionCard } from './AdminComponents';

export default function OnsiteTab() {
    const [menuData, setMenuData] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        getDoc(doc(db, 'menu', 'onsite')).then((snap) => {
            setMenuData(snap.exists() ? snap.data() : localData.OnSiteMenu);
        });
    }, []);

    const updateItem = (section, index, field, value) => {
        setMenuData((prev) => ({
            ...prev,
            [section]: prev[section].map((item, i) => (i === index ? { ...item, [field]: value } : item)),
        }));
    };

    const addItem = (section) => {
        const newItem = section === 'Extra' ? { name: '', price: '' } : { number: '', name: '', price: '' };
        setMenuData((prev) => ({ ...prev, [section]: [...prev[section], newItem] }));
    };

    const deleteItem = (section, index) => {
        setMenuData((prev) => ({
            ...prev,
            [section]: prev[section].filter((_, i) => i !== index),
        }));
    };

    const updateFixed = (menuKey, field, value) =>
        setMenuData((prev) => ({ ...prev, [menuKey]: { ...prev[menuKey], [field]: value } }));

    const updateFixedArray = (menuKey, field, value) =>
        setMenuData((prev) => ({ ...prev, [menuKey]: { ...prev[menuKey], [field]: value.split('\n') } }));

    const save = async () => {
        setSaving(true);
        const sorted = sortSections(menuData);
        await setDoc(doc(db, 'menu', 'onsite'), sorted);
        setMenuData(sorted);
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    if (!menuData) return <p className="text-gray-400">Chargement...</p>;

    return (
        <div>
            {ITEM_SECTIONS.map(({ key, label }) => (
                <SectionCard
                    key={key}
                    title={label}
                    items={menuData[key]}
                    hasNumber={key !== 'Extra'}
                    onItemChange={(i, field, value) => updateItem(key, i, field, value)}
                    onItemDelete={(i) => deleteItem(key, i)}
                    onItemAdd={() => addItem(key)}
                />
            ))}

            <div className="bg-gray-1150 border border-gray-700 rounded-lg mb-3 p-4">
                <h3 className="text-orange-1050 font-medium mb-4">Menu 34€/pers</h3>
                <div className="grid gap-3">
                    <FieldInput label="Sans potage" value={menuData.Menu34.NoPotage} onChange={(v) => updateFixed('Menu34', 'NoPotage', v)} />
                    <FieldInput label="Juste la table de riz" value={menuData.Menu34.NoPotageAndStarter} onChange={(v) => updateFixed('Menu34', 'NoPotageAndStarter', v)} />
                    <FieldInput label="Potage" value={menuData.Menu34.Potage} onChange={(v) => updateFixed('Menu34', 'Potage', v)} />
                    <FieldTextarea label="Entrée (une option par ligne)" value={menuData.Menu34.Starter.join('\n')} onChange={(v) => updateFixedArray('Menu34', 'Starter', v)} />
                    <FieldTextarea label="Plat (une ligne par plat)" value={menuData.Menu34.Main.join('\n')} onChange={(v) => updateFixedArray('Menu34', 'Main', v)} />
                    <FieldInput label="Dessert" value={menuData.Menu34.Dessert} onChange={(v) => updateFixed('Menu34', 'Dessert', v)} />
                </div>
            </div>

            <div className="bg-gray-1150 border border-gray-700 rounded-lg mb-3 p-4">
                <h3 className="text-orange-1050 font-medium mb-4">Menu 25€/pers</h3>
                <div className="grid gap-3">
                    <FieldInput label="Potage" value={menuData.Menu25.Potage} onChange={(v) => updateFixed('Menu25', 'Potage', v)} />
                    <FieldInput label="Entrée" value={menuData.Menu25.Starter} onChange={(v) => updateFixed('Menu25', 'Starter', v)} />
                    <FieldTextarea label="Plat (une option par ligne)" value={menuData.Menu25.Main.join('\n')} onChange={(v) => updateFixedArray('Menu25', 'Main', v)} />
                    <FieldInput label="Dessert" value={menuData.Menu25.Dessert} onChange={(v) => updateFixed('Menu25', 'Dessert', v)} />
                </div>
            </div>

            <div className="bg-gray-1150 border border-gray-700 rounded-lg mb-3 p-4">
                <h3 className="text-orange-1050 font-medium mb-4">Fondue Chinoise — 39€/pers</h3>
                <div className="grid gap-3">
                    <FieldInput label="Note" value={menuData.Menu39.Note} onChange={(v) => updateFixed('Menu39', 'Note', v)} />
                    <FieldInput label="Entrée" value={menuData.Menu39.Starter} onChange={(v) => updateFixed('Menu39', 'Starter', v)} />
                    <FieldInput label="Plat" value={menuData.Menu39.Main} onChange={(v) => updateFixed('Menu39', 'Main', v)} />
                </div>
            </div>

            <div className="mt-2">
                <SaveButton saving={saving} saved={saved} onClick={save} />
            </div>
        </div>
    );
}
