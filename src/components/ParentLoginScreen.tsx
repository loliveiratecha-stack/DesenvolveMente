import React, { useState } from 'react';
import { ArrowLeft, Lock, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import { ResponsibleAccount } from '../types/app';
import { GardenBackground } from './GardenBackground';
import { PuzzleHeartLogo } from './MascotIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface ParentLoginScreenProps {
  savedAccount: ResponsibleAccount | null;
  onLoginSuccess: () => void;
  onGoToCreateAccount: () => void;
  onBack: () => void;
}

export const ParentLoginScreen: React.FC<ParentLoginScreenProps> = ({
  savedAccount,
  onLoginSuccess,
  onGoToCreateAccount,
  onBack,
}) => {
  const [email, setEmail] = useState(savedAccount?.email || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!savedAccount) {
      setError('Ainda não há conta cadastrada neste aparelho. Toque em "Criar conta" para começar.');
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail !== savedAccount.email.trim().toLowerCase() || password !== savedAccount.password) {
      setError('E-mail ou senha não conferem. Confira e tente novamente com calma.');
      return;
    }
    soundEngine.playSuccess();
    onLoginSuccess();
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E6F3FC 0%, #F5F0FC 55%, #DCF0D4 100%)',
      }}
    >
      <GardenBackground />

      <div className="relative z-10 w-full max-w-md rounded-[32px] border-2 border-[#DED4F7] bg-[#FFFFFF]/92 p-6 shadow-sm backdrop-blur-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <PuzzleHeartLogo size={56} />
          <h1 className="mt-2 font-display text-2xl font-bold text-[#432B7A]">
            Acesso do Responsável
          </h1>
          <p className="mt-1 text-sm text-[#5D5473]">
            {savedAccount
              ? 'Entre com o e-mail e a senha cadastrados. Sua conta continuará conectada neste aparelho.'
              : 'Para acompanhar a criança e personalizar tudo, cadastre primeiro seu e-mail e senha.'}
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-2xl bg-[#FDE5DC] px-4 py-3 text-xs font-semibold text-[#8E3A33]">
            {error}
          </div>
        )}

        {savedAccount ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-bold text-[#272238]">
                E-mail / Gmail do responsável
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[#DDD4F2] bg-[#FAF7FF] px-3.5 py-3">
                <Mail className="h-4 w-4 text-[#6C4AB6] shrink-0" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="exemplo@gmail.com"
                  className="w-full bg-transparent text-sm text-[#272238] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-bold text-[#272238]">
                Senha
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[#DDD4F2] bg-[#FAF7FF] px-3.5 py-3">
                <Lock className="h-4 w-4 text-[#6C4AB6] shrink-0" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Sua senha"
                  className="w-full bg-transparent text-sm text-[#272238] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Entrar e lembrar acesso</span>
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onGoToCreateAccount();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span>Criar conta do responsável</span>
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-[#EFEAF8] pt-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#493280] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar</span>
          </button>

          {savedAccount && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onGoToCreateAccount();
              }}
              className="text-xs font-semibold text-[#5D5473] hover:text-[#272238] cursor-pointer"
            >
              Criar nova conta
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
