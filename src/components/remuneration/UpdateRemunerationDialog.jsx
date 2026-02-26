'use client';

import { useEffect, useState } from 'react';
import { 
  Upload, User, FileCheck, 
  Building2, CreditCard, Trash2, Save,
  Edit, 
} from 'lucide-react';
import { toast } from 'react-toastify';
import { DialogContext } from '../ui/DialogContext';
import { BACKEND_URL } from '@/constants/localConst';
import { updateRemuneration } from '@/utils/remunerationRequests';

export default function UpdateRemunerationDialog({isOpen,SetDialog,data,reFetchData}) {
  const [formData, setFormData] = useState({
    id: data?._id || '', examinerNumber: data?.examinerNumber || '', examinerName: data?.examinerName || '', mobileNumber: data?.mobileNumber || '',
    paperName: data?.paperName || '', paperCode: data?.paperCode || '', totalAmount: data?.totalAmount || '',
    bankAccount: data?.bankAccount || '', beneficiaryName: data?.beneficiaryName || '', ifscCode: data?.ifscCode || '',
    bankName: data?.bankName || '', panNumber: data?.panNumber || '', panFile: null, chequeFile: null
  });

  const [panPreview, setPanPreview] = useState(`${BACKEND_URL}${data?.panFile || ''}`);
  const [chequePreview, setChequePreview] = useState(`${BACKEND_URL}${data?.chequeFile || ''}`);

  useEffect(() => {
    if (data) {
      setFormData({
        id: data._id || '', examinerNumber: data.examinerNumber || '', examinerName: data.examinerName || '', mobileNumber: data.mobileNumber || '',
        paperName: data.paperName || '', paperCode: data.paperCode || '', totalAmount: data.totalAmount || '',
        bankAccount: data.bankAccount || '', beneficiaryName: data.beneficiaryName || '', ifscCode: data.ifscCode || '',
        bankName: data.bankName || '', panNumber: data.panNumber || '', panFile: null, chequeFile: null
      });
      setPanPreview(`${BACKEND_URL}${data.panFile || ''}`);
      setChequePreview(`${BACKEND_URL}${data.chequeFile || ''}`);
    }
    }, [data]);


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

          // 1. Front-end Validation for files
    if (formData.panFile) {
        submissionData.append('pan', formData.panFile);
    }

        // 1. Front-end Validation for files
    if (formData.chequeFile) {
      submissionData.append('cheque', formData.chequeFile);
    }
      // 3. Append Files with keys matching Backend (pan and cheque)

      // 4. API Call
      const response = await updateRemuneration(submissionData, formData.id);
      
      toast.update(toastId, { 
        render: response.message || "Claim updated successfully!", 
        type: "success", 
        isLoading: false, 
        autoClose: 3000 
      });

      reFetchData(); // Refresh the data in the parent component
      SetDialog({show:false,data:{}}); // Close the dialog

      window.open('/remuneration/' + response.data._id, '_blank'); // Navigate to the claim details page
    } catch (error) {
      toast.update(toastId, { 
        render: error.response?.data?.message || error.message || "Failed to update claim.", 
        type: "error", 
        isLoading: false, 
        autoClose: 3000 
      });
    }
  };




  return (
    <DialogContext onSubmit={handleSubmit} Icon={Edit} showDialog={isOpen} onClose={() => SetDialog({show:false,data:{}})} title="Update Remuneration" submitText="Save Changes" submitColor="green" isLoading={false} width='max-w-7xl' >
      <div className="w-full mx-auto">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between flex-col md:flex-row gap-6">
              {/* Personal Info */}
              <div className="bg-white w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="border-l-4 border-blue-600 px-5 py-3 bg-slate-50/50 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider ">Personal Info</h3>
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

          </div>
      </div>
    </DialogContext>
  );
}