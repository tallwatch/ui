"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { SpecimenSection } from "../specimen-layout";

const OPTIONS = ["Follow redirects", "Warn 14 days before the SSL certificate expires"];

const ERROR_CODE = `import { Field, FieldDescription, FieldError, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";

<Field data-invalid={error ? true : undefined}>
  <FieldLabel htmlFor="page-name">Name</FieldLabel>
  <Input id="page-name" aria-invalid={error ? true : undefined} />
  {error ? (
    <FieldError>{error}</FieldError>
  ) : (
    <FieldDescription>Shown as the page title.</FieldDescription>
  )}
</Field>`;

const SET_CODE = `<FieldSet>
  <FieldLegend>Escalation policy</FieldLegend>
  <FieldDescription>Each step pages its channels if nobody acknowledges.</FieldDescription>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="policy-name">Policy name</FieldLabel>
      <Input id="policy-name" />
    </Field>
  </FieldGroup>
</FieldSet>`;

const ASIDE_CODE = `<FieldSet layout="aside">
  <FieldLegend>Who gets alerted</FieldLegend>
  <FieldDescription>Applies on the next incident.</FieldDescription>
  <FieldGroup>{/* fields */}</FieldGroup>
</FieldSet>`;

const OPTIONS_CODE = `<FieldSet>
  <FieldLegend variant="label">Website options</FieldLegend>
  <Field orientation="horizontal">
    <Checkbox id="redirects" defaultChecked />
    <FieldLabel htmlFor="redirects" weight="normal">Follow redirects</FieldLabel>
  </Field>
</FieldSet>`;

const RESPONSIVE_CODE = `<FieldGroup>
  <Field orientation="responsive">
    <FieldContent>
      <FieldLabel htmlFor="weekly">Weekly report</FieldLabel>
      <FieldDescription>A Monday summary of uptime and confirmed incidents.</FieldDescription>
    </FieldContent>
    <Switch id="weekly" defaultChecked />
  </Field>
</FieldGroup>`;

const SEPARATOR_CODE = `<FieldGroup>
  <Button variant="outline" width="full">Continue with GitHub</Button>
  <FieldSeparator>or</FieldSeparator>
  <Field>
    <FieldLabel htmlFor="email">Email</FieldLabel>
    <Input id="email" type="email" />
  </Field>
</FieldGroup>`;

export default function FieldSpecimen() {
  return (
    <>
      <SpecimenSection title="Description and error" note="Mark the field as well as the input, so the label turns red too." code={ERROR_CODE}>
        <div className="flex w-full max-w-sm flex-col gap-6">
          <Field>
            <FieldLabel htmlFor="f-name">Name</FieldLabel>
            <Input id="f-name" defaultValue="Harbor & Pine status" />
            <FieldDescription>Shown as the page title.</FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="f-empty">Name</FieldLabel>
            <Input id="f-empty" aria-invalid />
            <FieldError>Enter a name for the page.</FieldError>
          </Field>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Field set" note="A legend and a description for several fields that belong together." code={SET_CODE}>
        <div className="w-full max-w-sm">
          <FieldSet>
            <FieldLegend>Escalation policy</FieldLegend>
            <FieldDescription>Each step pages its channels if nobody acknowledges.</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="f-policy">Policy name</FieldLabel>
                <Input id="f-policy" defaultValue="Critical services" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Field set in a wide form" note="From lg up the legend and description sit beside the fields. Below that they stack." code={ASIDE_CODE}>
        <div className="w-full">
          <FieldSet layout="aside">
            <FieldLegend>Who gets alerted</FieldLegend>
            <FieldDescription>Applies on the next incident.</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="f-aside-policy">Policy name</FieldLabel>
                <Input id="f-aside-policy" defaultValue="Critical services" />
              </Field>
              <Field>
                <FieldLabel htmlFor="f-aside-wait">Wait</FieldLabel>
                <Input id="f-aside-wait" defaultValue="5 minutes" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Options under one label" note="The legend matches the labels around it, and the options stay lighter than the legend." code={OPTIONS_CODE}>
        <FieldSet>
          <FieldLegend variant="label">Website options</FieldLegend>
          {OPTIONS.map((option, i) => (
            <Field key={option} orientation="horizontal">
              <Checkbox id={`f-option-${i}`} defaultChecked />
              <FieldLabel htmlFor={`f-option-${i}`} weight="normal">
                {option}
              </FieldLabel>
            </Field>
          ))}
        </FieldSet>
      </SpecimenSection>
      <SpecimenSection title="Responsive" note="The control sits beside its label when the group is wide, and under it when the group is narrow." code={RESPONSIVE_CODE}>
        {["max-w-lg", "max-w-xs"].map((width) => (
          <div key={width} className={`w-full ${width}`}>
            <FieldGroup>
              <Field orientation="responsive">
                <FieldContent>
                  <FieldLabel htmlFor={`f-weekly-${width}`}>Weekly report</FieldLabel>
                  <FieldDescription>A Monday summary of uptime and confirmed incidents.</FieldDescription>
                </FieldContent>
                <div>
                  <Switch id={`f-weekly-${width}`} defaultChecked />
                </div>
              </Field>
            </FieldGroup>
          </div>
        ))}
      </SpecimenSection>
      <SpecimenSection title="Separator" note="Between two ways to do the same thing." code={SEPARATOR_CODE}>
        <div className="w-full max-w-sm">
          <FieldGroup>
            <Button variant="outline" width="full">Continue with GitHub</Button>
            <FieldSeparator>or</FieldSeparator>
            <Field>
              <FieldLabel htmlFor="f-email">Email</FieldLabel>
              <Input id="f-email" type="email" placeholder="you@company.com" />
            </Field>
            <Button width="full">Continue with email</Button>
          </FieldGroup>
        </div>
      </SpecimenSection>
    </>
  );
}
