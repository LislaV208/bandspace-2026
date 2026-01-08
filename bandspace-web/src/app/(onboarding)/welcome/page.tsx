import { CreateBandForm } from '@/features/onboarding/components/CreateBandForm';

export default function WelcomePage() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
          Witaj w <span className="text-brand-500">BandSpace</span>
        </h1>
        <p className="text-slate-400">Twoja muzyczna przestrzeń robocza</p>
      </div>
      
      <CreateBandForm />
    </div>
  );
}
