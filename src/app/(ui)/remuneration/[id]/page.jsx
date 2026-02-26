"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  Printer, 
  ArrowLeft, 
  CheckCircle2, 
  Landmark, 
  FileText, 
  UserCircle,
  ShieldCheck
} from 'lucide-react';

// Utils & Constants
import { getSingleRemuneration } from '@/utils/remunerationRequests';
import Loading from '@/components/ui/LoadingUserPage';
import { BACKEND_URL } from '@/constants/localConst';
import { phoneLogoImg } from '@/constants/websiteData';

// Helper for professional date formatting
const formatDate = (dateString) => {
    if (!dateString) return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

export default function RemunerationDetailPage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();
    const router = useRouter();
    const id = params.id;

    const fetchRemunerationData = async () => {
        try {
            const response = await getSingleRemuneration(id);
            setData({ 
                ...response.data, 
                panFile: `${BACKEND_URL}${response.data.panFile}`, 
                chequeFile: `${BACKEND_URL}${response.data.chequeFile}` 
            });
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchRemunerationData();
    }, [id]);

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <Loading />;
    
    if (!data) return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-500">
            <FileText size={48} className="mb-4 text-slate-300" />
            <p className="text-lg font-medium">Remuneration record not found.</p>
            <button onClick={() => router.back()} className="mt-4 text-blue-600 hover:underline">Go Back</button>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/50 pb-12 print:bg-white print:pb-0">
            {/* --- ACTION BAR (Screen Only) --- */}
            <div className="print:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md px-6 py-4">
                <div className="max-w-5xl mx-auto flex justify-center items-center">
                    <div className="flex gap-3">
                        <button
                            onClick={handlePrint}
                            className="bg-blue-700 hover:bg-blue-800 cursor-pointer text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95"
                        >
                            <Printer size={16} />
                            Print 
                        </button>
                    </div>
                </div>
            </div>

            {/* --- DOCUMENT CONTAINER --- */}
            <div className="max-w-[210mm] mx-auto print:max-w-none print:w-full">
                <div className="printable-content bg-white shadow-xl print:shadow-none border border-slate-100 print:border-none p-[10mm] md:p-[15mm] min-h-[297mm] relative flex flex-col">
                    
                    {/* 1. Header Section */}
                    <header className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
                        <div className="flex items-center gap-4">
                            <img src={phoneLogoImg} className='h-16 w-auto object-contain' alt="Institute Logo" />
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight leading-none">Remuneration</h1>
                                <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-1">Claim Statement</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100 mb-2">
                                <CheckCircle2 size={12} />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Official Copy</span>
                            </div>
                            <div className="text-xs text-slate-500 space-y-1 text-right">
                                <p>Date: <span className="font-mono text-slate-900">{formatDate(new Date())}</span></p>
                                <p>Ref ID: <span className="font-mono text-slate-900">{data._id}</span></p>
                            </div>
                        </div>
                    </header>

                    {/* 2. Main Content Grid */}
                    <div className="grid grid-cols-2 gap-x-12 gap-y-8 mb-8">
                        
                        {/* Examiner Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-400 border-b border-slate-100 pb-2 mb-3">
                                <UserCircle size={14} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Examiner Details</h3>
                            </div>
                            <dl className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                                <dt className="text-slate-500">Name</dt>
                                <dd className="font-semibold text-slate-900">{data.examinerName}</dd>
                                
                                <dt className="text-slate-500">Examiner ID</dt>
                                <dd className="font-mono text-slate-700">{data.examinerNumber}</dd>
                                
                                <dt className="text-slate-500">Contact</dt>
                                <dd className="font-mono text-slate-700">{data.mobileNumber}</dd>
                            </dl>
                        </div>

                        {/* Paper Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-400 border-b border-slate-100 pb-2 mb-3">
                                <FileText size={14} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Assignment Details</h3>
                            </div>
                            <dl className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                                <dt className="text-slate-500">Subject</dt>
                                <dd className="font-semibold text-slate-900">{data.paperName}</dd>
                                
                                <dt className="text-slate-500">Paper Code</dt>
                                <dd className="font-mono text-slate-700 bg-slate-50 inline-block px-1 rounded">{data.paperCode}</dd>
                            </dl>
                        </div>

                        {/* Bank Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-400 border-b border-slate-100 pb-2 mb-3">
                                <Landmark size={14} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Banking Details</h3>
                            </div>
                            <dl className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                                <dt className="text-slate-500">Bank</dt>
                                <dd className="font-semibold text-slate-900">{data.bankName}</dd>
                                
                                <dt className="text-slate-500">Beneficiary</dt>
                                <dd className="text-slate-700 uppercase">{data.beneficiaryName}</dd>
                                
                                <dt className="text-slate-500">Account</dt>
                                <dd className="font-mono text-slate-900 tracking-wide">{data.bankAccount}</dd>
                                
                                <dt className="text-slate-500">IFSC</dt>
                                <dd className="font-mono text-slate-900">{data.ifscCode}</dd>
                            </dl>
                        </div>

                        {/* Tax Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-slate-400 border-b border-slate-100 pb-2 mb-3">
                                <ShieldCheck size={14} />
                                <h3 className="text-xs font-bold uppercase tracking-widest">Tax Information</h3>
                            </div>
                            <dl className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                                <dt className="text-slate-500">PAN No.</dt>
                                <dd className="font-mono font-bold text-slate-900 tracking-wide">{data.panNumber}</dd>
                            </dl>
                        </div>
                    </div>

                    {/* 3. Financial Summary */}
                    <div className="my-6 bg-slate-50 border border-slate-200 rounded-lg p-6 flex justify-between items-center print:bg-white print:border-slate-900 print:border-2">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Payable Amount</p>
                            <p className="text-xs text-slate-500">Inclusive of all allowances</p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-black text-slate-900 tracking-tight">
                                <span className="text-lg font-medium text-slate-400 mr-1">₹</span>
                                {data.totalAmount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>

                    {/* 4. Attachments Section */}
                    <div className="mb-auto mt-8">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                            <span className="w-4 border-b border-slate-300"></span> 
                            Attached Proofs 
                            <span className="flex-grow border-b border-slate-300"></span>
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="group">
                                <p className="text-[10px] text-slate-500 font-medium mb-2 uppercase text-center">PAN Card Copy</p>
                                <div className="h-40 border border-slate-200 rounded p-2 flex items-center justify-center bg-white relative overflow-hidden">
                                    <img src={data.panFile} className="max-w-full max-h-full object-contain" alt="PAN" />
                                </div>
                            </div>
                            <div className="group">
                                <p className="text-[10px] text-slate-500 font-medium mb-2 uppercase text-center">Cancelled Cheque</p>
                                <div className="h-40 border border-slate-200 rounded p-2 flex items-center justify-center bg-white relative overflow-hidden">
                                    <img src={data.chequeFile} className="max-w-full max-h-full object-contain" alt="Cheque" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 5. Footer / Signatures */}
                    <div className="mt-12 pt-4">
                        <div className="grid grid-cols-2 gap-12">
                            <div className="pt-8">
                                <div className="h-10 border-b border-slate-900 border-dashed mb-2 w-3/4"></div>
                                <p className="text-xs font-bold text-slate-900 uppercase">Examiner Signature</p>
                                <p className="text-[10px] text-slate-500">I certify the above details are correct.</p>
                            </div>
                            <div className="pt-8 text-right flex flex-col items-end">
                                <div className="h-10 border-b border-slate-900 border-dashed mb-2 w-3/4"></div>
                                <p className="text-xs font-bold text-slate-900 uppercase">Accounts / Verifier</p>
                                <p className="text-[10px] text-slate-500">Authorized Signatory</p>
                            </div>
                        </div>
                        
                        {/* Legal/System Footer */}
                        {/* <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400">
                            <p>System Generated Report • {new Date().getFullYear()} © Institute Name</p>
                            <p>Page 1 of 1</p>
                        </div> */}
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style jsx global>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 0;
                    }
                    html, body {
                        background: white;
                        height: 100%;
                        overflow: hidden;
                    }
                    /* Hide everything except the printable content */
                    body > *:not(.min-h-screen) {
                        display: none;
                    }
                    .printable-content {
                        width: 210mm;
                        height: 297mm;
                        position: absolute;
                        top: 0;
                        left: 0;
                        margin: 0;
                        padding: 15mm 15mm !important;
                        border: none !important;
                        box-shadow: none !important;
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                }
            `}</style>
        </div>
    );
}