import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Login - AI Sales Trainer',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
            AI Sales Trainer
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Sign in to your account
          </p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
