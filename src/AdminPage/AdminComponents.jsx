import { useState } from 'react';
import PropTypes from 'prop-types';

export function SaveButton({ saving, saved, onClick }) {
    return (
        <button
            onClick={onClick}
            disabled={saving}
            className="bg-orange-1050 text-black font-bold px-6 py-2 rounded hover:opacity-90 transition disabled:opacity-50"
        >
            {saving ? 'Enregistrement...' : saved ? 'Enregistré !' : 'Enregistrer'}
        </button>
    );
}

SaveButton.propTypes = {
    saving: PropTypes.bool.isRequired,
    saved: PropTypes.bool.isRequired,
    onClick: PropTypes.func.isRequired,
};

export function FieldInput({ label, value, onChange }) {
    return (
        <div>
            <label className="block text-gray-400 text-xs mb-1">{label}</label>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-2 rounded bg-gray-2000 text-white-1050 border border-gray-700 focus:outline-none focus:border-orange-1050 text-sm"
            />
        </div>
    );
}

FieldInput.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export function FieldTextarea({ label, value, onChange }) {
    return (
        <div>
            <label className="block text-gray-400 text-xs mb-1">{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={3}
                className="w-full p-2 rounded bg-gray-2000 text-white-1050 border border-gray-700 focus:outline-none focus:border-orange-1050 text-sm resize-vertical"
            />
        </div>
    );
}

FieldTextarea.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export function ItemTable({ items, onChange, onDelete, hasNumber }) {
    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="text-gray-400 text-left">
                    {hasNumber && <th className="pb-2 pr-2 w-16">N°</th>}
                    <th className="pb-2 pr-3">Nom</th>
                    <th className="pb-2 w-24 text-right">Prix</th>
                    <th className="pb-2 w-8"></th>
                </tr>
            </thead>
            <tbody>
                {items.map((item, i) => (
                    <tr key={i} className="border-t border-gray-700 group">
                        {hasNumber && (
                            <td className="py-1 pr-2 align-middle">
                                <input
                                    value={item.number ?? ''}
                                    onChange={(e) => onChange(i, 'number', e.target.value)}
                                    placeholder="N°"
                                    className="w-full bg-transparent text-gray-400 border-b border-transparent hover:border-gray-600 focus:border-orange-1050 focus:outline-none py-0.5 text-xs"
                                />
                            </td>
                        )}
                        <td className="py-1 pr-3 align-middle">
                            <input
                                value={item.name}
                                onChange={(e) => onChange(i, 'name', e.target.value)}
                                className="w-full bg-transparent text-white-1050 border-b border-transparent hover:border-gray-600 focus:border-orange-1050 focus:outline-none py-0.5"
                            />
                        </td>
                        <td className="py-1 pr-2 align-middle">
                            <input
                                value={item.price}
                                onChange={(e) => onChange(i, 'price', e.target.value)}
                                className="w-full bg-transparent text-orange-1050 border-b border-transparent hover:border-gray-600 focus:border-orange-1050 focus:outline-none py-0.5 text-right"
                            />
                        </td>
                        <td className="py-1 align-middle text-center">
                            <button
                                onClick={() => onDelete(i)}
                                title="Supprimer"
                                className="text-gray-600 hover:text-red-400 transition text-xl leading-none opacity-0 group-hover:opacity-100"
                            >
                                &times;
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

ItemTable.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            number: PropTypes.string,
            name: PropTypes.string.isRequired,
            price: PropTypes.string.isRequired,
        })
    ).isRequired,
    onChange: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    hasNumber: PropTypes.bool,
};

export function SectionCard({ title, items, hasNumber = true, onItemChange, onItemDelete, onItemAdd }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="bg-gray-1150 border border-gray-700 rounded-lg mb-3">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center px-4 py-3 text-left"
            >
                <span className="text-orange-1050 font-medium">{title}</span>
                <span className="text-gray-400 text-xs">{open ? '▲' : '▼'}</span>
            </button>
            {open && (
                <div className="px-4 pb-4">
                    <ItemTable
                        items={items}
                        onChange={onItemChange}
                        onDelete={onItemDelete}
                        hasNumber={hasNumber}
                    />
                    <button
                        onClick={onItemAdd}
                        className="mt-3 text-sm text-orange-1050 hover:opacity-70 transition"
                    >
                        + Ajouter un plat
                    </button>
                </div>
            )}
        </div>
    );
}

SectionCard.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.array.isRequired,
    hasNumber: PropTypes.bool,
    onItemChange: PropTypes.func.isRequired,
    onItemDelete: PropTypes.func.isRequired,
    onItemAdd: PropTypes.func.isRequired,
};
