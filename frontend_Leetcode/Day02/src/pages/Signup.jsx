// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';


// // schema Validation
// const signupSchema = z.object({
//   firstName: z.string().min(3, "Minimum character should be 3"),
//   emailId: z.string().email("Invalid Email"),
//   password: z.string().min(8, "Your password is too weak")
// });

// function Signup() { 
//   const {
//     register, 
//     handleSubmit,
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(signupSchema) });

//   const onSubmit = (data) => {
//     console.log(data);

//     // Backend data ko send kar dena chaiye?
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4"> {/* Centering container */}
//       <div className="card w-96 bg-base-100 shadow-xl"> {/* Existing card styling */}
//         <div className="card-body">
//           <h2 className="card-title justify-center text-3xl">Leetcode</h2> {/* Centered title */}
//           <form onSubmit={handleSubmit(onSubmit)}>
//             {/* Existing form fields */}
//             <div className="form-control">
//               <label className="label mb-1">
//                 <span className="label-text">First Name</span>
//               </label>
//               <input
//                 type="text"
//                 placeholder="John"
//                 className={`input input-bordered ${errors.firstName && 'input-error'}`}
//                 {...register('firstName')}
//               />
//               {errors.firstName && (
//                 <span className="text-error">{errors.firstName.message}</span>
//               )}
//             </div>

//             <div className="form-control  mt-4">
//               <label className="label mb-1">
//                 <span className="label-text">Email</span>
//               </label>
//               <input
//                 type="email"
//                 placeholder="john@example.com"
//                 className={`input input-bordered ${errors.emailId && 'input-error'}`}
//                 {...register('emailId')}
//               />
//               {errors.emailId && (
//                 <span className="text-error">{errors.emailId.message}</span>
//               )}
//             </div>

//             <div className="form-control mt-4">
//               <label className="label mb-1">
//                 <span className="label-text">Password</span>
//               </label>
//               <input
//                 type="password"
//                 placeholder="••••••••"
//                 className={`input input-bordered ${errors.password && 'input-error'}`}
//                 {...register('password')}
//               />
//               {errors.password && (
//                 <span className="text-error">{errors.password.message}</span>
//               )}
//             </div>

//             <div className="form-control mt-6 flex justify-center">
//               <button
//                 type="submit"
//                 className="btn btn-primary"
//               >
//                 Sign Up
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Signup;







import { useState, useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Eye, EyeOff, Check, X } from 'lucide-react';

// ---------- Schema ----------
const signupSchema = z
  .object({
    firstName: z.string().min(3, 'Minimum 3 characters required'),
    emailId: z.string().email('Invalid email address'),
    password: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'One uppercase letter')
      .regex(/[a-z]/, 'One lowercase letter')
      .regex(/[0-9]/, 'One number')
      .regex(/[^A-Za-z0-9]/, 'One special character (e.g. !@#$%)'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// ---------- Password strength checker ----------
const getPasswordStrength = (password = '') => ({
  length: password.length >= 8,
  uppercase: /[A-Z]/.test(password),
  lowercase: /[a-z]/.test(password),
  number: /[0-9]/.test(password),
  special: /[^A-Za-z0-9]/.test(password),
});

// ---------- Component ----------
export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const hideTimeoutRef = useRef(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      emailId: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');
  const strength = getPasswordStrength(passwordValue);

  const onSubmit = async (data) => {
    // TODO: Send data to your backend
    console.log('Form Data:', data);
  };

  // ---------- Smooth tooltip logic ----------
  const showHints = () => {
    clearTimeout(hideTimeoutRef.current);
    setHintsOpen(true);
  };

  const hideHints = () => {
    hideTimeoutRef.current = setTimeout(() => setHintsOpen(false), 150);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body px-8 py-8">
          {/* Header */}
          <h2 className="card-title justify-center text-3xl font-bold tracking-tight">
            Leetcode
          </h2>
          <p className="text-center text-sm text-base-content/70 mb-6">
            Create your account
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* First Name */}
            <div className="form-control mb-4">
              <label className="label pb-1">
                <span className="label-text font-medium">First Name</span>
              </label>
              <input
                type="text"
                placeholder="John"
                className={`input input-bordered w-full ${errors.firstName ? 'input-error' : ''}`}
                {...register('firstName')}
              />
              {errors.firstName && (
                <span className="label-text-alt text-error mt-1">
                  {errors.firstName.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="form-control mb-4">
              <label className="label pb-1">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`}
                {...register('emailId')}
              />
              {errors.emailId && (
                <span className="label-text-alt text-error mt-1">
                  {errors.emailId.message}
                </span>
              )}
            </div>

            {/* Password with smooth tooltip */}
            <div
              className="form-control mb-2 relative"
              onMouseEnter={showHints}
              onMouseLeave={hideHints}
            >
              <label className="label pb-1">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
                  {...register('password')}
                  onFocus={showHints}
                  onBlur={hideHints}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-base-content/60 hover:text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <span className="label-text-alt text-error mt-1">
                  {errors.password.message}
                </span>
              )}

              {/* Animated tooltip */}
              <div
                className={`absolute top-full left-0 mt-1 z-10 w-full bg-base-200 border border-base-300 rounded-lg p-3 shadow-lg 
                  transition-all duration-300 ease-out transform origin-top
                  ${hintsOpen
                    ? 'opacity-100 scale-y-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-y-95 -translate-y-2 pointer-events-none'
                  }`}
                onMouseEnter={showHints}
                onMouseLeave={hideHints}
              >
                <div className="space-y-1">
                  {[
                    { label: 'At least 8 characters', met: strength.length },
                    { label: 'One uppercase letter', met: strength.uppercase },
                    { label: 'One lowercase letter', met: strength.lowercase },
                    { label: 'One number', met: strength.number },
                    { label: 'One special character', met: strength.special },
                  ].map((req) => (
                    <div key={req.label} className="flex items-center gap-2 text-xs">
                      {req.met ? (
                        <Check size={14} className="text-success" />
                      ) : (
                        <X size={14} className="text-error" />
                      )}
                      <span className={req.met ? 'text-success' : 'text-base-content/60'}>
                        {req.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-control mb-6">
              <label className="label pb-1">
                <span className="label-text font-medium">Confirm Password</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`input input-bordered w-full pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                  {...register('confirmPassword')}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-base-content/60 hover:text-base-content"
                  onClick={() => setShowConfirm(!showConfirm)}
                  tabIndex={-1}
                >
                  {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="label-text-alt text-error mt-1">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`btn btn-primary w-full ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm mt-6 text-base-content/70">
            Already have an account?{' '}
            <a href="/login" className="link link-primary font-medium">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}