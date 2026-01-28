import { ReactNode } from "react";
import { ParentNavbar } from "./ParentNavbar";
import { ParentSidebar } from "./ParentSidebar";

interface ParentLayoutProps {
  children: ReactNode;
}

export const ParentLayout = ({ children }: ParentLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <ParentNavbar />
      <div className="flex">
        <ParentSidebar />
        <main className="ml-64 flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
