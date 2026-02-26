"use client"
import { deleteRemuneration, getAllRemuneration } from '@/utils/remunerationRequests';
import React, { useEffect, useState } from 'react';
import {
    Search, Edit3, Trash2, Printer, Plus, Info,
    User, Phone, Hash, Landmark, CreditCard, BookOpen, Eye, FileCheck,
    Code, Wallet,
    IdCard
} from 'lucide-react';
import Link from 'next/link';
import { BACKEND_URL } from '@/constants/localConst';
import { DialogContext } from '@/components/ui/DialogContext';
import { toast } from 'react-toastify';
import UpdateRemunerationDialog from '@/components/remuneration/UpdateRemunerationDialog';
import Loading from '@/components/ui/LoadingUserPage';
import { useSelector } from 'react-redux';
const RemunerationListPage = () => {
    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const [deleteDialog, setDeleteDialog] = useState({ show: false, id: null });
    const [isUpdateRemunerationDialog, setIsUpdateRemunerationDialog] = useState({show:false,data:{}})

    const { loading:isLoading, isUser } = useSelector(state => state.auth);



    const getAllRemunerations = async () => {
        setLoading(true);
        try {
            const response = await getAllRemuneration();
            setData(response.data || []);
        } catch (error) {
            console.error("Error fetching remunerations:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleDeleteRemuneration = async () => {
        try {
            setDeleteDialog({ show: false });
            await deleteRemuneration(deleteDialog.id);
            toast.success("Remuneration deleted successfully!");
            getAllRemunerations(); // Refresh the list after deletion
            setDeleteDialog({ show: false, id: null });
        } catch (error) {
            toast.error("Failed to delete remuneration.");
        }
    }
    useEffect(() => { getAllRemunerations(); }, []);
    const filteredData = data.filter(item =>
        item.examinerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.paperName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (isLoading|| loading || !isUser) return <Loading />;
    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <div className=" mx-auto">

                {/* --- HEADER --- */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Claim Records</h1>
                        <p className="text-slate-500 font-medium">Hover over the info icon for deep insights and attachments</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by name or subject..."
                                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm w-72 shadow-sm focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-2">
                            <Plus size={18} />
                            Create New
                        </Link>
                    </div>
                </div>
                {/* --- TABLE --- */}
                {/* Note: Removed overflow-hidden from here to ensure tooltip isn't clipped */}
                <div className="bg-white rounded-[24px] border border-slate-200 shadow-xl relative">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-200">
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Examiner Detail</th>
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Subject/Paper</th>
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Net Amount</th>
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">UpdatedAt</th>
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Created By</th>
                                <th className="px-6 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredData.map((item) => (
                                <tr key={item._id} className="group hover:bg-blue-50/30 transition-all">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            {/* INFO ICON & HOVER TOOLTIP */}
                                            <div className="relative group/tooltip">
                                                <div className="h-11 w-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover/tooltip:bg-blue-600 group-hover/tooltip:text-white group-hover/tooltip:border-blue-600 transition-all cursor-help shadow-sm">
                                                    <Info size={22} />
                                                </div>
                                                {/* --- ADVANCED TOOLTIP --- */}
                                                <div className="
                                                                absolute left-full top-[-50px] ml-6 w-[400px]
                                                                bg-white rounded-[28px]
                                                                shadow-[0_30px_70px_rgba(0,0,0,0.2)]
                                                                border border-slate-100
                                                                z-[100]
                                                                invisible opacity-0 scale-95
                                                                group-hover/tooltip:visible
                                                                group-hover/tooltip:opacity-100
                                                                group-hover/tooltip:scale-100
                                                                transition-all duration-300
                                                                origin-left
                                                                ">

                                                    <div className="p-6 space-y-6">
                                                        {/* Section: Professional Profile */}
                                                        <div>
                                                            <div className="flex justify-between items-end mb-4">
                                                                <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.2em]">Full Details</h4>
                                                                <span className="text-[10px] font-bold text-slate-400">ID: {item._id}</span>
                                                            </div>
                                                            <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                                                <TooltipRow icon={<Hash size={14} />} label="Examiner No." value={item.examinerNumber} isBold />
                                                                <TooltipRow icon={<User size={14} />} label="Full Name" value={item.examinerName} />
                                                                <TooltipRow icon={<Phone size={14} />} label="Phone" value={item.mobileNumber} />
                                                                <TooltipRow icon={<BookOpen size={14} />} label="Paper Name" value={item.paperName} />
                                                                <TooltipRow icon={<Hash size={14} />} label="Paper Code" value={item.paperCode} />
                                                                <TooltipRow icon={<Hash size={14} />} label="PAN Card" value={item.panNumber} isBold />
                                                                <TooltipRow icon={<Landmark size={14} />} label="Banker" value={item.bankName} />
                                                                <TooltipRow icon={<CreditCard size={14} />} label="A/C Number" value={item.bankAccount} />
                                                                <TooltipRow icon={<User size={14} />} label="Beneficiary" value={item.beneficiaryName} />
                                                                <TooltipRow icon={<Code size={14} />} label="IFSC Code" value={item.ifscCode} isBold />
                                                                <TooltipRow icon={<Wallet size={14} />} label="Total Amount" value={`₹${item.totalAmount?.toLocaleString('en-IN')}`} />
                                                                <TooltipRow icon={<User size={14} />} label="Created By" value={item.createdBy?.username || "Unknown User"} />
                                                                <TooltipRow icon={<User size={14} />} label="Creator" value={item.createdBy?.name || "Unknown User"} />
                                                            </div>
                                                        </div>
                                                        {/* Section: Attachments Preview */}
                                                        <div>
                                                            <h4 className="text-[11px] font-black text-blue-600 uppercase tracking-[0.2em] mb-4">Verification Media</h4>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                <AttachmentCard label="PAN Card" url={`${BACKEND_URL}${item.panFile}`} />
                                                                <AttachmentCard label="Cancel Cheque" url={`${BACKEND_URL}${item.chequeFile}`} />
                                                            </div>
                                                        </div>
                                                        {/* Timestamps */}
                                                        <div className="text-[10px] flex justify-between items-center text-slate-400 mt-4 border-t border-slate-100 pt-4">
                                                            <span>Created: {new Date(item.createdAt?.$date || item.createdAt).toLocaleString()}</span>
                                                            <span className="ml-4">Updated: {new Date(item.updatedAt?.$date || item.updatedAt).toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-900 leading-none">{item.examinerName}</p>
                                                <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 text-[10px] font-black px-2.5 py-1 rounded-lg mt-1.5 uppercase">
                                                    <IdCard size={10} /> {item.examinerNumber}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="text-sm font-bold text-slate-700">{item.paperName}</p>
                                        <div className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 text-[10px] font-black px-2.5 py-1 rounded-lg mt-1.5 uppercase">
                                            <BookOpen size={10} /> {item.paperCode}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-slate-900 tracking-tight">₹{item.totalAmount?.toLocaleString('en-IN')}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-sm font-bold text-slate-700">{new Date(item.updatedAt?.$date || item.updatedAt).toLocaleDateString()}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-sm font-bold text-slate-700">{item.createdBy?.username || "Unknown User"}</span>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex justify-end gap-1">
                                            <Link href={`/remuneration/${item._id}`} target='_blank' className="p-2.5 hover:text-blue-800 text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Printer size={18} /></Link>

                                            <button onClick={() => setIsUpdateRemunerationDialog({show:true,data:item})} className="p-2.5 cursor-pointer text-amber-500 hover:text-amber-700 hover:bg-amber-50 rounded-xl transition-all"><Edit3 size={18} /></button>

                                            <button onClick={() => setDeleteDialog({ show: true, id: item._id })} className="p-2.5 text-rose-500 hover:text-rose-700 cursor-pointer hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- DELETE CONFIRMATION DIALOG --- */}
            <DialogContext showDialog={deleteDialog.show} Icon={Trash2} submitColor='red' title={"Delete Remuneration!"} onClose={() => setDeleteDialog({ show: false, id: null })} onSubmit={handleDeleteRemuneration} closeOnOutsideClick={true} submitText='Delete' >
                <p className="text-sm text-slate-600">Are you sure you want to delete this remuneration record? This action cannot be undone.</p>
            </DialogContext>

            <UpdateRemunerationDialog isOpen={isUpdateRemunerationDialog.show} SetDialog={setIsUpdateRemunerationDialog} data={isUpdateRemunerationDialog.data} reFetchData={getAllRemunerations} />
        </div>
    );
};
// --- COMPONENT: ATTACHMENT PREVIEW CARD ---
const AttachmentCard = ({ label, url }) => {
    if (!url) {
        return (
            <div className="group/img relative aspect-video bg-slate-100 rounded-xl border border-slate-200 overflow-hidden cursor-not-allowed">
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                    <FileCheck size={20} />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] text-white font-black uppercase flex items-center gap-1">
                        No File
                    </span>
                </div>
            </div>
        );
    }
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group/img relative aspect-video bg-slate-100 rounded-xl border border-slate-200 overflow-hidden"
        >
            <img src={url} alt={label} className="w-full h-full object-cover transition-transform group-hover/img:scale-110" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-[10px] text-white font-black uppercase flex items-center gap-1">
                    <Eye size={12} /> View {label}
                </span>
            </div>
        </a>
    );
};
// --- COMPONENT: TOOLTIP ROW ---
const TooltipRow = ({ icon, label, value, isBold = false }) => (
    <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-slate-400">
            <div className="w-4 h-4 flex items-center justify-center">{icon}</div>
            <span className="text-[11px] font-bold text-slate-500/70 uppercase tracking-wide">{label}</span>
        </div>
        <span className={`text-[11px] text-slate-800 truncate max-w-[180px] ${isBold ? 'font-black' : 'font-bold'}`}>
            {value || 'Not Provided'}
        </span>
    </div>
);
export default RemunerationListPage;