import { ChevronRight } from 'lucide-react';

export default function OnboardingScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative w-full h-full bg-[#E8F5E9] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800"
          alt="Wellness"
          className="w-full h-full object-cover opacity-90"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#6B9071] via-[#6B9071]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10 pb-12">
        <h1 className="text-[44px] font-bold leading-[1.1] mb-4 tracking-tight">
          Your Path to<br />Wellness
        </h1>
        <p className="text-white/90 text-[16px] mb-10 pr-4 leading-relaxed font-medium">
          Take charge of your health today. Just a few simple steps to get started.
        </p>

        <div className="flex items-center justify-between">
          <button
            onClick={onNext}
            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-[15px] flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-lg"
          >
            Get Started
          </button>
          
          <div className="flex items-center text-white/90">
            <ChevronRight className="w-7 h-7 -mr-4" />
            <ChevronRight className="w-7 h-7 -mr-4 opacity-70" />
            <ChevronRight className="w-7 h-7 opacity-40" />
          </div>
        </div>
      </div>
    </div>
  );
}
