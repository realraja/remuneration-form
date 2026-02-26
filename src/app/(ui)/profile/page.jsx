"use client";
import React, { useEffect, useState, useRef } from 'react';
import {
    User, Mail, Phone, Shield, Camera, Key,
    Edit3, Save, X, Calendar, LogIn
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import { UpdateProfile, UpdateProfileImage } from '@/utils/authRequests';
import { BACKEND_URL } from '@/constants/localConst';
import Loading from '@/components/ui/LoadingUserPage';

const ProfilePage = () => {
    const { userData: userProfileData,loading:isLoading,isUser } = useSelector(state => state.auth);
    const fileInputRef = useRef(null);

    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState('details');
    const [loading, setLoading] = useState(false);

    const [userData, setUserData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        role: "",
        isActive: true,
        lastLogin: "",
        image: { url: "" },
        imageFile: null // To store the actual file for upload
    });

    useEffect(() => {
        if (userProfileData) {
            setUserData({
                name: userProfileData.name || "",
                username: userProfileData.username || "",
                email: userProfileData.email || "",
                phone: userProfileData.phone || "",
                role: userProfileData.role || "User",
                isActive: userProfileData.isActive ?? true,
                lastLogin: userProfileData.lastLogin || new Date().toISOString(),
                image: { url: `${BACKEND_URL}${userProfileData.image}` || `https://ui-avatars.com/api/?name=${userProfileData.name || 'User'}` }
            });
        }
    }, [userProfileData]);

    // Handle Text Input Changes
    const handleTextChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    // Trigger File Selection
    const handlePhotoButtonClick = () => {
        fileInputRef.current.click();
    };

    // Handle Image Selection & Preview
const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. Validation
    if (file.size > 2 * 1024 * 1024) {
        return toast.error("File size should be less than 2MB");
    }

    const toastId = toast.loading("Uploading image...");

    // 2. Local Preview
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onloadend = async () => {
        setUserData(prev => ({
            ...prev,
            image: { url: reader.result },
            imageFile: file 
        }));

        try {
            const formData = new FormData();
            
            // Generate a clean filename: username + timestamp + original extension
            const fileExtension = file.name.split('.').pop();
            const customFileName = `profile_${userData.username}.${fileExtension}`;

            // OPTION A: Pass it as the 3rd argument (Standard for file metadata)
            formData.append('image', file, customFileName);

            // OPTION B: Pass it as a separate text field (If your backend requires it)
            formData.append('fileName', customFileName);

            const data = await UpdateProfileImage(formData);

            toast.update(toastId, { 
                render: data.message || "Image updated!", 
                type: "success", 
                isLoading: false, 
                autoClose: 3000 
            });
        } catch (error) {
            toast.update(toastId, { 
                render: error?.response?.data?.message || "Upload failed", 
                type: "error", 
                isLoading: false, 
                autoClose: 3000 
            });
        }
    };
};

    const handleUpdateDetails = async () => {
        try {
            setLoading(true);
            // If your backend expects FormData (for images)
            const formData = new FormData();
            formData.append("name", userData.name);
            formData.append("email", userData.email);
            formData.append("phone", userData.phone);
            if (userData.imageFile) {
                formData.append("image", userData.imageFile);
            }

            // Note: If your UpdateProfile utility takes a raw object, use userData.
            // If it takes FormData, pass formData.
            const data = await UpdateProfile(userData);

            toast.success(data.message || "Profile updated successfully!");
            setIsEditing(false);
        } catch (error) {
            toast.error(error?.response?.data?.message || "An error occurred.");
        } finally {
            setLoading(false);
        }
    };

    if (isLoading || !isUser) return <Loading />;

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">
            <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-700 w-full" />

            <div className="max-w-4xl mx-auto px-4 -mt-24">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                    <div className="p-8 pb-0 flex flex-col md:flex-row items-center gap-6">
                        <div className="relative group">
                            <img
                                src={userData?.image?.url || `https://ui-avatars.com/api/?name=${userData.name || 'User'}`}
                                alt="Profile"
                                className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg transition-transform group-hover:scale-[1.02]"
                            />
                            {/* Hidden File Input */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                className="hidden"
                                accept="image/*"
                            />
                            <button
                                onClick={handlePhotoButtonClick}
                                className="absolute -bottom-2 -right-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-xl shadow-lg transition-all"
                            >
                                <Camera size={18} />
                            </button>
                        </div>

                        <div className="text-center md:text-left flex-1">
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                <h1 className="text-3xl font-bold text-gray-900">{userData.name}</h1>
                                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
                                    {userData.role}
                                </span>
                            </div>
                            <p className="text-gray-500 mt-1 flex items-center justify-center md:justify-start gap-2">
                                <Shield size={14} /> @{userData.username}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${isEditing ? "bg-gray-100 text-gray-600" : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200"
                                    }`}
                            >
                                {isEditing ? <><X size={18} /> Cancel</> : <><Edit3 size={18} /> Edit Profile</>}
                            </button>
                        </div>
                    </div>

                    <div className="flex border-b border-gray-100 mt-8 px-8 gap-8">
                        <button
                            onClick={() => setActiveTab('details')}
                            className={`pb-4 text-sm font-semibold transition-all border-b-2 ${activeTab === 'details' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"}`}
                        >
                            Account Details
                        </button>
                        <button
                            onClick={() => setActiveTab('security')}
                            className={`pb-4 text-sm font-semibold transition-all border-b-2 ${activeTab === 'security' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"}`}
                        >
                            Security & Access
                        </button>
                    </div>

                    <div className="p-8">
                        {activeTab === 'details' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ProfileField
                                    label="Full Name"
                                    name="name"
                                    value={userData.name}
                                    onChange={handleTextChange}
                                    icon={<User size={18} />}
                                    editable={isEditing}
                                />
                                <ProfileField
                                    label="Email Address"
                                    name="email"
                                    value={userData.email}
                                    onChange={handleTextChange}
                                    icon={<Mail size={18} />}
                                    editable={isEditing}
                                />
                                <ProfileField
                                    label="Phone Number"
                                    name="phone"
                                    value={userData.phone}
                                    onChange={handleTextChange}
                                    icon={<Phone size={18} />}
                                    editable={isEditing}
                                />
                                <ProfileField
                                    label="Username"
                                    value={userData.username}
                                    icon={<Shield size={18} />}
                                    editable={false}
                                />

                                {isEditing && (
                                    <div className="col-span-1 md:col-span-2 mt-4">
                                        <button
                                            disabled={loading}
                                            onClick={handleUpdateDetails}
                                            className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
                                        >
                                            <Save size={20} /> {loading ? "Saving..." : "Save Changes"}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="bg-gray-50 p-6 rounded-2xl flex items-center justify-between border border-gray-100">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-white p-3 rounded-xl shadow-sm text-blue-600">
                                            <Key size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Account Password</h3>
                                            <p className="text-sm text-gray-500">Security key is active</p>
                                        </div>
                                    </div>
                                    <Link
                                        href={"/change-password"}
                                        className="bg-white border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm"
                                    >
                                        Change Password
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <StatusCard
                                        icon={<Calendar className="text-purple-600" />}
                                        label="Member Since"
                                        value={new Date(userData.createdAt).toLocaleDateString()}
                                    />
                                    <StatusCard
                                        icon={<LogIn className="text-green-600" />}
                                        label="Last Login"
                                        value={new Date(userData.lastLogin).toLocaleDateString()}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProfileField = ({ label, name, value, icon, editable, onChange }) => (
    <div className="space-y-1.5">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">{label}</label>
        <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${editable ? "border-blue-200 bg-blue-50/30 ring-2 ring-blue-100" : "border-gray-100 bg-gray-50"}`}>
            <span className="text-gray-400">{icon}</span>
            {editable ? (
                <input
                    type="text"
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="bg-transparent w-full text-gray-900 font-medium outline-none"
                />
            ) : (
                <span className="text-gray-700 font-medium">{value}</span>
            )}
        </div>
    </div>
);

const StatusCard = ({ icon, label, value }) => (
    <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 bg-white">
        <div className="bg-gray-50 p-2 rounded-lg">{icon}</div>
        <div>
            <p className="text-xs font-bold text-gray-400 uppercase">{label}</p>
            <p className="text-gray-900 font-bold">{value}</p>
        </div>
    </div>
);

export default ProfilePage;