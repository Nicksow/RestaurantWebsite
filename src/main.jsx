import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import MainPage from "./MainPage/MainPage.jsx";
import TakeawayMenuPage from "./MenuPage/TakeawayMenuPage.jsx";
import OnSiteMenuPage from "./MenuPage/OnSiteMenuPage.jsx";
import NewYearMenuPage from "./MenuPage/NewYearMenuPage.jsx";
import AdminPage from "./AdminPage/AdminPage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ScrollToTop from "./ScrollToTop.jsx";

const router = createBrowserRouter([
    {
        element: <ScrollToTop />,
        children: [
            { path: "/", element: <MainPage /> },
            { path: "/MenuAEmporter", element: <TakeawayMenuPage /> },
            { path: "/Menu", element: <OnSiteMenuPage /> },
            { path: "/MenuNouvelAn", element: <NewYearMenuPage /> },
            { path: "/admin", element: <AdminPage /> },
        ],
    },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);