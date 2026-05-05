import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import MainPage from "./MainPage/MainPage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const TakeawayMenuPage = lazy(() => import("./MenuPage/TakeawayMenuPage.jsx"));
const OnSiteMenuPage = lazy(() => import("./MenuPage/OnSiteMenuPage.jsx"));
const NewYearMenuPage = lazy(() => import("./MenuPage/NewYearMenuPage.jsx"));

const router = createBrowserRouter([
    { path: "/", element: <MainPage /> },
    { path: "/MenuAEmporter", element: <Suspense fallback={null}><TakeawayMenuPage /></Suspense> },
    { path: "/Menu", element: <Suspense fallback={null}><OnSiteMenuPage /></Suspense> },
    { path: "/MenuNouvelAn", element: <Suspense fallback={null}><NewYearMenuPage /></Suspense> },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);
