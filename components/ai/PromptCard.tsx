"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type PromptCardProps = {
  message: string;
  loading: boolean;
  onMessageChange: (value: string) => void;
  onSubmit: () => void;
};

export function PromptCard({
  message,
  loading,
  onMessageChange,
  onSubmit,
}: PromptCardProps) {
  return (
    <Card className="flex h-full flex-col text-slate-900">
      <CardHeader>
        <CardTitle className="text-2xl font-[system-ui,-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display','Helvetica Neue',Arial,sans-serif]">
          Your Prompt
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <Input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          className="text-slate-900 placeholder:text-slate-500"
        />
      </CardContent>
      <CardFooter className="border-t">
        <Button
          onClick={onSubmit}
          disabled={loading || message.trim().length === 0}
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Spinner className="size-4" />
              Generating...
            </span>
          ) : (
            "Generate Response"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
