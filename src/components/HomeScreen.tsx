import { SlidersHorizontal, Bookmark, Home, Droplet, Activity, User } from 'lucide-react';

export default function HomeScreen() {
  return (
    <div className="w-full h-full bg-[#F8F9FA] flex flex-col relative overflow-hidden">
      {/* Header */}
      <div className="pt-16 px-6 pb-6 flex justify-between items-start">
        <div>
          <h1 className="text-[28px] text-gray-500 font-normal leading-tight">Start Your</h1>
          <h2 className="text-[28px] font-bold text-gray-900 leading-tight">
            Healthy <span className="font-normal text-gray-500">Journey</span>
          </h2>
        </div>
        <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm hover:bg-gray-50 transition-colors">
          <SlidersHorizontal className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Categories */}
      <div className="px-6 mb-8 flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {['All', 'Wellness', 'Healthy', 'Lifestyle'].map((cat, i) => (
          <button
            key={cat}
            className={`px-6 py-2.5 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors ${
              i === 0
                ? 'bg-[#1C1C1E] text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-100 shadow-sm hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards List */}
      <div className="flex-1 px-6 overflow-y-auto pb-32 space-y-6 scrollbar-hide">
        {/* Card 1 */}
        <div className="bg-[#E8F5E9] rounded-[32px] p-6 relative overflow-hidden h-[260px] shadow-sm">
          <div className="w-[65%] relative z-10 flex flex-col h-full">
            <h3 className="text-[26px] font-semibold text-gray-900 mb-3 leading-[1.1] tracking-tight">
              Lemon Fresh<br />Hydration
            </h3>
            <p className="text-sm font-medium text-gray-600 mb-1">95%</p>
            <p className="text-[15px] text-gray-600 mb-auto leading-snug">
              Hydrate with a<br />slice of lemon.
            </p>
            <button className="bg-[#FFF9C4] text-gray-900 px-6 py-3 rounded-full text-sm font-semibold w-fit shadow-sm hover:bg-[#FFF59D] transition-colors">
              Book Now
            </button>
          </div>
          <button className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center z-10 shadow-sm hover:bg-gray-50 transition-colors">
            <Bookmark className="w-4 h-4 text-gray-900" />
          </button>
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400"
            alt="Green Juice"
            className="absolute -right-12 -bottom-12 w-64 h-64 object-cover rounded-full mix-blend-multiply"
          />
        </div>

        {/* Card 2 */}
        <div className="bg-[#1C1C1E] rounded-[32px] p-6 relative overflow-hidden h-[260px] shadow-md">
          <div className="w-[65%] relative z-10 flex flex-col h-full">
            <h3 className="text-[26px] font-semibold text-white mb-3 leading-[1.1] tracking-tight">
              Fresh Orange<br />Juice
            </h3>
            <p className="text-[15px] text-gray-400 mt-auto leading-snug">
              Stay refreshed with a lemon<br />water and...
            </p>
          </div>
          <button className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center z-10 shadow-sm hover:bg-gray-50 transition-colors">
            <Bookmark className="w-4 h-4 text-gray-900" />
          </button>
          <img
            src="https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400"
            alt="Orange Juice"
            className="absolute -right-8 -bottom-8 w-56 h-56 object-cover rounded-full opacity-90"
          />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-4 border border-gray-100">
        <button className="w-12 h-12 bg-[#FFF9C4] rounded-full flex items-center justify-center transition-colors">
          <Home className="w-5 h-5 text-gray-900" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors">
          <Droplet className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors">
          <Activity className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors">
          <User className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
