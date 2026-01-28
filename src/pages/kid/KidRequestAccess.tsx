import { useState } from 'react';
import { Shield, Globe, Clock, Send, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AppHeader } from '@/components/AppHeader';
import { useToast } from '@/hooks/use-toast';
import BottomNav from '@/components/BottomNav';

interface AccessRequest {
  id: number;
  type: 'website' | 'app';
  name: string;
  reason: string;
  duration: string;
  status: 'pending' | 'approved' | 'denied';
  requestTime: string;
}

const KidRequestAccess = () => {
  const { toast } = useToast();
  const [requestType, setRequestType] = useState<'website' | 'app'>('website');
  const [requestName, setRequestName] = useState('');
  const [requestReason, setRequestReason] = useState('');
  const [requestDuration, setRequestDuration] = useState('30');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [requests, setRequests] = useState<AccessRequest[]>([
    {
      id: 1,
      type: 'website',
      name: 'youtube.com',
      reason: 'Xem video học toán',
      duration: '30 phút',
      status: 'pending',
      requestTime: '10 phút trước'
    },
    {
      id: 2,
      type: 'app',
      name: 'Discord',
      reason: 'Chat với bạn về bài tập',
      duration: '1 giờ',
      status: 'approved',
      requestTime: '1 giờ trước'
    }
  ]);

  const handleSubmitRequest = async () => {
    if (!requestName || !requestReason) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng điền đầy đủ thông tin",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newRequest: AccessRequest = {
      id: Date.now(),
      type: requestType,
      name: requestName,
      reason: requestReason,
      duration: `${requestDuration} phút`,
      status: 'pending',
      requestTime: 'Vừa xong'
    };

    setRequests([newRequest, ...requests]);
    
    toast({
      title: "Yêu cầu đã được gửi! 🎉",
      description: "Phụ huynh sẽ xem xét yêu cầu của bạn",
    });

    // Reset form
    setRequestName('');
    setRequestReason('');
    setRequestDuration('30');
    setIsSubmitting(false);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      approved: 'bg-green-100 text-green-800 border-green-200',
      denied: 'bg-red-100 text-red-800 border-red-200'
    };

    const labels = {
      pending: 'Đang chờ',
      approved: 'Đã duyệt',
      denied: 'Từ chối'
    };

    return (
      <span className={`text-xs px-2 py-1 rounded-full border ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="min-h-screen gradient-safe pb-24">
      <AppHeader 
        icon={Shield}
        title="Yêu cầu truy cập"
        subtitle="Gửi yêu cầu đến phụ huynh"
      />

      <div className="px-6 pt-6 max-w-lg mx-auto space-y-6">
        {/* Request Form */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Gửi yêu cầu mới</h3>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="type">Loại yêu cầu</Label>
              <Select value={requestType} onValueChange={(v) => setRequestType(v as 'website' | 'app')}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="website">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      Trang web
                    </div>
                  </SelectItem>
                  <SelectItem value="app">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Ứng dụng
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="name">
                {requestType === 'website' ? 'Tên trang web' : 'Tên ứng dụng'}
              </Label>
              <Input
                id="name"
                placeholder={requestType === 'website' ? 'vd: youtube.com' : 'vd: Discord'}
                value={requestName}
                onChange={(e) => setRequestName(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="duration">Thời gian sử dụng (phút)</Label>
              <Select value={requestDuration} onValueChange={setRequestDuration}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 phút</SelectItem>
                  <SelectItem value="30">30 phút</SelectItem>
                  <SelectItem value="60">1 giờ</SelectItem>
                  <SelectItem value="120">2 giờ</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="reason">Lý do</Label>
              <Textarea
                id="reason"
                placeholder="Giải thích tại sao bạn cần truy cập..."
                value={requestReason}
                onChange={(e) => setRequestReason(e.target.value)}
                className="mt-1 min-h-24"
              />
            </div>

            <Button 
              onClick={handleSubmitRequest}
              disabled={isSubmitting}
              className="w-full gap-2"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu'}
            </Button>
          </div>
        </Card>

        {/* Request History */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Lịch sử yêu cầu</h3>
          <div className="space-y-3">
            {requests.map((request) => (
              <Card key={request.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {request.type === 'website' ? (
                      <Globe className="h-4 w-4 text-blue-500" />
                    ) : (
                      <Shield className="h-4 w-4 text-purple-500" />
                    )}
                    <span className="font-semibold text-foreground">{request.name}</span>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
                
                <p className="text-sm text-muted-foreground mb-2">{request.reason}</p>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {request.duration}
                  </div>
                  <span>•</span>
                  <span>{request.requestTime}</span>
                </div>

                {request.status === 'approved' && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-xs text-green-700">Đã được phê duyệt! Bạn có thể sử dụng ngay.</span>
                  </div>
                )}
              </Card>
            ))}

            {requests.length === 0 && (
              <Card className="p-8 text-center">
                <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Chưa có yêu cầu nào</p>
              </Card>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default KidRequestAccess;
