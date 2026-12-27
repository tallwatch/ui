"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import {
  Panel,
  PanelContent,
  PanelFooter,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { type SyntheticEvent, useState } from "react";

const SAVED = { name: "Harbor & Pine", email: "ops@harborpine.example" };

export default function WorkspaceForm() {
  const [saved, setSaved] = useState(SAVED);
  const [draft, setDraft] = useState(saved);
  const changed = draft.name !== saved.name || draft.email !== saved.email;

  function save(event: SyntheticEvent) {
    event.preventDefault();
    setSaved(draft);
  }

  return (
    <form onSubmit={save}>
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>Workspace</PanelTitle>
          </PanelHeading>
        </PanelHeader>
        <PanelContent stack="lg">
          <Field>
            <FieldLabel htmlFor="workspace-name">Name</FieldLabel>
            <Input
              id="workspace-name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="workspace-email">Contact email</FieldLabel>
            <Input
              id="workspace-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            />
          </Field>
        </PanelContent>
        <PanelFooter>
          <Button
            type="button"
            variant="outline"
            disabled={!changed}
            onClick={() => setDraft(saved)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={!changed}>
            Save changes
          </Button>
        </PanelFooter>
      </Panel>
    </form>
  );
}
