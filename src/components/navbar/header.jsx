'use client';

import { appLogoImg, phoneLogoImg, userDefaultImg } from '@/constants/websiteData';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, LogOut, Home,  ChevronDown, User } from 'lucide-react';
import { DialogContext } from '../ui/DialogContext';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { logoutUser } from '@/utils/authRequests';
import { logout } from '@/redux/slicer/auth';
import { BACKEND_URL } from '@/constants/localConst';

export default function Header() {
    const { userData, loading, isUser } = useSelector((state) => state.auth);
    const imgUrl = userData?.image ? `${BACKEND_URL}${userData.image}` : userDefaultImg;

    // console.log(userData)

    const menuItems = [
  { icon: Home, label: 'Home', href:  '/' },
  { icon: User, label: 'Profile', href: '/profile' },
  ...(userData.role === "admin" ? [{ icon: Home, label: 'Users', href: '/users' }] : []),
];


    if (loading || !isUser) return null;

    return (
        <div className="bg-gradient-to-r from-[#005566] to-[#004080] shadow-lg sticky top-0 z-50">
            <div className="mx-auto px-6 sm:px-6 lg:px-8">
                <div className="relative flex h-20 items-center justify-between">
                    {/* Left logo and menu */}
                    <div className="flex sm:items-stretch sm:justify-start">
                        {/* Logo */}
                        <div className="flex flex-shrink-0 items-center cursor-pointer">
                            <Image
                                height={500}
                                width={500}
                                className="h-16 w-auto hidden md:block"
                                src={appLogoImg}
                                alt="Your Company"
                            />
                            <Image
                                height={500}
                                width={500}
                                className="h-16 w-auto md:hidden"
                                src={phoneLogoImg}
                                alt="Your Company"
                            />
                        </div>
                        <DesktopNavigation menuItems={menuItems} />
                    </div>
                    <RightSideImageButtonMenu
                        imgUrl={imgUrl}
                        name={userData?.name}
                        username={userData?.username}
                        menuItems={menuItems}
                    />
                </div>
            </div>
        </div>
    );
}

const RightSideImageButtonMenu = ({ imgUrl, name = 'Raja', username = 'mgu08834', menuItems }) => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isOpenLogoutDialog, setIsOpenLogoutDialog] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);
    const dropdownRef = useRef(null);
    const router = useRouter();

    const dispatch = useDispatch();



    const logoutFuction = async () => {
        setLogoutLoading(true)
        try {
            const data = await logoutUser();
            dispatch(logout());
            toast.success(data.message);
            setLogoutLoading(false);

        } catch (error) {
            console.log(error)
            toast.error("logout failed")
        } finally {
            router.push("/login")
        }
    }

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="absolute inset-y-0 right-0 flex items-center gap-4 pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {/* New Job Button */}
            <button className="bg-white hidden hover:bg-gray-100 text-[#004080] text-sm px-5 py-2.5 rounded-lg font-medium cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                + New Work
            </button>

            {/* Notification Icon */}
            <button
                type="button"
                className="relative hidden cursor-pointer rounded-full bg-white/10 p-2 text-white hover:text-gray-200 focus:outline-none hover:bg-white/20 transition-all duration-300"
            >
                <span className="sr-only">View notifications</span>
                <Bell className="h-6 w-6" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                    3
                </span>
            </button>

           

            {/* Profile dropdown */}
            <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 cursor-pointer focus:outline-none group"
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <img
                            className="h-10 w-10 rounded-full border-2 border-white shadow-lg relative transform transition-transform duration-300 group-hover:scale-110"
                            src={imgUrl}
                            alt="Profile"
                        />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-white">{name}</p>
                        <p className="text-xs uppercase text-gray-200">{username}</p>
                    </div>
                    <ChevronDown className={`h-5 w-5 text-white transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Animated Dropdown Menu */}
                <div
                    className={`absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 transform origin-top-right ${isProfileOpen
                        ? 'opacity-100 scale-100 translate-y-0 visible'
                        : 'opacity-0 scale-95 -translate-y-2 invisible'
                        }`}
                    style={{
                        animation: isProfileOpen
                            ? 'dropdownSlide 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                            : 'none'
                    }}
                >
                    <style jsx>{`
                        @keyframes dropdownSlide {
                            0% {
                                opacity: 0;
                                transform: translateY(-10px) scale(0.95);
                            }
                            100% {
                                opacity: 1;
                                transform: translateY(0) scale(1);
                            }
                        }
                        
                        @keyframes fadeInUp {
                            from {
                                opacity: 0;
                                transform: translateY(10px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                        
                        .menu-item {
                            animation: fadeInUp 0.3s ease forwards;
                            opacity: 0;
                        }
                    `}</style>

                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-[#005566] to-[#004080] p-6">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-spin-slow opacity-30"></div>
                                <img
                                    className="h-16 w-16 rounded-full border-4 border-white shadow-lg relative"
                                    src={imgUrl}
                                    alt="Profile"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-white">{name}</h3>
                                <p className="text-sm uppercase text-gray-200">{username}</p>
                            </div>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="p-2">
                        {menuItems.map((item, index) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`menu-item flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-all duration-300 transform hover:translate-x-2`}
                                style={{ animationDelay: `${index * 0.05}s` }}
                                onClick={() => setIsProfileOpen(false)}
                            >
                                <div className={`p-2 rounded-lg bg-blue-50 text-blue-500`}>
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <span className={`font-medium `}>
                                    {item.label}
                                </span>
                            </Link>
                        ))}

                        <button
                            className={`menu-item w-full cursor-pointer flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-all duration-300 transform hover:translate-x-2`}
                            style={{ animationDelay: `${5 * 0.05}s` }}
                            onClick={() => { setIsProfileOpen(false); setIsOpenLogoutDialog(true) }}
                        >
                            <div className={`p-2 rounded-lg bg-blue-50 text-blue-500`}>
                                <LogOut className="h-5 w-5" />
                            </div>
                            <span className={`font-medium `}>
                                Log out
                            </span>
                            <span className="ml-auto text-red-500">
                                <LogOut className="h-4 w-4" />
                            </span>
                        </button>
                    </div>


                </div>
            </div>

            <DialogContext onClose={() => setIsOpenLogoutDialog(false)} showDialog={isOpenLogoutDialog} Icon={LogOut} onSubmit={logoutFuction} title={"Logout your account!"} submitText='Logout' isLoading={logoutLoading} >
                Are you sure want to logout.
            </DialogContext>
        </div>
    );
};

const DesktopNavigation = ({ menuItems }) => {
    const pathname = usePathname();

    return (
        <div className="hidden md:flex justify-center items-center gap-3 ml-5">
            {menuItems.map((item, index) => (
                <Link
                    key={index}
                    href={item.href}
                    className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${pathname === item.href
                        ? "bg-white text-[#004080] shadow-lg"
                        : "text-white hover:bg-white/10 hover:shadow-md"
                        }`}
                >
                    <p>{item.label}</p>
                </Link>
            ))}
        </div>
    );
};