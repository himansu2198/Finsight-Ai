import React, { useState } from 'react';
import { X, Check, Zap, Shield, Crown } from 'lucide-react';
import Button from '@/components/common/Button';

interface Plan {
  id: 'free' | 'pro' | 'enterprise';
  name: string;
  price: number;
  icon: React.ReactNode;
  color: string;
  features: string[];
  popular?: boolean;
}

interface PlanSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlan: string;
  onSelectPlan: (planId: string) => void;
}

const PlanSelectionModal: React.FC<PlanSelectionModalProps> = ({
  isOpen,
  onClose,
  currentPlan,
  onSelectPlan,
}) => {
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      icon: <Shield className="w-6 h-6" />,
      color: 'from-slate-600 to-slate-500',
      features: [
        '10 AI queries per month',
        '50 transactions',
        'Basic charts & analytics',
        'Budget tracking',
        'Email support',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 999,
      icon: <Zap className="w-6 h-6" />,
      color: 'from-primary-600 to-success-600',
      popular: true,
      features: [
        'Unlimited AI queries',
        '500 transactions',
        'Advanced charts & insights',
        'All budget features',
        'Savings goal tracking',
        'Investment portfolio',
        'Priority support',
        'Export data',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 4999,
      icon: <Crown className="w-6 h-6" />,
      color: 'from-purple-600 to-pink-600',
      features: [
        'Everything in Pro',
        'Unlimited transactions',
        'Custom AI models',
        'Dedicated account manager',
        'API access',
        'White-label options',
        '24/7 phone support',
        'Custom integrations',
      ],
    },
  ];

  const handleSelectPlan = () => {
    onSelectPlan(selectedPlan);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal - FIXED: Added padding top and max-height */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pt-20 overflow-y-auto">
        <div className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-xl shadow-2xl animate-slide-up my-8 max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800 flex-shrink-0">
            <div>
              <h2 className="text-2xl font-bold text-slate-100">Choose Your Plan</h2>
              <p className="text-sm text-slate-400 mt-1">
                Select the plan that best fits your needs
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Plans Grid - FIXED: Added overflow scroll */}
          <div className="p-6 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const isCurrentPlan = currentPlan === plan.id;
                const isSelected = selectedPlan === plan.id;

                return (
                  <button
                    key={plan.id}
                    onClick={() => !isCurrentPlan && setSelectedPlan(plan.id)}
                    disabled={isCurrentPlan}
                    className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                      isCurrentPlan
                        ? 'border-success-500 bg-success-500/5 cursor-not-allowed opacity-75'
                        : isSelected
                        ? 'border-primary-500 bg-primary-500/5 cursor-pointer'
                        : 'border-slate-800 hover:border-slate-700 bg-slate-800/30 cursor-pointer'
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-primary-600 to-success-600 rounded-full text-xs font-semibold text-white">
                        Most Popular
                      </div>
                    )}

                    {/* Selected/Current Indicator */}
                    {isCurrentPlan ? (
                      <div className="absolute top-4 right-4 px-2 py-1 bg-success-500/20 text-success-400 text-xs font-semibold rounded-full border border-success-500/30">
                        Current Plan
                      </div>
                    ) : isSelected ? (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    ) : null}

                    {/* Icon */}
                    <div className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-lg flex items-center justify-center text-white mb-4 mt-2`}>
                      {plan.icon}
                    </div>

                    {/* Plan Name */}
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{plan.name}</h3>

                    {/* Price */}
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-slate-100">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-slate-400">/month</span>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
                          <Check className="w-4 h-4 text-success-400 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-primary-500/5 border border-primary-500/20 rounded-lg">
              <p className="text-sm text-slate-400">
                <strong className="text-primary-400">Note:</strong> You can upgrade or downgrade your plan at any time. Changes will take effect immediately, and you'll be charged/refunded on a prorated basis.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 p-6 border-t border-slate-800 flex-shrink-0">
            <Button variant="secondary" fullWidth onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleSelectPlan}
              disabled={selectedPlan === currentPlan}
            >
              {selectedPlan === currentPlan ? 'Current Plan' : 'Select Plan'}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlanSelectionModal;