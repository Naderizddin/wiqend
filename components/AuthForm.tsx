
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Input from './ui/Input';
import Button from './ui/Button';

interface AuthFormProps {
  onLoginSuccess: () => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === '' || phone.trim() === '') {
        setError('الرجاء إدخال الاسم ورقم الهاتف.');
        return;
    }
    setError('');
    // In a real app, this would trigger sending an SMS/WhatsApp
    console.log(`Sending code to ${phone} for user ${name}`);
    setStep(2);
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(name, phone, code);
    if (success) {
      onLoginSuccess();
    } else {
      setError('كود التفعيل غير صحيح. الكود التجريبي هو 1234');
    }
  };

  return (
    <div className="space-y-4">
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      {step === 1 ? (
        <form onSubmit={handlePhoneSubmit} className="space-y-6">
          <Input id="name" label="الاسم الكامل" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="مثال: خالد الأحمد" />
          <Input id="phone" label="رقم الهاتف" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="مثال: 96512345678" />
          <Button type="submit" className="w-full" isLoading={isLoading}>إرسال كود التفعيل</Button>
        </form>
      ) : (
        <form onSubmit={handleCodeSubmit} className="space-y-6">
          <p className="text-center text-gray-600">تم إرسال كود التفعيل إلى رقمك عبر واتساب.</p>
          <Input id="code" label="كود التفعيل" type="text" value={code} onChange={e => setCode(e.target.value)} required placeholder="----" />
          <Button type="submit" className="w-full" isLoading={isLoading}>تسجيل الدخول</Button>
          <button onClick={() => setStep(1)} type="button" className="text-sm text-center w-full text-gray-500 hover:underline">
            تغيير رقم الهاتف
          </button>
        </form>
      )}
    </div>
  );
};

export default AuthForm;
