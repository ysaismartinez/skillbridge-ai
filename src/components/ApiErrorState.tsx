import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Props {
  message: string;
  onRetry: () => void;
  onDemo: () => void;
}

export function ApiErrorState({ message, onRetry, onDemo }: Props) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
      <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
      <p className="mt-3 text-base font-medium">Couldn't reach the model API</p>
      <p className="mt-1 text-sm text-muted-foreground">{message}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Button onClick={onRetry} className="gap-2">
          <RefreshCw className="h-4 w-4" /> Try again
        </Button>
        <Button variant="outline" onClick={onDemo}>
          Use Demo Mode
        </Button>
      </div>
    </div>
  );
}
