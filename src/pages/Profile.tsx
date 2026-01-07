import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Bell,
  Shield,
  CreditCard,
  Download,
  LogOut,
  Camera,
  Save,
  Trash2,
  Check,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal from '@/components/common/Modal';
import TwoFactorModal from '@/components/profile/TwoFactorModal';
import PlanSelectionModal from '@/components/profile/PlanSelectionModal';

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  bio: z.string().max(200, 'Bio must be less than 200 characters').optional(),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    'profile' | 'security' | 'notifications' | 'billing'
  >('profile');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [is2FAModalOpen, setIs2FAModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState(() => {
    return localStorage.getItem('user_plan') || 'pro';
  });
  const [is2FAEnabled, setIs2FAEnabled] = useState(() => {
    return localStorage.getItem('2fa_enabled') === 'true';
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReport: true,
    monthlyReport: true,
    budgetAlerts: true,
    goalReminders: true,
  });

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      bio: 'Passionate about financial freedom and smart investing.',
    },
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  // Plan details
  const planDetails = {
    free: { name: 'Free', price: 0 },
    pro: { name: 'Pro', price: 999 },
    enterprise: { name: 'Enterprise', price: 4999 },
  };

  const onProfileSubmit = async (data: ProfileFormData) => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  const onPasswordSubmit = async (data: PasswordFormData) => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      passwordForm.reset();
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem('finsight_auth_token');
    localStorage.removeItem('finsight_user');
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    localStorage.clear();
    navigate('/');
  };

  const handle2FASuccess = () => {
    setIs2FAEnabled(true);
    localStorage.setItem('2fa_enabled', 'true');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDisable2FA = () => {
    setIs2FAEnabled(false);
    localStorage.removeItem('2fa_enabled');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSelectPlan = (planId: string) => {
    setCurrentPlan(planId);
    localStorage.setItem('user_plan', planId);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
            Account Settings
          </h1>
          <p className="text-slate-400 mt-1">
            Manage your account preferences and settings
          </p>
        </div>
        {showSuccess && (
          <div className="flex items-center gap-2 px-4 py-2 bg-success-500/10 border border-success-500/20 rounded-xl animate-slide-in">
            <Check className="w-5 h-5 text-success-400" />
            <span className="text-success-400 text-sm font-medium">
              Changes saved successfully!
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-800">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-primary-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Avatar Section */}
          <Card className="p-6 lg:col-span-1">
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-gradient-to-br from-primary-600 to-success-600 rounded-full flex items-center justify-center text-5xl font-bold text-white">
                  JD
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-slate-800 hover:bg-slate-700 border-2 border-slate-900 rounded-full flex items-center justify-center transition-colors group">
                  <Camera className="w-5 h-5 text-slate-400 group-hover:text-slate-100" />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-100">John Doe</h3>
                <p className="text-sm text-slate-400">john.doe@example.com</p>
              </div>
              <div className="pt-4 space-y-2">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Export Data
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  fullWidth
                  leftIcon={<LogOut className="w-4 h-4" />}
                  onClick={handleLogout}
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </Card>

          {/* Profile Form */}
          <Card className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Personal Information
            </h3>
            <form
              onSubmit={profileForm.handleSubmit(onProfileSubmit)}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="John"
                  error={profileForm.formState.errors.firstName?.message}
                  {...profileForm.register('firstName')}
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  error={profileForm.formState.errors.lastName?.message}
                  {...profileForm.register('lastName')}
                />
              </div>

              <Input
                label="Email Address"
                type="email"
                leftIcon={<Mail className="w-5 h-5" />}
                error={profileForm.formState.errors.email?.message}
                {...profileForm.register('email')}
              />

              <Input
                label="Phone Number (Optional)"
                type="tel"
                placeholder="+91 98765 43210"
                error={profileForm.formState.errors.phone?.message}
                {...profileForm.register('phone')}
              />

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Bio (Optional)
                </label>
                <textarea
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all resize-none"
                  rows={3}
                  placeholder="Tell us about yourself..."
                  {...profileForm.register('bio')}
                />
                {profileForm.formState.errors.bio && (
                  <p className="text-sm text-danger-400 mt-1">
                    {profileForm.formState.errors.bio.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                leftIcon={<Save className="w-5 h-5" />}
                isLoading={isSaving}
              >
                Save Changes
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Change Password
            </h3>
            <form
              onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
              className="space-y-5"
            >
              <Input
                label="Current Password"
                type="password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={passwordForm.formState.errors.currentPassword?.message}
                {...passwordForm.register('currentPassword')}
              />

              <Input
                label="New Password"
                type="password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={passwordForm.formState.errors.newPassword?.message}
                {...passwordForm.register('newPassword')}
              />

              <Input
                label="Confirm New Password"
                type="password"
                leftIcon={<Lock className="w-5 h-5" />}
                error={passwordForm.formState.errors.confirmPassword?.message}
                {...passwordForm.register('confirmPassword')}
              />

              <Button
                type="submit"
                variant="primary"
                leftIcon={<Save className="w-5 h-5" />}
                isLoading={isSaving}
              >
                Update Password
              </Button>
            </form>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Two-Factor Authentication
            </h3>
            <div className="space-y-4">
              <p className="text-sm text-slate-400">
                Add an extra layer of security to your account by enabling
                two-factor authentication.
              </p>
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-100">Status</span>
                  <span className={`text-sm font-semibold ${is2FAEnabled ? 'text-success-400' : 'text-warning-400'}`}>
                    {is2FAEnabled ? 'Enabled' : 'Not Enabled'}
                  </span>
                </div>
                <p className="text-sm text-slate-500">
                  Protect your account with 2FA using an authenticator app
                </p>
              </div>
              {is2FAEnabled ? (
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={handleDisable2FA}
                >
                  Disable 2FA
                </Button>
              ) : (
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => setIs2FAModalOpen(true)}
                >
                  Enable 2FA
                </Button>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-4">Danger Zone</h4>
              <p className="text-sm text-slate-400 mb-4">
                Once you delete your account, there is no going back. Please be
                certain.
              </p>
              <Button
                variant="ghost"
                fullWidth
                leftIcon={<Trash2 className="w-5 h-5" />}
                onClick={() => setIsDeleteModalOpen(true)}
                className="text-danger-400 hover:bg-danger-500/10"
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <Card className="p-6 max-w-3xl">
          <h3 className="text-lg font-semibold text-slate-100 mb-6">
            Notification Preferences
          </h3>
          <div className="space-y-6">
            {[
              {
                key: 'emailNotifications',
                label: 'Email Notifications',
                desc: 'Receive updates via email',
              },
              {
                key: 'pushNotifications',
                label: 'Push Notifications',
                desc: 'Receive push notifications on your device',
              },
              {
                key: 'weeklyReport',
                label: 'Weekly Reports',
                desc: 'Get a summary of your financial activity',
              },
              {
                key: 'monthlyReport',
                label: 'Monthly Reports',
                desc: 'Comprehensive monthly financial overview',
              },
              {
                key: 'budgetAlerts',
                label: 'Budget Alerts',
                desc: 'Get notified when approaching budget limits',
              },
              {
                key: 'goalReminders',
                label: 'Goal Reminders',
                desc: 'Reminders about your savings goals',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="font-medium text-slate-100">{item.label}</div>
                  <div className="text-sm text-slate-400 mt-1">{item.desc}</div>
                </div>
                <button
                  onClick={() =>
                    setNotifications({
                      ...notifications,
                      [item.key]: !notifications[
                        item.key as keyof typeof notifications
                      ],
                    })
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications[item.key as keyof typeof notifications]
                      ? 'bg-primary-500'
                      : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications[item.key as keyof typeof notifications]
                        ? 'translate-x-6'
                        : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button variant="primary" leftIcon={<Save className="w-5 h-5" />}>
              Save Preferences
            </Button>
          </div>
        </Card>
      )}

      {/* Billing Tab - UPDATED WITH INR */}
      {activeTab === 'billing' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Current Plan
            </h3>
            <div className="p-6 bg-gradient-to-br from-primary-500/10 to-success-500/10 border border-primary-500/20 rounded-xl mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold gradient-text">
                  {planDetails[currentPlan as keyof typeof planDetails].name} Plan
                </span>
                <span className="px-3 py-1 bg-success-500/20 text-success-400 text-sm font-medium rounded-full">
                  Active
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-100 mb-2">
                ₹{planDetails[currentPlan as keyof typeof planDetails].price.toLocaleString('en-IN')}
                <span className="text-lg text-slate-400">/month</span>
              </div>
              <p className="text-sm text-slate-400">
                Billed monthly • Next billing date: Feb 15, 2026
              </p>
            </div>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => setIsPlanModalOpen(true)}
            >
              Change Plan
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Payment Method
            </h3>
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    VISA
                  </div>
                  <div>
                    <div className="font-medium text-slate-100">•••• 4242</div>
                    <div className="text-xs text-slate-500">Expires 12/25</div>
                  </div>
                </div>
                <span className="text-xs text-success-400 px-2 py-1 bg-success-500/10 rounded">
                  Default
                </span>
              </div>
            </div>
            <Button variant="secondary" fullWidth>
              Update Payment Method
            </Button>
          </Card>
        </div>
      )}

      {/* 2FA Modal */}
      <TwoFactorModal
        isOpen={is2FAModalOpen}
        onClose={() => setIs2FAModalOpen(false)}
        onSuccess={handle2FASuccess}
      />

      {/* Plan Selection Modal */}
      <PlanSelectionModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        currentPlan={currentPlan}
        onSelectPlan={handleSelectPlan}
      />

      {/* Delete Account Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <div className="p-4 bg-danger-500/10 border border-danger-500/20 rounded-xl">
            <p className="text-danger-400 text-sm">
              This action cannot be undone. This will permanently delete your
              account and remove all your data from our servers.
            </p>
          </div>
          <p className="text-slate-400">
            Are you sure you want to delete your account? All of your data will
            be permanently removed.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="ghost"
              fullWidth
              onClick={handleDeleteAccount}
              className="text-danger-400 hover:bg-danger-500/10"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;