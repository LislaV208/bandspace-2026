import React from 'react';
import { Folder, Wallet, CheckCircle2, Cloud, PieChart, Lock, ArrowRightLeft, FileText } from 'lucide-react';

interface ComingSoonViewProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  gradientColor: string;
}

const ComingSoonView: React.FC<ComingSoonViewProps> = ({ icon, title, description, features, gradientColor }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-4 animate-in fade-in duration-700">
      <div className="max-w-2xl w-full">
        
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className={`relative w-24 h-24 mx-auto mb-6 rounded-3xl bg-[#111827] border border-slate-800 flex items-center justify-center shadow-2xl group`}>
            {/* Background Glow */}
            <div className={`absolute inset-0 rounded-3xl opacity-20 blur-xl bg-gradient-to-br ${gradientColor} group-hover:opacity-30 transition-opacity duration-500`} />
            
            {/* Icon */}
            <div className="relative z-10 text-slate-300 group-hover:scale-110 transition-transform duration-500">
               {icon}
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            {title} <span className="text-slate-600 font-normal text-2xl">(wkrótce)</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-lg mx-auto">
            {description}
          </p>
        </div>

        {/* Features List */}
        <div className="bg-[#111827]/50 border border-slate-800/50 rounded-2xl p-8 backdrop-blur-sm">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-slate-700"></span>
            Co planujemy
            <span className="w-8 h-px bg-slate-700"></span>
          </h3>
          
          <div className="grid gap-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4 p-4 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-slate-700 transition-colors group"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-slate-800/50 group-hover:bg-slate-800 transition-colors`}>
                  <CheckCircle2 size={16} className="text-cyan-500/70 group-hover:text-cyan-400" />
                </div>
                <span className="text-slate-300 font-medium group-hover:text-white transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const FilesPlaceholder: React.FC = () => {
  return (
    <ComingSoonView 
      title="Pliki"
      icon={<Folder size={48} strokeWidth={1.5} />}
      description="Planujemy integrację z Google Drive i Dropbox, abyś miał dostęp do riderów, umów i grafik bezpośrednio tutaj, bez przełączania kart."
      gradientColor="from-blue-500 to-cyan-500"
      features={[
        "Szybki podgląd riderów technicznych (PDF)",
        "Baza grafik i logotypów dla organizatorów",
        "Archiwum faktur i umów",
        "Współdzielenie plików z linkami wygasającymi"
      ]}
    />
  );
};

export const FinancePlaceholder: React.FC = () => {
  return (
    <ComingSoonView 
      title="Finanse"
      icon={<Wallet size={48} strokeWidth={1.5} />}
      description="Planujemy stworzenie systemu rozliczeń trasy, który pozwoli Ci kontrolować budżet, zaliczki i wypłaty dla zespołu w jednym miejscu."
      gradientColor="from-emerald-500 to-teal-500"
      features={[
        "Kalkulator opłacalności wyjazdu (Break-even point)",
        "Śledzenie wpłat od organizatorów i zaliczek",
        "Automatyczne rozliczenia 'na głowę' po trasie",
        "Raporty kosztów (paliwo, hotele, wyżywienie)"
      ]}
    />
  );
};
