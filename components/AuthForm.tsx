'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useAuth } from '@/contexts/AuthContext';
import { PhoneSchema, PhoneFormData } from '@/lib/validations/auth';
import styles from '@/app/auth/auth.module.scss';

export default function AuthForm() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [error, setError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<PhoneFormData>({
    resolver: zodResolver(PhoneSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: PhoneFormData) => {
    try {
      setError('');
      await login(data.phoneNumber);
      router.push('/dashboard');
    } catch (err) {
      setError('Failed to login. Please try again.');
      console.error('Login error:', err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.authCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>ورود | ثبت نام</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            {...register('phoneNumber')}
            id="phoneNumber"
            maxLength={11}
            type="tel"
            label="شماره موبایل"
            placeholder="09123456789"
            error={errors.phoneNumber?.message}
            helperText="شماره موبایل  خود را وارد کنید."
          />

          {error && <div className={styles.errorMessage}>{error}</div>}

          <Button
            type="submit"
            loading={isLoading}
            disabled={!isValid}
            className={styles.submitButton}
          >
            ورود | ثبت نام
          </Button>
        </form>

        
      </div>
    </div>
  );
}