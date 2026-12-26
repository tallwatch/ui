"use client";

import { Search, X } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Field, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@tallwatch/ui/primitives/input-group";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const SUFFIX_CODE = `import { Field, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@tallwatch/ui/primitives/input-group";

<Field data-invalid={error ? true : undefined}>
  <FieldLabel htmlFor="slug">Subdomain</FieldLabel>
  <InputGroup>
    <InputGroupInput
      id="slug"
      value={slug}
      onChange={(e) => setSlug(e.target.value)}
      aria-invalid={error ? true : undefined}
    />
    <InputGroupAddon align="inline-end">
      <InputGroupText>.tallwatch.com</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
  {error ? <FieldError>{error}</FieldError> : null}
</Field>`;

const ADDONS_CODE = `<InputGroup>
  <InputGroupInput placeholder="Search monitors" aria-label="Search monitors" />
  <InputGroupAddon><Icon icon={Search} /></InputGroupAddon>
  <InputGroupAddon align="inline-end"><Kbd>/</Kbd></InputGroupAddon>
</InputGroup>

<InputGroup>
  <InputGroupInput value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search incidents" />
  <InputGroupAddon><Icon icon={Search} /></InputGroupAddon>
  <InputGroupAddon align="inline-end">
    <Button variant="ghost" size="icon-xs" aria-label="Clear search" onClick={clear}>
      <Icon icon={X} />
    </Button>
  </InputGroupAddon>
</InputGroup>`;

export default function InputGroupSpecimen() {
  const [slug, setSlug] = useState("Harbor & Pine");
  const [query, setQuery] = useState("storefront");
  const error = SLUG.test(slug) ? null : "Use lowercase letters, numbers, and single hyphens only.";
  return (
    <>
      <SpecimenSection title="Fixed text" note="Click the suffix and the cursor still lands in the input." code={SUFFIX_CODE}>
        <div className="w-full max-w-sm">
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor="ig-slug">Subdomain</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="ig-slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                aria-invalid={error ? true : undefined}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText>.tallwatch.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            {error ? <FieldError>{error}</FieldError> : null}
          </Field>
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="Icon, key and button"
        note="Write the addon after the input, so the Tab key reaches the input first. It shows at the start unless you align it to the end."
        code={ADDONS_CODE}
      >
        <div className="flex w-full max-w-sm flex-col gap-4">
          <InputGroup>
            <InputGroupInput placeholder="Search monitors" aria-label="Search monitors" />
            <InputGroupAddon>
              <Icon icon={Search} />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupInput value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search incidents" />
            <InputGroupAddon>
              <Icon icon={Search} />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <Button variant="ghost" size="icon-xs" aria-label="Clear search" onClick={() => setQuery("")}>
                <Icon icon={X} />
              </Button>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </SpecimenSection>
    </>
  );
}
