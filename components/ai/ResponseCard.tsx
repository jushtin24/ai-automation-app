import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponseContent } from "@/components/ai/ResponseContent";

type ResponseCardProps = {
  response: string;
};

export function ResponseCard({ response }: ResponseCardProps) {
  return (
    <Card className="flex h-full flex-col text-slate-900">
      <CardHeader>
        <CardTitle className="text-2xl font-[system-ui,-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display','Helvetica Neue',Arial,sans-serif]">
          AI Response
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <ResponseContent response={response} />
      </CardContent>
    </Card>
  );
}
