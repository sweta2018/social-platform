import { Bell } from 'lucide-react';

export default function Notifications() {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center animate-in fade-in duration-200 mt-12">
      <div className="w-16 h-16 bg-[#f0eaff] rounded-full flex items-center justify-center text-[#9b72fa] mb-4">
        <Bell size={32} />
      </div>
      <h2 className="text-2xl font-bold text-[#1f2937] mb-2">Notifications</h2>
      <p className="text-[#6b7280]">This section is coming soon.</p>
    </div>
  );
}
