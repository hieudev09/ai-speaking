interface TextContent {
  html?: string;
  markdown?: string;
  text?: string;
}

export function TextContent({ content }: { content: TextContent }) {
  const body = content.html ?? content.text ?? '';

  if (!body) {
    return (
 <div className="rounded-2xl border border-line bg-ice px-5 py-8 text-center text-ink-soft">
        No text content available.
      </div>
    );
  }

  return (
 <div className="rounded-3xl border border-line bg-ice p-6 md:p-8">
      <div
        className="prose prose-invert prose-slate max-w-none
          prose-headings:text-ink prose-headings:font-semibold
          prose-p:text-ink prose-p:leading-relaxed
          prose-strong:text-brand
          prose-a:text-brand prose-a:no-underline hover:prose-a:underline
          prose-code:rounded prose-code:bg-sky-soft prose-code:px-1.5 prose-code:py-0.5 prose-code:text-brand
          prose-pre:bg-white prose-pre:border prose-pre:border-line
          prose-blockquote:border-l-brand prose-blockquote:text-ink-soft
          prose-ul:text-ink prose-ol:text-ink
          prose-li:marker:text-brand"
        dangerouslySetInnerHTML={{ __html: body }}
      />
    </div>
  );
}
