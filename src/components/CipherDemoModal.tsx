import { useEffect, useState } from 'react';
import { X, Lock, Unlock, ArrowRightLeft, Copy, Check } from 'lucide-react';

interface CipherDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Algorithm = 'caesar' | 'vigenere' | 'xor-hex';

function runCaesar(text: string, shift: number, mode: 'encrypt' | 'decrypt'): string {
  const s = (((mode === 'encrypt' ? shift : -shift) % 26) + 26) % 26;
  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + s) % 26) + base);
  });
}

function runVigenere(text: string, key: string, mode: 'encrypt' | 'decrypt'): string {
  const cleanKey = key.replace(/[^a-zA-Z]/g, '').toUpperCase();
  if (!cleanKey) return text;
  let keyIdx = 0;
  return text.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    const shift = cleanKey.charCodeAt(keyIdx % cleanKey.length) - 65;
    keyIdx += 1;
    const delta = mode === 'encrypt' ? shift : 26 - shift;
    return String.fromCharCode(((char.charCodeAt(0) - base + delta) % 26) + base);
  });
}

function runXorHex(text: string, key: string, mode: 'encrypt' | 'decrypt'): string {
  const secret = key || 'CSL029';
  if (mode === 'encrypt') {
    const bytes = new TextEncoder().encode(text);
    const keyBytes = new TextEncoder().encode(secret);
    return Array.from(bytes)
      .map((byte, idx) => (byte ^ keyBytes[idx % keyBytes.length]).toString(16).padStart(2, '0'))
      .join(' ');
  }
  const hexTokens = text.trim().split(/\s+/).filter(Boolean);
  if (hexTokens.length === 0) return '';
  const keyBytes = new TextEncoder().encode(secret);
  const decoded = new Uint8Array(
    hexTokens.map((token, idx) => {
      const parsed = Number.parseInt(token, 16);
      if (Number.isNaN(parsed)) return 0;
      return parsed ^ keyBytes[idx % keyBytes.length];
    })
  );
  return new TextDecoder().decode(decoded);
}

export function CipherDemoModal({ isOpen, onClose }: CipherDemoModalProps) {
  const [algorithm, setAlgorithm] = useState<Algorithm>('vigenere');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [keyInput, setKeyInput] = useState('CREATORLAB');
  const [caesarShift, setCaesarShift] = useState(7);
  const [inputText, setInputText] = useState('Hari Haran P — Cipher and Decipher Technology');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  let output = '';
  if (algorithm === 'caesar') {
    output = runCaesar(inputText, caesarShift, mode);
  } else if (algorithm === 'vigenere') {
    output = runVigenere(inputText, keyInput, mode);
  } else {
    output = runXorHex(inputText, keyInput, mode);
  }

  const handleSwap = () => {
    setInputText(output);
    setMode((prev) => (prev === 'encrypt' ? 'decrypt' : 'encrypt'));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cipher-demo-title"
        className="w-full max-w-2xl rounded-xl border border-zinc-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-zinc-200 px-6 py-5">
          <div>
            <p className="font-mono text-xs text-red-600">
              Creator Space Lab · Certificate ID: CSL-INT-AINL-029
            </p>
            <h3 id="cipher-demo-title" className="mt-1 font-display text-xl font-bold text-zinc-900">
              Cipher & Decipher Interactive Engine
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cipher demo"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg bg-zinc-100 p-1">
              {(
                [
                  { id: 'vigenere', label: 'Vigenère Keyed' },
                  { id: 'caesar', label: 'Caesar Shift' },
                  { id: 'xor-hex', label: 'XOR Hex Stream' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAlgorithm(item.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    algorithm === item.id
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-lg bg-zinc-100 p-1">
              <button
                type="button"
                onClick={() => setMode('encrypt')}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  mode === 'encrypt'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Encrypt</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('decrypt')}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  mode === 'decrypt'
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <Unlock className="h-3.5 w-3.5" />
                <span>Decrypt</span>
              </button>
            </div>
          </div>

          <div>
            {algorithm === 'caesar' ? (
              <label className="block text-xs font-medium text-zinc-700">
                Rotation Shift (1–25)
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={caesarShift}
                  onChange={(e) => setCaesarShift(Math.max(1, Math.min(25, Number(e.target.value) || 1)))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            ) : (
              <label className="block text-xs font-medium text-zinc-700">
                Secret Key
                <input
                  type="text"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="Enter cipher key..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700">
                {mode === 'encrypt' ? 'Plaintext Input' : 'Ciphertext Input'}
                <textarea
                  rows={4}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 p-3 font-mono text-xs leading-relaxed text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
                <span>{mode === 'encrypt' ? 'Cipher Output' : 'Deciphered Output'}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-red-600 hover:text-red-700"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="mt-1.5 h-[106px] overflow-y-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 break-all">
                {output || 'Output will appear here...'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100">
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <ArrowRightLeft className="h-3.5 w-3.5" />
              <span>Feed Output Back & Toggle Mode</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
