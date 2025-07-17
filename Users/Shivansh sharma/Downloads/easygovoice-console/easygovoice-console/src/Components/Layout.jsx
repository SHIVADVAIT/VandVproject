import React, { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth < 768) {
                setSidebarOpen(false);
            } else {
                setSidebarOpen(true);
            }
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {isMobile && sidebarOpen && (
                <div
                    className="fixed inset-0  bg-opacity-50 z-10"
                    onClick={toggleSidebar}
                ></div>
            )}

            <div className={`
        ${isMobile ? 'fixed' : 'relative'} 
        ${isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'}
        transition-transform duration-300 ease-in-out z-20
      `}>
                <Sidebar isOpen={sidebarOpen} />
            </div>

            <div className="flex flex-col flex-1 overflow-hidden">
                <Header toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
                <main className={`
          flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4
          transition-all duration-300 ease-in-out
        `}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;