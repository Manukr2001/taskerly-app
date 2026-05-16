import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="flex h-screen overflow-hidden bg-surface-900 font-sans text-surface-50 selection:bg-cyan-400 selection:text-slate-950">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] opacity-60 -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fuchsia-500/15 rounded-full blur-[120px] opacity-55 -z-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>
                
                <Navbar />
                <main className="flex-1 overflow-y-auto p-8 z-0">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
