import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { SignInForm } from '../components/forms/GetStartedForms.jsx';
import { useUi } from '../lib/ui.js';

export default function SignIn() {
  const { user } = useUi();
  const navigate = useNavigate();
  const { state } = useLocation();
  const back = state?.from || '/my-gullak';

  useEffect(() => {
    document.title = 'Sign in · Gullak';
  }, []);
  useEffect(() => {
    if (user) navigate(back, { replace: true });
  }, [user, back, navigate]);

  return (
    <AuthLayout title={<>Your passport is<br />waiting.</>} sub="4 stamps collected · 8 to go">
      <SignInForm page onSignedIn={() => {}} />
    </AuthLayout>
  );
}
