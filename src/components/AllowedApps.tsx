import { Youtube, BookOpen, Calculator, Music, Gamepad2, Video, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubeKids from './YouTubeKids';

const AllowedApps = () => {
  const [isYouTubeOpen, setIsYouTubeOpen] = useState(false);
  const navigate = useNavigate();
  const allowedApps = [
    {
      id: 1,
      name: 'YouTube cho trẻ em',
      icon: Youtube,
      bgColor: 'bg-red-500'
    },
    {
      id: 2,
      name: 'Học online',
      icon: BookOpen,
      bgColor: 'bg-green-500'
    },
    {
      id: 3,
      name: 'Máy tính',
      icon: Calculator,
      bgColor: 'bg-blue-500'
    },
    {
      id: 4,
      name: 'Nhạc',
      icon: Music,
      bgColor: 'bg-purple-500'
    },
    {
      id: 5,
      name: 'Trò chơi giáo dục',
      icon: Gamepad2,
      bgColor: 'bg-orange-500'
    },
    {
      id: 6,
      name: 'Lớp học trực tuyến',
      icon: Video,
      bgColor: 'bg-indigo-500'
    }
  ];

  const handleAppClick = (appId: number) => {
    if (appId === 1) {
      // Mở YouTube Kids
      setIsYouTubeOpen(true);
    } else {
      // Chuyển đến trang Blocked cho các app khác
      navigate('/kid/blocked');
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4 animate-fade-in">
        {allowedApps.map((app, index) => {
          const Icon = app.icon;
          return (
            <Card 
              key={app.id}
              className="p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-smooth hover:scale-105 active:scale-95 shadow-card border-0"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleAppClick(app.id)}
            >
              <div className={`${app.bgColor} p-4 rounded-2xl text-white`}>
                <Icon className="h-8 w-8" />
              </div>
              <span className="text-sm font-medium text-center text-card-foreground">
                {app.name}
              </span>
            </Card>
          );
        })}
      </div>

      <Dialog open={isYouTubeOpen} onOpenChange={setIsYouTubeOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] h-[95vh] p-0">
          <DialogHeader className="p-4 pb-0">
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center gap-2">
                <div className="bg-red-500 p-2 rounded-lg text-white">
                  <Youtube className="h-5 w-5" />
                </div>
                YouTube Kids
              </DialogTitle>
              <button
                onClick={() => setIsYouTubeOpen(false)}
                className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Đóng</span>
              </button>
            </div>
          </DialogHeader>
          <div className="w-full h-full p-4 pt-2">
            <YouTubeKids />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AllowedApps;

