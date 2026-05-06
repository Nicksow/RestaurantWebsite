export const SORTABLE_SECTIONS = ['Soups', 'Starter', 'MainShellFish', 'MainPoultry', 'MainMeat', 'MainRiceAndNoodle'];

export const ITEM_SECTIONS = [
    { key: 'Soups', label: 'Potages' },
    { key: 'Starter', label: 'Entrées' },
    { key: 'MainShellFish', label: 'Plats de crustacés' },
    { key: 'MainPoultry', label: 'Plats de volaille' },
    { key: 'MainMeat', label: 'Plats de viande' },
    { key: 'MainRiceAndNoodle', label: 'Plats de riz et nouilles' },
    { key: 'Extra', label: 'Suppléments' },
];

export const sortSections = (data) => {
    const sorted = { ...data };
    SORTABLE_SECTIONS.forEach((key) => {
        if (sorted[key]) {
            sorted[key] = [...sorted[key]].sort(
                (a, b) => (parseInt(a.number) || Infinity) - (parseInt(b.number) || Infinity)
            );
        }
    });
    return sorted;
};
