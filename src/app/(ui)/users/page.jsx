"use client";
import React, { useEffect, useState, useMemo } from 'react';
import { Plus, Edit2, UserPlus, Shield, Phone, User as UserIcon, Mail, Eye, EyeOff, Search, Lock, Unlock } from 'lucide-react';
import { CreateUser, GetAllUsers, UpdateUser } from '@/utils/authRequests';
import { toast } from 'react-toastify';
import { DialogContext } from '@/components/ui/DialogContext';
import { BACKEND_URL } from '@/constants/localConst';
import Loading from '@/components/ui/LoadingUserPage';
import { useSelector } from 'react-redux';

// Define defaults in one place to keep code DRY
const DEFAULT_FORM_STATE = {
  name: '',
  username: 'MGU0',
  email: '',
  phone: '',
  role: 'user',
  isActive: true,
  password: 'admin',
  lockUntil: null,      // new field
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Dialog States
  const [addUserDialog, setAddUserDialog] = useState(false);
  const [modifyUserDialog, setModifyUserDialog] = useState(false);

  // Form States
  const [selectedUser, setSelectedUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const { isUser } = useSelector(state => state.auth);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await GetAllUsers();
      setUsers(data?.users || data || []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      toast.error("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, users]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const openModifyDialog = (user) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email || '',
      phone: user.phone,
      role: user.role,
      isActive: user.isActive ?? true,
      password: '',
      lockUntil: user.lockUntil || null,
    });
    setModifyUserDialog(true);
  };

  const addNewUserHandler = async () => {
    const toastId = toast.loading("Creating user...");
    try {
      setAddUserDialog(false);
      await CreateUser(formData);
      await fetchUsers();
      toast.update(toastId, { render: "User created successfully!", type: "success", isLoading: false, autoClose: 3000 });
    } catch (error) {
      console.log("Failed to create user:", error);
      toast.update(toastId, { render: "Failed to create user.", type: "error", isLoading: false, autoClose: 3000 });
    }
  };

  const modifyUserHandler = async () => {
    const toastId = toast.loading("Updating...");
    setSearchTerm(""); // Clear search to show updated user in list
    try {
      const payload = {
        ...formData,
        _id: selectedUser._id,
        newPassword: formData.password || undefined,
      };

      // If lockUntil is empty string → treat as unlock (null)
      if (payload.lockUntil === '') {
        payload.lockUntil = null;
      }

      setModifyUserDialog(false);
      await UpdateUser(payload);
      await fetchUsers();
      toast.update(toastId, { render: "Updated!", type: "success", isLoading: false, autoClose: 3000 });
    } catch (err) {
      toast.update(toastId, { render: err.message || "Update failed", type: "error", isLoading: false });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatLockUntil = (lockUntil) => {
    if (!lockUntil) return <span className="text-green-600 font-medium">Not locked</span>;

    const lockDate = new Date(lockUntil);
    const now = new Date();

    if (lockDate < now) {
      return <span className="text-green-600 font-medium">Not locked</span>;
    }

    return (
      <span className="text-red-600 font-medium">
        {formatDate(lockUntil)}
      </span>
    );
  };

  if (loading || !isUser) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-sm text-gray-500">Manage team members and permissions.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
            />
          </div>
          <button
            onClick={() => {
              setFormData(DEFAULT_FORM_STATE);
              setAddUserDialog(true);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
          >
            <Plus size={18} />
            Add User
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Phone</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Locked Until</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Last Login</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="7" className="text-center py-10 text-gray-400 italic">Loading users...</td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-10 text-gray-400">No matching users found.</td></tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user?.image ? `${BACKEND_URL}${user.image}` : `https://ui-avatars.com/api/?name=${user.name}`}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover border border-gray-200"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.phone}</td>
                    <td className="px-6 py-4">
                      <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {formatLockUntil(user.lockUntil)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(user.lastLogin)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openModifyDialog(user)}
                        className="flex items-center cursor-pointer gap-1.5 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                      >
                        <Edit2 size={14} />
                        Modify
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Dialog */}
      <DialogContext
        showDialog={addUserDialog}
        onClose={() => setAddUserDialog(false)}
        title="Create New Account"
        Icon={UserPlus}
        onSubmit={addNewUserHandler}
        submitText="Create User"
        width="max-w-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FormInput label="Full Name*" name="name" value={formData.name} onChange={handleInputChange} icon={<UserIcon size={16} />} placeholder="John Doe" required />
          <FormInput label="Username*" name="username" value={formData.username} onChange={handleInputChange} icon={<Shield size={16} />} placeholder="MGU0****" required />
          <FormInput label="Phone*" name="phone" value={formData.phone} onChange={handleInputChange} icon={<Phone size={16} />} placeholder="10 digit number" required />
          <FormInput label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} icon={<Mail size={16} />} placeholder="john@example.com" />
          <div className="relative">
            <FormInput
              label="Password*"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleInputChange}
              icon={<Shield size={16} />}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Role</label>
            <select name="role" value={formData.role} onChange={handleInputChange} className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </DialogContext>

      {/* Modify User Dialog */}
      <DialogContext
        showDialog={modifyUserDialog}
        onClose={() => { setModifyUserDialog(false); setSelectedUser(null); setSearchTerm(""); }}
        title="Update User Details"
        Icon={Edit2}
        onSubmit={modifyUserHandler}
        submitText="Save Changes"
        width="max-w-2xl"
        submitColor='green'
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <FormInput label="Full Name*" name="name" value={formData.name} onChange={handleInputChange} icon={<UserIcon size={16} />} required />
          <FormInput label="Username*" name="username" value={formData.username} onChange={handleInputChange} icon={<Shield size={16} />} required />
          <FormInput label="Phone*" name="phone" value={formData.phone} onChange={handleInputChange} icon={<Phone size={16} />} required />
          <div className="relative">
            <FormInput
              label="New Password (leave blank to keep current)"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleInputChange}
              icon={<Shield size={16} />}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Role</label>
            <select name="role" value={formData.role} onChange={handleInputChange} className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex items-center gap-2 mt-6">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700">Account Active</label>
          </div>

          {/* Lock Until - new field */}
          <div className="flex flex-col gap-1 mt-6">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Lock size={16} />
              Lock Account Until
            </label>
            <div className="flex items-center gap-3">
              <input
                type="datetime-local"
                name="lockUntil"
                value={formData.lockUntil ? new Date(formData.lockUntil).toISOString().slice(0, 16) : ''}
                onChange={handleInputChange}
                className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none flex-1"
              />
              {formData.lockUntil && (
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, lockUntil: null }))}
                  className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center gap-1"
                >
                  <Unlock size={14} />
                  Unlock
                </button>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Leave empty or clear to unlock account
            </p>
          </div>
        </div>
      </DialogContext>
    </div>
  );
};

const FormInput = ({ label, icon, ...props }) => {
  const isError = props.required && !props.value;
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        <span className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isError ? "text-red-500" : "text-gray-400"}`}>
          {icon}
        </span>
        <input
          {...props}
          className={`w-full pl-10 pr-3 py-2 border rounded-lg text-sm outline-none transition-all focus:ring-2 ${isError
            ? "border-red-500 bg-red-50 focus:ring-red-200"
            : "border-gray-300 focus:ring-blue-500"
            }`}
        />
      </div>
      {isError && (
        <span className="text-[10px] text-red-500 font-medium ml-1">Required field</span>
      )}
    </div>
  );
};

export default UsersPage;