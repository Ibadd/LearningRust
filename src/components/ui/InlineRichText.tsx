import { Fragment } from "react";

interface InlineRichTextProps {
  text: string;
}

/**
 * Renders inline backtick-delimited code spans as styled `.inline-code` elements.
 */
export function InlineRichText({ text }: InlineRichTextProps) {
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code key={index} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return part ? <Fragment key={index}>{part}</Fragment> : null;
      })}
    </>
  );
}
