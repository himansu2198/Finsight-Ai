import React, { useState, useEffect } from 'react';
import { X, Shield, Copy, Check } from 'lucide-react';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

interface TwoFactorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const TwoFactorModal: React.FC<TwoFactorModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [copied, setCopied] = useState(false);

  
  const secretKey = 'JBSW Y3DP EHPK 3PXP';
  const mockQrCodeData = `otpauth://totp/FinSight AI:john.doe@example.com?secret=${secretKey.replace(/ /g, '')}&issuer=FinSight AI`;

  const handleVerify = async () => {
    setError('');
    
    
    if (verificationCode.length !== 6) {
      setError('Please enter a 6-digit code');
      return;
    }

    if (!/^\d+$/.test(verificationCode)) {
      setError('Code must contain only numbers');
      return;
    }

    setIsVerifying(true);

    
    setTimeout(() => {
      setIsVerifying(false);
      onSuccess();
      onClose();
    }, 1000);
  };

  const copySecretKey = () => {
    navigator.clipboard.writeText(secretKey.replace(/ /g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setVerificationCode(value);
    setError('');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl shadow-2xl animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-success-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-100">
                  Enable Two-Factor Authentication
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Instructions */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-100">Step 1: Scan QR Code</h3>
              <p className="text-sm text-slate-400">
                Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)
              </p>
            </div>

            {/* QR Code */}
            <div className="flex justify-center p-6 bg-white rounded-xl">
              <svg width="200" height="200" viewBox="0 0 200 200">
                {/* Mock QR Code Pattern */}
                <rect fill="#000" x="0" y="0" width="200" height="200" />
                <rect fill="#fff" x="10" y="10" width="180" height="180" />
                
                {/* Corners */}
                <rect fill="#000" x="20" y="20" width="50" height="50" />
                <rect fill="#fff" x="30" y="30" width="30" height="30" />
                <rect fill="#000" x="35" y="35" width="20" height="20" />
                
                <rect fill="#000" x="130" y="20" width="50" height="50" />
                <rect fill="#fff" x="140" y="30" width="30" height="30" />
                <rect fill="#000" x="145" y="35" width="20" height="20" />
                
                <rect fill="#000" x="20" y="130" width="50" height="50" />
                <rect fill="#fff" x="30" y="140" width="30" height="30" />
                <rect fill="#000" x="35" y="145" width="20" height="20" />
                
                {/* Random pattern */}
                <rect fill="#000" x="80" y="30" width="10" height="10" />
                <rect fill="#000" x="100" y="30" width="10" height="10" />
                <rect fill="#000" x="80" y="50" width="10" height="10" />
                <rect fill="#000" x="90" y="60" width="10" height="10" />
                <rect fill="#000" x="110" y="70" width="10" height="10" />
                <rect fill="#000" x="30" y="80" width="10" height="10" />
                <rect fill="#000" x="50" y="90" width="10" height="10" />
                <rect fill="#000" x="140" y="80" width="10" height="10" />
                <rect fill="#000" x="160" y="100" width="10" height="10" />
                <rect fill="#000" x="80" y="120" width="10" height="10" />
                <rect fill="#000" x="100" y="130" width="10" height="10" />
                <rect fill="#000" x="120" y="140" width="10" height="10" />
                <rect fill="#000" x="140" y="150" width="10" height="10" />
                <rect fill="#000" x="80" y="160" width="10" height="10" />
                <rect fill="#000" x="110" y="170" width="10" height="10" />
              </svg>
            </div>

            {/* Manual Entry */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-100">Step 2: Or Enter Manually</h3>
              <div className="flex items-center gap-2 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                <code className="flex-1 text-sm text-slate-300 font-mono">{secretKey}</code>
                <button
                  onClick={copySecretKey}
                  className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Copy secret key"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-success-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Verification Code Input */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-100">Step 3: Enter Verification Code</h3>
              <Input
                type="text"
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={handleCodeChange}
                maxLength={6}
                className="text-center text-2xl tracking-widest font-mono"
                error={error}
              />
              <p className="text-xs text-slate-500">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            {/* Info Box */}
            <div className="p-3 bg-primary-500/5 border border-primary-500/20 rounded-lg">
              <p className="text-xs text-slate-400">
                <strong className="text-primary-400">Tip:</strong> Save your backup codes in a secure location. You'll need them to access your account if you lose your device.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 p-6 border-t border-slate-800">
            <Button variant="secondary" fullWidth onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleVerify}
              isLoading={isVerifying}
              disabled={verificationCode.length !== 6}
            >
              Enable 2FA
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TwoFactorModal;