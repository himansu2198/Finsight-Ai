import React from 'react';
import { Bell, Mail, Smartphone, TrendingUp, Target, Sparkles, DollarSign, CreditCard } from 'lucide-react';
import Card from '@/components/common/Card';
import { useNotificationPreferences } from '@/stores/useNotificationPreferences';

const NotificationPreferences: React.FC = () => {
  const { preferences, updatePreference } = useNotificationPreferences();

  const notificationSettings = [
    {
      id: 'budgetAlerts',
      icon: CreditCard,
      title: 'Budget Alerts',
      description: 'Get notified when you exceed budget limits or reach spending thresholds',
      color: 'from-warning-600 to-warning-500',
      enabled: preferences.budgetAlerts,
    },
    {
      id: 'aiInsights',
      icon: Sparkles,
      title: 'AI Insights',
      description: 'Receive personalized financial insights and recommendations from AI',
      color: 'from-primary-600 to-primary-500',
      enabled: preferences.aiInsights,
    },
    {
      id: 'goalCompletionAlerts',
      icon: Target,
      title: 'Goal Completion Alerts',
      description: 'Celebrate milestones when you reach your savings goals',
      color: 'from-success-600 to-success-500',
      enabled: preferences.goalCompletionAlerts,
    },
    {
      id: 'savingsReminders',
      icon: TrendingUp,
      title: 'Savings Reminders',
      description: 'Weekly reminders to contribute to your savings goals',
      color: 'from-purple-600 to-purple-500',
      enabled: preferences.savingsReminders,
    },
    {
      id: 'investmentUpdates',
      icon: DollarSign,
      title: 'Investment Updates',
      description: 'Get notified about significant changes in your portfolio',
      color: 'from-cyan-600 to-cyan-500',
      enabled: preferences.investmentUpdates,
    },
    {
      id: 'transactionAlerts',
      icon: Bell,
      title: 'Transaction Alerts',
      description: 'Receive alerts for all incoming and outgoing transactions',
      color: 'from-blue-600 to-blue-500',
      enabled: preferences.transactionAlerts,
    },
  ];

  const deliverySettings = [
    {
      id: 'emailNotifications',
      icon: Mail,
      title: 'Email Notifications',
      description: 'Receive notifications via email',
      color: 'from-slate-600 to-slate-500',
      enabled: preferences.emailNotifications,
    },
    {
      id: 'pushNotifications',
      icon: Smartphone,
      title: 'Push Notifications',
      description: 'Receive push notifications on your device',
      color: 'from-slate-600 to-slate-500',
      enabled: preferences.pushNotifications,
    },
  ];

  const handleToggle = (key: keyof typeof preferences) => {
    updatePreference(key, !preferences[key]);
    console.log('Toggled:', key, 'New value:', !preferences[key]); // Debug log
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 mb-2">
          Notification Preferences
        </h1>
        <p className="text-sm text-slate-400">
          Manage how and when you receive notifications about your finances
        </p>
      </div>

      {/* Alert Types */}
      <Card className="p-6 bg-slate-950">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">Alert Types</h2>
        <div className="space-y-3">
          {notificationSettings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 bg-slate-900 border-2 border-slate-700 rounded-xl hover:border-primary-500 transition-all"
            >
              {/* Left Side */}
              <div className="flex items-center gap-4 flex-1">
                {/* Icon */}
                <div className={`w-12 h-12 bg-gradient-to-br ${setting.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <setting.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-semibold text-white">
                      {setting.title}
                    </h4>
                    {setting.enabled && (
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border-2 border-green-500/50">
                        ON
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400">
                    {setting.description}
                  </p>
                </div>
              </div>

              {/* Toggle Switch - ULTRA VISIBLE */}
              <button
                onClick={() => handleToggle(setting.id as keyof typeof preferences)}
                className={`relative inline-flex h-8 w-16 flex-shrink-0 cursor-pointer rounded-full transition-all duration-300 ease-in-out ml-6 border-2 ${
                  setting.enabled 
                    ? 'bg-green-500 border-green-400' 
                    : 'bg-red-500 border-red-400'
                }`}
                role="switch"
                aria-checked={setting.enabled}
                title={setting.enabled ? 'Click to disable' : 'Click to enable'}
              >
                <span
                  className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-xl transition-transform duration-300 ease-in-out ${
                    setting.enabled ? 'translate-x-8' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Delivery Methods */}
      <Card className="p-6 bg-slate-950">
        <h2 className="text-lg font-semibold text-slate-100 mb-4">Delivery Methods</h2>
        <div className="space-y-3">
          {deliverySettings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 bg-slate-900 border-2 border-slate-700 rounded-xl hover:border-primary-500 transition-all"
            >
              {/* Left Side */}
              <div className="flex items-center gap-4 flex-1">
                {/* Icon */}
                <div className={`w-12 h-12 bg-gradient-to-br ${setting.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <setting.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-semibold text-white">
                      {setting.title}
                    </h4>
                    {setting.enabled && (
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border-2 border-green-500/50">
                        ON
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400">
                    {setting.description}
                  </p>
                </div>
              </div>

              {/* Toggle Switch - ULTRA VISIBLE */}
              <button
                onClick={() => handleToggle(setting.id as keyof typeof preferences)}
                className={`relative inline-flex h-8 w-16 flex-shrink-0 cursor-pointer rounded-full transition-all duration-300 ease-in-out ml-6 border-2 ${
                  setting.enabled 
                    ? 'bg-green-500 border-green-400' 
                    : 'bg-red-500 border-red-400'
                }`}
                role="switch"
                aria-checked={setting.enabled}
                title={setting.enabled ? 'Click to disable' : 'Click to enable'}
              >
                <span
                  className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-xl transition-transform duration-300 ease-in-out ${
                    setting.enabled ? 'translate-x-8' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Info Banner */}
      <Card className="p-4 bg-blue-500/10 border-2 border-blue-500/30">
        <div className="flex items-start gap-3">
          <Bell className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-base font-semibold text-white mb-1">
              Smart Notifications
            </h4>
            <p className="text-sm text-slate-300">
              We'll only send you relevant notifications based on your activity. You can adjust these settings anytime.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotificationPreferences;