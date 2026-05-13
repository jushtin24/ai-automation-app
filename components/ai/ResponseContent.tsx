import * as React from "react";

type ResponseContentProps = {
  response: string;
};

export function ResponseContent({ response }: ResponseContentProps) {
  const renderInline = (text: string) => {
    const parts: Array<string | React.ReactNode> = [];
    const regex = /\*\*([^*]+)\*\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let boldIndex = 0;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      parts.push(
        <strong key={`b-${boldIndex++}`} className="font-semibold text-slate-900">
          {match[1]}
        </strong>
      );
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  };

  const formatResponse = (text: string) => {
    const lines = text.split(/\r?\n/);
    const nodes: React.ReactNode[] = [];
    let listItems: string[] = [];
    let keyIndex = 0;

    const flushList = () => {
      if (listItems.length === 0) {
        return;
      }

      const items = listItems.map((item) => (
        <li key={`li-${keyIndex++}`} className="list-disc">
          {renderInline(item)}
        </li>
      ));

      nodes.push(
        <ul key={`ul-${keyIndex++}`} className="ml-5 space-y-1">
          {items}
        </ul>
      );

      listItems = [];
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();

      if (line.startsWith("- ") || line.startsWith("* ")) {
        listItems.push(line.slice(2).trim());
        continue;
      }

      flushList();

      if (line.length === 0) {
        nodes.push(<div key={`spacer-${keyIndex++}`} className="h-2" />);
        continue;
      }

      if (line.startsWith("#")) {
        const cleaned = line.replace(/^#+\s*/, "");
        nodes.push(
          <p key={`h-${keyIndex++}`} className="font-semibold text-slate-900">
            {renderInline(cleaned)}
          </p>
        );
        continue;
      }

      nodes.push(
        <p key={`p-${keyIndex++}`} className="whitespace-pre-wrap">
          {renderInline(line)}
        </p>
      );
    }

    flushList();

    return nodes;
  };

  if (!response) {
    return <p className="whitespace-pre-wrap">No response yet.</p>;
  }

  return <div className="space-y-2">{formatResponse(response)}</div>;
}
