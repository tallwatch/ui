import { CodeView } from "@tallwatch/ui/primitives/code-block";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ComponentProps, ReactElement } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { readContent } from "./content";
import { Example } from "./example";
import { Contrast, Swatches } from "./foundation-colors";
import { Durations } from "./foundation-motion";
import { NestedRadius } from "./foundation-radius";
import { TypeFonts, TypeNumbers, TypeScale, TypeTogether } from "./foundation-typography";
import { Installation } from "./installation";
import { PropsTables } from "./props-tables";
import { InlineCode } from "./prose";

// A block of several lines gets a title; a composition tree is for reading, so it has none and no copy button.
const FENCE_TITLE: Record<string, string> = { tsx: "TSX", json: "JSON", bash: "Terminal", markdown: "Markdown" };

const COMPONENTS = {
  // data-toc puts a heading in the "On this page" list.
  h2: (props: ComponentProps<"h2">) => <h2 data-toc="" {...props} />,
  // A full address can be a file of this site, such as /llms.txt, which Link would open as a page.
  a: ({ href = "", ...props }: ComponentProps<"a">) =>
    href.startsWith("http") ? <a href={href} {...props} /> : <Link href={href} {...props} />,
  code: InlineCode,
  table: (props: ComponentProps<"table">) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  pre: ({ children }: { children?: ReactElement<{ children: string; className?: string }> }) => {
    const code = children?.props.children.trimEnd() ?? "";
    const language = children?.props.className?.replace("language-", "") ?? "text";
    return (
      <div className="not-typeset mt-4">
        <CodeView
          code={code}
          language={language}
          title={code.includes("\n") ? FENCE_TITLE[language] : undefined}
          copyable={language !== "text"}
        />
      </div>
    );
  },
  Kbd: ({ children }: { children: string }) => (
    <span className="not-typeset">
      <Kbd>{children}</Kbd>
    </span>
  ),
  // Tailwind reads the class names from the .mdx files too.
  Sample: ({ look }: { look: string }) => (
    <span aria-hidden="true" className={`mb-2 block h-12 w-20 sm:me-3 sm:mb-0 sm:inline-block sm:align-top ${look}`} />
  ),
  Swatches,
  Contrast,
  Durations,
  NestedRadius,
  TypeScale,
  TypeTogether,
  TypeNumbers,
  TypeFonts,
};

/** content/<slug>.mdx, drawn with shadcn's typeset. */
export async function MdxPage({ slug }: { slug: string }) {
  const source = readContent(slug);
  const Playground = source.startsWith("<Playground />") ? (await import(`./playgrounds/${slug}.tsx`)).default : null;
  return (
    <div className="typeset typeset-docs">
      <MDXRemote
        source={source}
        components={{
          ...COMPONENTS,
          Example: (props: { file: string; wide?: boolean }) => <Example slug={slug} {...props} />,
          ...(Playground && { Playground }),
          Installation: () => <Installation slug={slug} />,
          Props: () => <PropsTables slug={slug} />,
        }}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
      />
    </div>
  );
}
