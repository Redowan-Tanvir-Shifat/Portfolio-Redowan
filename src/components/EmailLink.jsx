import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

export default function EmailLink({ email, className = '' }) {
  const [copied, setCopied] = useState(false);

  if (!email) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 min-w-0 ${className}`}>
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 break-all"
      >
        <Mail className="w-3.5 h-3.5 text-gray-500 shrink-0" />
        <span>{email}</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? 'Copied!' : 'Copy email'}
        aria-label={copied ? 'Email copied' : 'Copy email address'}
        className="p-1 text-gray-400 hover:text-gray-800 transition-colors cursor-pointer shrink-0"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-gray-700" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>
    </span>
  );
}

