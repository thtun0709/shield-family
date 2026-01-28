import { User, Clock, Shield, BookOpen, LogOut } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppHeader } from '@/components/AppHeader';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import BottomNav from '@/components/BottomNav';

const KidProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const username = 'Thanh Tùng';

  const stats = [
    { label: 'Giới hạn hàng ngày', value: '3 giờ', icon: Clock },
    { label: 'Các ứng dụng an toàn', value: '6 ứng dụng', icon: Shield },
    { label: 'Thời gian học', value: '45 phút', icon: BookOpen },
  ];

  const safetyTips = [
    'Không chia sẻ thông tin cá nhân trực tuyến',
    'Luôn hỏi phụ huynh trước khi tải xuống ứng dụng mới',
    'Nghỉ ngơi đều đặn để nghỉ mắt',
    'Nói với phụ huynh nếu có điều gì trực tuyến khiến bạn khó chịu',
  ];

  const handleLogoutClick = () => {
    toast({
      title: "Thoát thành công",
      description: "Tạm biệt! Hẹn gặp lại!",
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen gradient-safe pb-24">
      <AppHeader 
        icon={User}
        title="Thông tin cá nhân"
        subtitle={`Xin chào, ${username}!`}
      />

      <div className="px-6 pt-6 max-w-lg mx-auto space-y-6">
        {/* Profile Card */}
        <Card className="p-6 animate-fade-in">
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg mb-4">
              <User className="h-12 w-12 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">{username}</h2>
            <p className="text-muted-foreground mt-1">Tài khoản trẻ em</p>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-4 animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Safety Tips */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Mẹo an toàn</h3>
          </div>
          <ul className="space-y-3">
            {safetyTips.map((tip, index) => (
              <li key={index} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={handleLogoutClick}
          variant="outline"
          className="w-full gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
        >
          <LogOut className="h-4 w-4" />
          Thoát về trang chính
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};

export default KidProfile;
