import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { GraduationCap, LogIn, LogOut, User } from 'lucide-react';
import { toast } from 'sonner';

interface HeaderProps {
  showAdminLogin?: boolean;
  onRequestAdminLogin?: () => void;
}

export default function Header({ showAdminLogin = false, onRequestAdminLogin }: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const disabled = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      toast.success('सफलतापूर्वक लॉगआउट हो गए');
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">दयानंद हाई स्कूल</h1>
            <p className="text-xs text-muted-foreground">जुड़े रहें</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated && userProfile && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{userProfile.name}</span>
            </div>
          )}
          {showAdminLogin && (
            <Button
              onClick={handleAuth}
              disabled={disabled}
              variant={isAuthenticated ? 'outline' : 'default'}
              size="sm"
              className="gap-2"
            >
              {loginStatus === 'logging-in' ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  लॉगिन हो रहा है...
                </>
              ) : isAuthenticated ? (
                <>
                  <LogOut className="h-4 w-4" />
                  लॉगआउट
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  प्रशासक लॉगिन
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
