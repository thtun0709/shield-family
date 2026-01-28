import { useState } from 'react';
import { ShieldAlert, MessageSquare, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import RequestModal from '@/components/RequestModal';
import { useNavigate } from 'react-router-dom';

const Blocked = () => {
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-md w-full text-center space-y-6 animate-scale-in pb-20">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-6 rounded-full shadow-lg">
            <ShieldAlert className="h-24 w-24 text-red-600" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-foreground">
            Nội dung bị chặn
          </h1>
          <p className="text-lg text-muted-foreground">
            Ứng dụng hoặc trang web này bị chặn bởi cài đặt của phụ huynh
          </p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-6 space-y-2 shadow-card">
          <p className="text-sm text-foreground/80 leading-relaxed">
            Phụ huynh đã hạn chế truy cập vào nội dung này để bảo vệ bạn khi sử dụng internet.
          </p>
        </div>

        <div className="pt-4 space-y-3">
          <Button 
            size="lg"
            onClick={() => setIsRequestOpen(true)}
            className="w-full rounded-xl h-12 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md"
          >
            <MessageSquare className="h-5 w-5" />
            Yêu cầu quyền truy cập
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => navigate('/kid/home')}
            className="w-full rounded-xl h-12 font-semibold gap-2"
          >
            <Home className="h-5 w-5" />
            Về trang chủ
          </Button>
        </div>

        <p className="text-xs text-muted-foreground pt-4">
          💡 Tìm hiểu thêm về cách an toàn khi sử dụng internet trong phần Hồ sơ của bạn
        </p>
      </div>

      <RequestModal open={isRequestOpen} onOpenChange={setIsRequestOpen} />
    </div>
  );
};

export default Blocked;
