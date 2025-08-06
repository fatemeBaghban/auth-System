import AuthForm from '@/components/AuthForm';
import AuthRedirect from '@/components/AuthRedirect';

export default function AuthPage() {
  return (
    <>
      <AuthRedirect />
      <AuthForm />
    </>
  );
}