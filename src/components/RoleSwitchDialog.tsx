import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useRole } from "@/contexts/RoleContext";
import { useToast } from "@/hooks/use-toast";
import { Shield, Baby, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RoleSwitchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const RoleSwitchDialog = ({ open, onOpenChange }: RoleSwitchDialogProps) => {
  const { requestRoleSwitch } = useAuth();
  const { role } = useRole();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [pin, setPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const targetRole = role === 'parent' ? 'kid' : 'parent';

  const handleSwitch = async () => {
    setIsLoading(true);

    // If switching to parent, require PIN
    if (targetRole === 'parent') {
      const success = await requestRoleSwitch('parent', pin);
      
      if (!success) {
        toast({
          title: "Mã PIN không đúng",
          description: "Vui lòng thử lại. (Mã mặc định: 1234)",
          variant: "destructive",
        });
        setIsLoading(false);
        setPin("");
        return;
      }
    } else {
      await requestRoleSwitch('kid');
    }

    toast({
      title: "Đã chuyển chế độ",
      description: `Bạn đang ở chế độ ${targetRole === 'parent' ? 'Phụ huynh' : 'Trẻ em'}`,
    });

    setIsLoading(false);
    setPin("");
    onOpenChange(false);

    // Navigate to appropriate home page
    if (targetRole === 'parent') {
      navigate('/parent/dashboard');
    } else {
      navigate('/kid/home');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {targetRole === 'parent' ? (
              <>
                <Shield className="h-5 w-5 text-primary" />
                Chuyển sang chế độ Phụ huynh
              </>
            ) : (
              <>
                <Baby className="h-5 w-5 text-green-500" />
                Chuyển sang chế độ Trẻ em
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {targetRole === 'parent' 
              ? 'Nhập mã PIN để truy cập chế độ phụ huynh'
              : 'Xác nhận chuyển về chế độ trẻ em'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {targetRole === 'parent' ? (
            <div className="space-y-2">
              <Label htmlFor="pin" className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Mã PIN
              </Label>
              <Input
                id="pin"
                type="password"
                placeholder="Nhập mã PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={4}
                className="text-center text-2xl tracking-widest"
              />
              <p className="text-xs text-muted-foreground">
                Mã PIN mặc định: 1234
              </p>
            </div>
          ) : (
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">
                Bạn có chắc muốn chuyển về chế độ trẻ em không? 
                Bạn sẽ cần mã PIN để quay lại chế độ phụ huynh.
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setPin("");
              onOpenChange(false);
            }}
            className="flex-1"
          >
            Hủy
          </Button>
          <Button
            onClick={handleSwitch}
            disabled={isLoading || (targetRole === 'parent' && pin.length !== 4)}
            className="flex-1"
          >
            {isLoading ? "Đang xử lý..." : "Xác nhận"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
