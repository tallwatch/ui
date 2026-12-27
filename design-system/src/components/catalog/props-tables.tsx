import { type ApiProp, loadApi } from "./component-doc";
import { headingId } from "./docs-prose";
import { Prose } from "./prose";

/** Every part and its props, from api/<slug>.ts. */
export async function PropsTables({ slug }: { slug: string }) {
  return Object.entries(await loadApi(slug)).map(([name, part]) => (
    <section key={name}>
      <h3 id={headingId(name)}>{name}</h3>
      <p>
        <Prose>{part.does}</Prose>
      </p>
      {part.props ? <PropsTable props={Object.entries(part.props)} /> : null}
    </section>
  ));
}

function PropsTable({ props }: { props: [string, ApiProp][] }) {
  const hasDefault = props.some(([, doc]) => doc.default);
  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            {hasDefault ? <th>Default</th> : null}
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map(([name, doc]) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
                {doc.required ? <div className="mt-1 text-xs text-muted-foreground">Required</div> : null}
              </td>
              <td>
                <span className="font-mono text-xs text-muted-foreground">
                  {doc.type ?? Object.keys(doc.values ?? {}).join(" | ")}
                </span>
              </td>
              {hasDefault ? <td className="whitespace-nowrap">{doc.default ? <code>{doc.default}</code> : null}</td> : null}
              <td className="min-w-48">
                <Description doc={doc} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Description({ doc }: { doc: ApiProp }) {
  return (
    <>
      {doc.does ? <Prose>{doc.does}</Prose> : null}
      {Object.entries(doc.values ?? {}).map(([value, does]) => (
        <div key={value} className="not-first:mt-1.5">
          <Prose>{`\`${value}\` ${does}`}</Prose>
        </div>
      ))}
    </>
  );
}
