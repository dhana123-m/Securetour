import { useState,useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Mail, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { registerUser } from "@/services/api";
import { loginUser } from "@/services/api";
import { verifyEmail } from "@/services/api";
import { Eye, EyeOff } from "lucide-react";



export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const [showOTP, setShowOTP] = useState(false);
const [otp, setOtp] = useState("");
const [passwordStrength, setPasswordStrength] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [passwordRules, setPasswordRules] = useState({
  length: false,
  uppercase: false,
  number: false,
  special: false
});


const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {

  const password = e.target.value;

  setFormData({
    ...formData,
    password: password
  });

  setPasswordRules({
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  });
};

const checkPasswordStrength = (password: string) => {

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  if(/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

  if (strength <= 1) return "Weak";
  if (strength === 2 || strength === 3) return "Moderate";
  return "Strong";
};

  const handleRegister = async (e:any) => {
  e.preventDefault();

  const data = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    phone: formData.phone,
  };

  try {
    const result = await registerUser(data);

    alert("Verification code sent to your email");

    // show OTP input
    setShowOTP(true);

  } catch (error) {
    console.error(error);
    alert("Registration failed");
  }
};

const handleVerify = async () => {
  try {
    const result = await verifyEmail({
      email: formData.email,
      code: otp,
    });

    if (result.message) {
      alert("Email verified successfully");

      setShowOTP(false);
      setIsLogin(true); // switch to login page
    } else {
      alert(result.detail);
    }

  } catch (error) {
    console.error(error);
  }
};

const handleLogin = async (e: any) => {
  e.preventDefault();

  try {
    const result = await loginUser({
      email:formData.email,
      password:formData.password,
    });
    
    console.log("Login response:", result);

    if (result.detail) {
  alert(result.detail);
  return;
}

    console.log(result);

    localStorage.setItem("token", result.access_token);

    alert("Login successful");

    window.location.href = "/dashboard";

  } catch (error) {
    console.error(error);
    alert("Login failed");
  }
};

useEffect(() => {

 const token = localStorage.getItem("token");

 if (!token) return;

 fetch("http://127.0.0.1:8000/api/auth/profile", {
   headers: {
     Authorization: `Bearer ${token}`
   }
 })
 .then(res => res.json())
 .then(data => console.log(data));

}, []);

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  console.log("Form Data:", formData);

  // temporary redirect to dashboard
  window.location.href = "/dashboard";
};
  

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {

  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value
  });

  if (name === "password") {
    setPasswordStrength(checkPasswordStrength(value));
  }
};

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-[100rem] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Branding */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden lg:flex flex-col justify-center space-y-8 bg-gradient-to-br from-info to-success p-16 rounded-3xl min-h-[700px]"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-info">S</span>
                </div>
                <h1 className="font-heading text-5xl text-white">
                  SecureTour
                </h1>
              </div>
              
              <div className="space-y-6">
                <h2 className="font-heading text-4xl text-white leading-tight">
                  Travel with
                  <br />
                  <span className="italic">Confidence</span>
                </h2>
                <p className="font-paragraph text-lg text-white/90 leading-relaxed max-w-md">
                  Join our community of smart travelers who prioritize safety without compromising adventure. Your journey begins here.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
                  <p className="font-heading text-3xl text-white mb-2">50K+</p>
                  <p className="font-paragraph text-sm text-white/80">Active Users</p>
                </div>
                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
                  <p className="font-heading text-3xl text-white mb-2">150+</p>
                  <p className="font-paragraph text-sm text-white/80">Countries</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Auth Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-xl mx-auto"
            >
              <div className="bg-dark-card border border-dark-border p-10 lg:p-12 rounded-3xl">
                {/* Toggle Buttons */}
                <div className="flex gap-2 mb-10 bg-dark-bg p-2 rounded-full">
                  <button
                    onClick={() => setIsLogin(true)}
                    className={`flex-1 py-3 px-6 rounded-full font-paragraph text-base transition-all ${
                      isLogin
                        ? 'bg-info text-dark-bg'
                        : 'text-foreground hover:bg-dark-border'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setIsLogin(false)}
                    className={`flex-1 py-3 px-6 rounded-full font-paragraph text-base transition-all ${
                      !isLogin
                        ? 'bg-info text-dark-bg'
                        : 'text-foreground hover:bg-dark-border'
                    }`}
                  >
                    Register
                  </button>
                </div>

                {/* Form Header */}
                <div className="mb-8">
                  <h2 className="font-heading text-4xl text-foreground mb-3">
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                  </h2>
                  <p className="font-paragraph text-base text-foreground/70">
                    {isLogin
                      ? 'Sign in to continue your secure journey'
                      : 'Join us for a safer travel experience'}
                  </p>
                </div>

                {/* Form */}
<form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-6">
                  <AnimatePresence mode="wait">
                    {!isLogin && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        {/* Name Field */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="name"
                            className="font-paragraph text-sm text-foreground"
                          >
                            Full Name
                          </Label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" />
                            <Input
                              id="name"
                              name="name"
                              type="text"
                              placeholder="John Doe"
                              value={formData.name}
                              onChange={handleInputChange}
                              className="pl-12 h-14 bg-dark-bg border-dark-border focus:border-info rounded-2xl font-paragraph text-foreground placeholder:text-foreground/40"
                              required={!isLogin}
                            />
                          </div>
                        </div>

                        {/* Phone Field */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="phone"
                            className="font-paragraph text-sm text-foreground"
                          >
                            Phone Number
                          </Label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" />
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              placeholder="+1 (555) 123-4567"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="pl-12 h-14 bg-dark-bg border-dark-border focus:border-info rounded-2xl font-paragraph text-foreground placeholder:text-foreground/40"
                              required={!isLogin}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="font-paragraph text-sm text-foreground"
                    >
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-12 h-14 bg-dark-bg border-dark-border focus:border-info rounded-2xl font-paragraph text-foreground placeholder:text-foreground/40"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="password"
                      className="font-paragraph text-sm text-foreground"
                    >
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="enter your password"
                        value={formData.password}
                        onChangeCapture={handlePasswordChange}
                        autoComplete="new-password"
                        className="pl-12 h-12 bg-dark-bg border-dark-border text-foreground rounded-xl"
                        required
                      />
                        <button
    type="button"
    onClick={() => setShowPassword(!     showPassword)}
    className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/50"
  >
    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
  </button>
                      {passwordStrength && (
  <p
    className={`text-sm mt-1 ${
      passwordStrength === "Weak"
        ? "text-red-500"
        : passwordStrength === "Moderate"
        ? "text-yellow-500"
        : "text-green-500"
    }`}
  >
    Password Strength: {passwordStrength}
  </p>
)}

<div className="mt-3 space-y-1 text-sm">

  <p className={passwordRules.length ? "text-green-500" : "text-gray-400"}>
    {passwordRules.length ? "✔" : "⬜"} At least 8 characters
  </p>

  <p className={passwordRules.uppercase ? "text-green-500" : "text-gray-400"}>
    {passwordRules.uppercase ? "✔" : "⬜"} One uppercase letter
  </p>

  <p className={passwordRules.number ? "text-green-500" : "text-gray-400"}>
    {passwordRules.number ? "✔" : "⬜"} One number
  </p>

  <p className={passwordRules.special ? "text-green-500" : "text-gray-400"}>
    {passwordRules.special ? "✔" : "⬜"} One special character
  </p>

</div>
                    </div>
                  </div>
                  {showOTP && (
  <div className="mt-6 space-y-4">
    <Label className="text-foreground">Enter Verification Code</Label>

    <Input
      type="text"
      placeholder="Enter OTP"
      value={otp}
      onChange={(e) => setOtp(e.target.value)}
      className="h-12 bg-dark-bg border-dark-border text-foreground"
    />

    <Button
      onClick={handleVerify}
      className="w-full bg-success text-dark-bg"
    >
      Verify Email
    </Button>
  </div>
)}

                  {/* Forgot Password - Login Only */}
                  {isLogin && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        className="font-paragraph text-sm text-info hover:text-info/80 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full h-14 bg-info hover:bg-info/90 text-dark-bg rounded-2xl font-paragraph text-lg font-bold"
                  >
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </Button>

                  {/* Terms - Register Only */}
                  {!isLogin && (
                    <p className="text-center font-paragraph text-xs text-foreground/60 leading-relaxed">
                      By creating an account, you agree to our{' '}
                      <a href="#terms" className="text-info hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#privacy" className="text-info hover:underline">
                        Privacy Policy
                      </a>
                    </p>
                  )}
                </form>

                {/* Info Box */}
                <div className="mt-8 p-4 bg-info/10 border border-info/30 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/70 text-sm">
                    Your data is encrypted and secure. We never share your information with third parties.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
