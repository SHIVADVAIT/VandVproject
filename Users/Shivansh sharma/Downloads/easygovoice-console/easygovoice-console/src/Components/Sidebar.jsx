import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    Users,
    Settings,
    FileText,
    ChevronDown,
    ChevronRight,
    MessageSquare,
    BarChart2,
    Calendar,
    HelpCircle,
    Phone,
    PhoneCall,
    Code,
    Key,
    Book
} from 'lucide-react';
import { MeApiCall } from '../services/authService';

const SidebarItem = ({ icon, title, isOpen, children, isActive, onClick }) => {
    return (
        <div>
            <div
                className={`flex items-center py-3 px-4 text-gray-100 hover:bg-slate-700 rounded-md transition-colors cursor-pointer`}
                onClick={onClick}
            >
                <div className={isOpen ? "mr-3" : "mr-0"}>{icon}</div>
                {isOpen && (
                    <>
                        <span className="flex-1">{title}</span>
                        {children && (isActive ?
                            <ChevronDown size={18} /> :
                            <ChevronRight size={18} />
                        )}
                    </>
                )}
            </div>

            {isOpen && isActive && children && (
                <div className="pl-10 pb-2">
                    {children}
                </div>
            )}
        </div>
    );
};

const SectionHeading = ({ title, isOpen }) => {
    if (!isOpen) return null;

    return (
        <div className="px-4 py-2 mt-4 mb-2">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                {title}
            </h3>
        </div>
    );
};

const Sidebar = ({ isOpen }) => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [userData, setUserData] = useState(null);
    const location = useLocation();

    // API call ko sidebar component mein move kiya gaya hai
    const meApiData = async () => {
        try {
            const userData = await MeApiCall();
            if (userData?.success) {
                setUserData(userData?.user);
            }
        } catch (error) {
            console.log("Error on loading me data: ", error);
            // toast.error(error?.response?.data?.error ?? "Network Error");
        }
    };

    useEffect(() => {
        meApiData();
    }, [location.pathname]);

    const handleDropdownClick = (dropdown) => {
        setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    };

    // Role-based visibility helper function
    const hasAccess = (allowedRoles) => {
        if (!userData?.role) return false;
        return allowedRoles.includes(userData.role.toLowerCase());
    };

    // Check if user is admin or superadmin
    const isAdmin = () => hasAccess(['admin']);
    
    // Check if user is superadmin only
    const isSuperAdmin = () => hasAccess(['superadmin']);
    
    // Check if user has any role (all users)
    const isAnyUser = () => hasAccess(['user', 'admin', 'superadmin']);

    return (
        <>
            <aside
                className={`
                    ${isOpen ? 'w-60' : 'w-16'} 
                    bg-slate-800 shadow-lg transition-all duration-300 h-screen overflow-hidden
                `}
                style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#64748b #334155'
                }}
            >
                <div className="flex items-center flex-start" style={{ borderBottom: '1px solid rgb(112 112 112)', padding: '11px' }}>
                    <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6 text-white fill-current">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        </svg>
                    </div>
                    {isOpen && <h2 className="ml-2 text-xl font-bold text-white">EASYGOVOICE</h2>}
                </div>

                <div className="mt-0 max-h-[calc(100vh-80px)] overflow-y-auto mb-5 custom-scrollbar" style={{ paddingBottom: '20px' }}>
                   
                    {/* Admin Section - Only for Admin and SuperAdmin */}
                    {isAdmin() && (
                        <>
                            <SectionHeading title="Admin Panel" isOpen={isOpen} />

                            <Link to="/click2call/dashboard">
                                <SidebarItem
                                    icon={<Home size={20} className="text-gray-100" />}
                                    title="Dashboard"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/click2call/calls-report">
                                <SidebarItem
                                    icon={<BarChart2 size={20} className="text-gray-100" />}
                                    title="Calls Report"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/click2call/exceed-calls-report">
                                <SidebarItem
                                    icon={<FileText size={20} className="text-gray-100" />}
                                    title="Exceed Calls Report"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/click2call/today-live-agents">
                                <SidebarItem
                                    icon={<Users size={20} className="text-gray-100" />}
                                    title="Today Live Agents"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/click2call/mis-report">
                                <SidebarItem
                                    icon={<Calendar size={20} className="text-gray-100" />}
                                    title="MIS Report"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <div className="flex items-center flex-start" style={{ borderBottom: '1px solid rgb(112 112 112)', padding: '5px 0'}}></div>

                            <Link to="/developer-tool">
                                <SidebarItem
                                    icon={<Code size={20} className="text-gray-100" />}
                                    title="Developer Tools"
                                    isOpen={isOpen}
                                />
                            </Link>
                        </>
                    )}

                    {/* User Section - Only for regular users */}
                    {hasAccess(['user']) && (
                        <>
                            <SectionHeading title="User Dashboard" isOpen={isOpen} />

                            <Link to="/user/dashboard">
                                <SidebarItem
                                    icon={<Home size={20} className="text-gray-100" />}
                                    title="My Dashboard"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/user/my-calls">
                                <SidebarItem
                                    icon={<Phone size={20} className="text-gray-100" />}
                                    title="My Calls"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/user/profile">
                                <SidebarItem
                                    icon={<Settings size={20} className="text-gray-100" />}
                                    title="Profile Settings"
                                    isOpen={isOpen}
                                />
                            </Link>
                        </>
                    )}

                    {/* SuperAdmin Section - Only for SuperAdmin */}
                    {isSuperAdmin() && (
                        <>
                            <SectionHeading title="Super Admin" isOpen={isOpen} />

                            <Link to="/super-admin">
                                <SidebarItem
                                    icon={<Home size={20} className="text-gray-100" />}
                                    title="Dashboard"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/manage-user">
                                <SidebarItem
                                    icon={<Users size={20} className="text-gray-100" />}
                                    title="User"
                                    isOpen={isOpen}
                                />
                            </Link>
                            <Link to="/super-admin-live-agents">
                                <SidebarItem
                                    icon={<Users size={20} className="text-gray-100" />}
                                    title="Live Agents"
                                    isOpen={isOpen}
                                />
                            </Link>

                            <Link to="/superadmin/api-keys">
                                <SidebarItem
                                    icon={<Key size={20} className="text-gray-100" />}
                                    title="API Keys"
                                    isOpen={isOpen}
                                />
                            </Link>
                        </>
                    )}
                    
                    {/* Help & Support - Visible to all users */}
                    {isAnyUser() && (
                        <>
                            <div className="flex items-center flex-start" style={{ borderBottom: '1px solid rgb(112 112 112)', padding: '5px 0'}}></div>
                        
                            <Link to="/help">
                                <SidebarItem
                                    icon={<HelpCircle size={20} className="text-gray-100" />}
                                    title="Help & Support"
                                    isOpen={isOpen}
                                />
                            </Link>
                        </>
                    )}
                </div>
            </aside>
        </>
    );
};

export default Sidebar;