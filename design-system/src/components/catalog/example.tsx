import { readContentFile } from "./content";
import { ExampleCode } from "./example-code";
import { Specimen } from "./specimen";

// The page runs the file and prints the same file, so the code shown is the code that ran.
export async function Example({ slug, file, wide }: { slug: string; file: string; wide?: boolean }) {
  const { default: Demo } = await import(`./examples/${slug}/${file}.tsx`);
  return (
    <Specimen align={wide ? "stretch" : "center"} below={<ExampleCode code={readExample(slug, file)} folded />}>
      <Demo />
    </Specimen>
  );
}

export const readExample = (slug: string, file: string) =>
  readContentFile(`src/components/catalog/examples/${slug}/${file}.tsx`).trimEnd();
