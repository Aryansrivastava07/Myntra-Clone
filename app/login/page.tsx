"use client"
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import FormCard from '../components/FormCard'
import { useAuthStore } from '../store/authStore'
import { useRouter } from 'next/navigation'

const Login = () => {
  const [OtpSent, setOtpSent] = useState(false);
  const login = useAuthStore((state: any) => state.login);
  const router = useRouter();
  const formSchema = [
    {
      id: 'phone',
      name: 'phone',
      type: 'text',
      placeHolder: 'Enter phone number'
    },
    {
      id: 'submit',
      type: 'submit',
      value: 'Login'
    },
    {
      id: 'clear',
      type: 'reset',
      value: 'Clear'
    }
  ]
  const OTPSchema = [
    {
      id: 'otp',
      name: 'otp',
      type: 'number',
      placeHolder: 'Enter OTP'
    },
    {
      id: 'submit',
      type: 'submit',
      value: 'Confirm'
    },
    {
      id: 'clear',
      type: 'reset',
      value: 'Clear'
    }
  ]
  const [formData, setFormData] = useState({
    phone: '',
    otp: ''
  });

  function handleFormSubmit(e: any) {
    e.preventDefault();
    const isEmpty = formData.phone == '';
    const isInvalid = (formData.phone.replace(/\D/g, "")).length != 10;
    if (isEmpty || isInvalid) {
      console.log(isEmpty || isInvalid);
      setFormData((prev: any) => ({ ...prev, phone: '' }))
      return;
    }
    setFormData((prev: any) => ({ ...prev, phone: formData.phone.replace(/\D/g, "") }))
    return sendOTP(formData.phone);
  }

  async function handleOTPSubmit(e: any) {
    e.preventDefault();
    const isEmpty = formData.otp == '';
    const isInvalid = formData.otp.length != 6;
    if (isEmpty || isInvalid) {
      setFormData((prev: any) => ({ ...prev, otp: '' }))
      return;
    }
    const otp = formData.otp;
    const phone = formData.phone;
    const res = await fetch('/api/login/verifyOTP', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({phone, otp }),
    });
    if (!res.ok) {
      console.log(res);
      return;
    }
    const json = await res.json();
    console.log(json)
    const User = json.profile;
    login(User);
    router.push('/');
    return;
  }

  async function sendOTP(phone: string) {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone }),
    });
    if (res.ok) {
      console.log(await res.json())
      return setOtpSent(true);
    }
  }

  return (
    <div>
      <Navbar />
      <div className="min-h-[88vh] flex items-center justify-center bg-[#fdeef0]">
        {!(OtpSent) &&
          <FormCard formSchema={formSchema} title='Login or Signup' formData={formData} setFormData={setFormData} handleSubmit={handleFormSubmit} />
        }
        {(OtpSent) &&
          <FormCard formSchema={OTPSchema} title='Confirm OTP' formData={formData} setFormData={setFormData} handleSubmit={handleOTPSubmit} />
        }
      </div>
    </div>
  )
}

export default Login