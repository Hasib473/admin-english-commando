import React from 'react';
import Sidebar from '../Pages/Common/Sidebar';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <div className="flex min-h-screen bg-gray-50">

            {/* Sidebar — fixed on desktop, slide-in on mobile (handled inside Sidebar) */}
            <Sidebar />

            {/* Main content — ml-56 on desktop, full width on mobile with top padding for hamburger */}
            <div className="flex-1 min-h-screen overflow-y-auto md:ml-56 pt-14 md:pt-0">
                <Outlet />
            </div>

        </div>
    );
};

export default MainLayout;