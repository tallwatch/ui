import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Label } from "@tallwatch/ui/primitives/label";
import type { ComponentProps, ReactNode } from "react";

export function SettingsGroup({
  inset = false,
  ...props
}: Omit<ComponentProps<"div">, "className"> & { inset?: boolean }) {
  return (
    <div
      data-slot="settings-group"
      data-inset={inset}
      className="flex flex-col divide-y divide-border"
      {...props}
    />
  );
}

export function SettingsRow({
  label,
  description,
  media,
  htmlFor,
  disabledReason,
  children,
}: {
  label: ReactNode;
  description?: ReactNode;
  media?: ReactNode;
  htmlFor?: string;
  disabledReason?: ReactNode;
  children?: ReactNode;
}) {
  // Only a named control gets the text: a field describes every input inside it, dialogs included.
  const Row = htmlFor == null ? "div" : FieldPrimitive.Root;
  const text = (
    <div className="text-sm text-pretty text-muted-foreground">
      {disabledReason == null ? (
        description
      ) : (
        // Spans keep the space between the two in the text Chrome gives screen readers.
        <>
          <span>{description}</span> <span>{disabledReason}</span>
        </>
      )}
    </div>
  );
  return (
    <Row
      data-slot="settings-row"
      data-disabled={disabledReason == null ? undefined : ""}
      className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 in-data-[inset=true]:px-4 in-data-[inset=true]:first:pt-4 in-data-[inset=true]:last:pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <div className="flex min-w-0 items-center gap-3">
        {media == null ? null : <div className="flex shrink-0">{media}</div>}
        <div className="flex min-w-0 flex-col gap-0.5">
          {htmlFor == null ? (
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium">{label}</div>
          ) : (
            <Label htmlFor={htmlFor}>{label}</Label>
          )}
          {description == null && disabledReason == null ? null : htmlFor == null ? (
            text
          ) : (
            <FieldPrimitive.Description render={text} />
          )}
        </div>
      </div>
      {children == null ? null : (
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center sm:justify-end">
          {children}
        </div>
      )}
    </Row>
  );
}
