import VTLogo from '@/components/vt-logo';
import { Progress } from '@/components/ui/progress';

type LoadingScreenProps = {
  progress: number;
};

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <VTLogo className="w-16 h-16"/>
        <div className="w-48 text-center">
          <Progress value={progress} className="h-1 bg-gray-700" />
          <p className="mt-2 text-sm text-muted-foreground">
            Loading {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
}
