import React, { useState } from 'react';
import { Lock, Play, UserPlus } from 'lucide-react';
import { ChildProfile, ResponsibleAccount } from '../types/app';
import { GardenBackground } from './GardenBackground';
import { PuzzleHeartLogo, WelcomeChildrenIllustration } from './MascotIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface WelcomeScreenProps {
  existingProfile: ChildProfile | null;
  existingAccount: ResponsibleAccount | null;
  onEnter: () => void;
  onCreateAccount: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  existingProfile,
  existingAccount,
  onEnter,
  onCreateAccount,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isRegistered = Boolean(existingAccount && existingProfile);

  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E6F3FC 0%, #F5F0FC 55%, #DCF0D4 100%)',
      }}
    >
      {/* Full garden background with zero giant white box */}
      <GardenBackground />

      <div className="relative z-10 w-full max-w-5xl px-2 py-4 sm:px-6">
        {/* Top centered brand directly over the sunny garden sky */}
        <div className="flex flex-col items-center text-center">
          <PuzzleHeartLogo size={82} />
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#432B7A] sm:text-5xl drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]">
            DesenvolveMente
          </h1>
          <p className="mt-1.5 rounded-full bg-[#FFFFFF]/70 px-4 py-1 text-sm font-bold tracking-wide text-[#9A630E]">
            Aprender · Brincar · Evoluir
          </p>
          <p className="mt-3 max-w-xl rounded-2xl bg-[#FFFFFF]/65 px-5 py-2 text-base font-medium leading-relaxed text-[#382F4A] text-balance backdrop-blur-[2px]">
            Cada criança possui seu próprio universo. Vamos descobrir juntos todo o seu potencial!
          </p>
        </div>

        {/* Bottom 2-column content: 5 children blended directly onto the garden meadow + Action Card */}
        <div className="mt-8 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            {!imgFailed ? (
              <div
                className="relative w-full overflow-hidden aspect-[13/5]"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 50% 50% at 50% 52%, #000 70%, rgba(0,0,0,0.62) 86%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 50% 50% at 50% 52%, #000 70%, rgba(0,0,0,0.62) 86%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/aistudio/Desenvolvemente__Aprender__Brincar_e_Evoluir_890c9c2a.png"
                  alt="Cinco crianças sorridentes reunidas no gramado em clima acolhedor e inclusivo"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="pointer-events-none absolute bottom-0 left-0 max-w-none select-none"
                  style={{ width: '138%', height: 'auto' }}
                />
              </div>
            ) : (
              <div className="flex justify-center">
                <WelcomeChildrenIllustration />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border-2 border-[#FFFFFF]/90 bg-[#FDF9F3]/92 p-5 shadow-sm backdrop-blur-sm md:col-span-5">
            {isRegistered && existingProfile && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSoftClick();
                  onEnter();
                }}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#6C4AB6] px-6 py-4 text-base font-bold text-white hover:bg-[#5A3BA0] transition-colors cursor-pointer"
              >
                <Play className="h-5 w-5 fill-current" />
                <span>Entrar ({existingProfile.name})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onCreateAccount();
              }}
              className={`flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-base font-bold transition-colors cursor-pointer ${
                isRegistered
                  ? 'border-2 border-[#F2CF88] bg-[#FFF8E6] text-[#6E4D12] hover:bg-[#FFF1CC]'
                  : 'bg-[#6C4AB6] py-4 text-white hover:bg-[#5A3BA0]'
              }`}
            >
              <UserPlus className="h-5 w-5" />
              <span>Criar conta</span>
            </button>

            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-[#5D5473]">
              <Lock className="h-3.5 w-3.5 text-[#6C4AB6]" />
              <span>
                {isRegistered && existingAccount
                  ? `Conta salva: ${existingAccount.email}`
                  : 'Seus dados estão seguros conosco!'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
