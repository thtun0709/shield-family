import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (email && password) {
        await login(email, password, "parent");
        
        toast({
          title: "Đăng nhập thành công",
          description: "Chào mừng bạn trở lại!",
        });
        
        navigate("/parent/dashboard");
      } else {
        toast({
          title: "Đăng nhập thất bại",
          description: "Vui lòng nhập đầy đủ thông tin",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Đã có lỗi xảy ra",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-2xl mx-6">
        <div className="flex flex-col items-center animate-fade-in">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl overflow-hidden bg-white shadow-lg">
            <img src="/logo.png" alt="Shield Family Logo" className="h-full w-full object-contain" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Chào mừng trở lại</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Đăng nhập vào tài khoản Shield Family của bạn
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-6">
          <div className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="mt-1 h-12 text-base"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">Mật khẩu</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 h-12 text-base"
              />
            </div>
          </div>

          <div className="flex items-center">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
            />
            <label
              htmlFor="remember"
              className="ml-2 text-sm text-gray-600 cursor-pointer"
            >
              Remember me
            </label>
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700"
            disabled={isLoading}
          >
            {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </form>

        {/* Separator */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">hoặc</span>
          </div>
        </div>

        {/* Kid Mode Button */}
        <Button
          type="button"
          variant="outline"
          className="w-full h-12 text-base font-medium border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
          onClick={() => navigate('/kid/home')}
        >
          <Shield className="h-5 w-5 mr-2" />
          Vào chế độ trẻ em
        </Button>

        <div className="text-center text-sm text-gray-500 mt-6">
          Bảo vệ cho trẻ em - GuardianTech
        </div>
      </div>
    </div>
  );
};

export default Login;
