'use client';
import { login, logout } from '@/redux/slicer/auth';
import { CheckUser } from '@/utils/authRequests';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

export default function CheckUserFuction() {
  const dispatch = useDispatch();
  const {isUser} = useSelector(state => state.auth);
  const router = useRouter();

  useEffect(() => {
    const checkIsUser = async() => {
        try {
            const data = await CheckUser();
            console.log(data);
            await dispatch(login(data?.user));  
            toast.success(data.message,{autoClose:1000});
            
        } catch (error) {
            await dispatch(logout());
            console.log('Registration error:', error);
            router.push("/login")
            
          }
    }

    checkIsUser();
  }, [dispatch]);




  return null;
}
