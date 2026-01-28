import { Shield } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import AllowedApps from '@/components/AllowedApps';
import BottomNav from '@/components/BottomNav';

const KidAllowedApps = () => {
  return (
    <div className="min-h-screen gradient-safe pb-24">
      {/* Header */}
      <AppHeader 
        icon={Shield}
        title="Ứng dụng được phép"
        subtitle="Danh sách ứng dụng bạn có thể sử dụng"
      />

      {/* Allowed Apps List */}
      <div className="px-6 pt-6 max-w-lg mx-auto">
        <AllowedApps />
      </div>

      <BottomNav />
    </div>
  );
};

export default KidAllowedApps;
