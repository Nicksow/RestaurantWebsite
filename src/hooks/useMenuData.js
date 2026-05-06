import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import localData from '../Files/data.json';

const LOCAL_KEY = {
    takeaway: 'TakeAwayMenu',
    onsite: 'OnSiteMenu',
    newyear: 'NewYearMenu',
};

export function useMenuData(menuType) {
    const [data, setData] = useState(localData[LOCAL_KEY[menuType]]);

    useEffect(() => {
        getDoc(doc(db, 'menu', menuType))
            .then((snap) => { if (snap.exists()) setData(snap.data()); })
            .catch(() => {});
    }, [menuType]);

    return data;
}
