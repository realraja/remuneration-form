'use client';

import { useState } from 'react';
import { 
  Upload, FileText, User, FileCheck, 
  Building2, CreditCard, Trash2, Save, 
  List
} from 'lucide-react';
import { useSelector } from 'react-redux';
import Loading from '@/components/ui/LoadingUserPage';
import { toast } from 'react-toastify';
import { createRemuneration } from '@/utils/remunerationRequests';
import Link from 'next/link';

export default function Home() {
  const [formData, setFormData] = useState({
    examinerNumber: '', examinerName: '', mobileNumber: '',
    paperName: '', paperCode: '', totalAmount: '',
    bankAccount: '', beneficiaryName: '', ifscCode: '',
    bankName: '', panNumber: '', panFile: null, chequeFile: null
  });

  const [panPreview, setPanPreview] = useState('');
  const [chequePreview, setChequePreview] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const { loading, isUser } = useSelector(state => state.auth);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      // Logic for preview
      const reader = new FileReader();
      reader.onload = (event) => {
        if (type === 'pan') {
          setFormData(prev => ({ ...prev, panFile: file }));
          setPanPreview(event.target.result);
        } else {
          setFormData(prev => ({ ...prev, chequeFile: file }));
          setChequePreview(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = (type) => {
    if (type === 'pan') {
      setFormData(prev => ({ ...prev, panFile: null }));
      setPanPreview('');
    } else {
      setFormData(prev => ({ ...prev, chequeFile: null }));
      setChequePreview('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Front-end Validation for files
    if (!formData.panFile || !formData.chequeFile) {
      return toast.error("Please upload both PAN and Cheque files.");
    }

    setIsGenerating(true);
    const toastId = toast.loading("Submitting claim...");

    try {
      // 2. Prepare FormData
      const submissionData = new FormData();
      
      // Append all text fields
      Object.entries(formData).forEach(([key, value]) => {
        // Skip the file keys in the loop, we will append them manually to ensure correct keys
        if (key !== 'panFile' && key !== 'chequeFile' && value) {
          submissionData.append(key, value);
        }
      });

      // 3. Append Files with keys matching Backend (pan and cheque)
      submissionData.append('pan', formData.panFile);
      submissionData.append('cheque', formData.chequeFile);

      // 4. API Call
      const response = await createRemuneration(submissionData);
      
      toast.update(toastId, { 
        render: response.message || "Claim submitted successfully!", 
        type: "success", 
        isLoading: false, 
        autoClose: 3000 
      });

      resetForm(); // Clear form on success
      window.open('/remuneration/' + response.data._id, '_blank'); // Navigate to the claim details page
    } catch (error) {
      toast.update(toastId, { 
        render: error.response?.data?.message || error.message || "Failed to submit claim.", 
        type: "error", 
        isLoading: false, 
        autoClose: 3000 
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const resetForm = () => {
    setFormData({
      examinerNumber: '', examinerName: '', mobileNumber: '',
      paperName: '', paperCode: '', totalAmount: '',
      bankAccount: '', beneficiaryName: '', ifscCode: '',
      bankName: '', panNumber: '', panFile: null, chequeFile: null
    });
    setPanPreview('');
    setChequePreview('');
  };

  if (loading || !isUser) return <Loading />;

  return (
    <div className="bg-slate-50 p-4 md:p-6 font-sans">
      <div className="w-full mx-auto">
        <div className="flex items-center justify-between mb-8 p-5 rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-4 z-40">
  {/* Left Section: Branding & Title */}
  <div className="flex items-center gap-4">
    <div className="relative">
      <div className="p-3 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
        <FileText className="w-6 h-6 text-white" />
      </div>
      {/* Subtle decorative ring */}
      <div className="absolute -inset-1 border border-indigo-100 rounded-xl -z-10 animate-pulse" />
    </div>
    
    <div>
      <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">
        Examiner Remuneration
      </h1>
      <div className="flex items-center gap-2 mt-1.5">
        <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          Digital Submission Portal
        </p>
      </div>
    </div>
  </div>

  {/* Right Section: Actions */}
  <div className="hidden md:flex items-center gap-3">
    <button 
      type="button" 
      onClick={resetForm} 
      className="px-4 py-2 cursor-pointer text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all text-xs font-black uppercase tracking-widest"
    >
      Clear
    </button>

    <Link 
      href="/remunerations"
      className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-200 transition-all border border-slate-200"
    >
      <List className="w-4 h-4" />
      View Records
    </Link>

    <button 
      form="claimForm"
      type="submit" 
      disabled={isGenerating} 
      className="px-8 py-2.5 cursor-pointer bg-indigo-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
    >
      {isGenerating ? (
        <div className="w-4 h-4 curp border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <Save className="w-4 h-4" />
      )}
       Save
    </button>
  </div>
</div>

        <form id="claimForm" onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between flex-col md:flex-row gap-6">
              {/* Personal Info */}
              <div className="bg-white w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-l-4 border-blue-600 px-5 py-3 bg-slate-50/50 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Personal Info</h3>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Examiner ID*</label>
                    <input type="text" name="examinerNumber" value={formData.examinerNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Mobile*</label>
                    <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required maxLength="10" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Full Name*</label>
                    <input type="text" name="examinerName" value={formData.examinerName} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required />
                  </div>
                </div>
              </div>

              {/* Claim Details */}
              <div className="bg-white w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-l-4 border-blue-600 px-5 py-3 bg-slate-50/50 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Claim Details</h3>
                </div>
                <div className="p-5 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Paper Code</label>
                    <input type="text" name="paperCode" value={formData.paperCode} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Amount*</label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-2 text-slate-400 text-sm">₹</span>
                      <input type="number" name="totalAmount" value={formData.totalAmount} onChange={handleChange} className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none font-bold" required />
                    </div>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Paper/Subject Name</label>
                    <input type="text" name="paperName" value={formData.paperName} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between flex-col md:flex-row gap-6">
              {/* Banking */}
              <div className="bg-white w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-l-4 border-blue-600 px-5 py-3 bg-slate-50/50 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Banking</h3>
                </div>
                <div className="p-5 grid grid-cols-2 gap-4">
                  <div className="col-span-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Bank Name*</label>
                    <input type="text" name="bankName" value={formData.bankName} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Account No*</label>
                    <input type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">IFSC Code*</label>
                    <input type="text" name="ifscCode" value={formData.ifscCode} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none uppercase" required />
                  </div>
                  <div className="col-span-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Beneficiary Name*</label>
                    <input type="text" name="beneficiaryName" value={formData.beneficiaryName} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none" required />
                  </div>
                </div>
              </div>

              {/* KYC Documents */}
              <div className="bg-white w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-l-4 border-blue-600 px-5 py-3 bg-slate-50/50 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">KYC Documents</h3>
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">PAN Number*</label>
                    <input type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-md outline-none uppercase" required maxLength="10" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {/* PAN Upload */}
                    {!panPreview ? (
                      <label className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center bg-slate-50 hover:bg-blue-50 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4 text-blue-500 mb-1" />
                        <span className="text-[10px] font-bold text-slate-500">UPLOAD PAN</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'pan')} />
                      </label>
                    ) : (
                      <div className="h-24 relative rounded-lg overflow-hidden border border-slate-200 group">
                        <img src={panPreview} className="w-full h-full object-cover" alt="PAN Preview" />
                        <button type="button" onClick={() => clearFile('pan')} className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}

                    {/* Cheque Upload */}
                    {!chequePreview ? (
                      <label className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center bg-slate-50 hover:bg-blue-50 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4 text-blue-500 mb-1" />
                        <span className="text-[10px] font-bold text-slate-500">UPLOAD CHEQUE</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'cheque')} />
                      </label>
                    ) : (
                      <div className="h-24 relative rounded-lg overflow-hidden border border-slate-200 group">
                        <img src={chequePreview} className="w-full h-full object-cover" alt="Cheque Preview" />
                        <button type="button" onClick={() => clearFile('cheque')} className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="gap-2 w-full flex md:hidden mt-4">
              <button type="button" onClick={resetForm} className="flex-1 px-6 py-2.5 text-slate-400 font-bold uppercase">Clear</button>
              <button type="submit" disabled={isGenerating} className="flex-1 px-8 py-2.5 bg-blue-600 text-white rounded-lg font-bold uppercase flex items-center justify-center gap-2">
                {isGenerating ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}