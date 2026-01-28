import { Shield, User, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { useRole } from "@/contexts/RoleContext";
import { useState } from "react";
import { RoleSwitchDialog } from "../RoleSwitchDialog";

export const ParentNavbar = () => {
  const { user, logout } = useAuth();
  const { role } = useRole();
  const [showSwitchDialog, setShowSwitchDialog] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden bg-white shadow-md">
              <img src="/logo.png" alt="Shield Family" className="h-full w-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Shield Family</h1>
              <p className="text-xs text-muted-foreground">Bảo vệ trẻ em - GuardianTech</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowSwitchDialog(true)}
              className="gap-2"
            >
              <UserCircle className="h-4 w-4" />
              Chế độ: {role === 'parent' ? 'Phụ huynh' : 'Trẻ em'}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent">
                    <User className="h-5 w-5 text-accent-foreground" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  {user?.name || 'Tài khoản phụ huynh'}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      <RoleSwitchDialog 
        open={showSwitchDialog} 
        onOpenChange={setShowSwitchDialog}
      />
    </>
  );
};
