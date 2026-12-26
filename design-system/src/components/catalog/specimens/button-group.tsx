"use client";

import { ChevronDown, ChevronUp } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { CRUMB_SWITCHER_CODE, CrumbSwitcherDemo } from "./crumb-switcher";

const MENU_CODE = `<ButtonGroup>
  <Button variant="outline" onClick={edit}>Edit</Button>
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="More actions" />}>
      <Icon icon={ChevronDown} />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem onClick={pause}>Pause</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</ButtonGroup>`;

const STEPPER_CODE = `<ButtonGroup aria-label="Step through logs">
  <Button variant="outline" size="icon" aria-label="Previous log" disabled={!hasPrev} onClick={selectPrev}>
    <Icon icon={ChevronUp} />
  </Button>
  <Button variant="outline" size="icon" aria-label="Next log" disabled={!hasNext} onClick={selectNext}>
    <Icon icon={ChevronDown} />
  </Button>
</ButtonGroup>`;

const WIDTH_CODE = `<ButtonGroup width="responsive" aria-label="Actions for selected monitors">
  <Button variant="outline">Pause</Button>
  <Button variant="outline">Resume</Button>
  <Button variant="destructive">Delete</Button>
</ButtonGroup>`;

export default function ButtonGroupSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: ["outline", "secondary", "default"], size: ["default", "sm", "xs"] }}
        code={(props) => `import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";

<ButtonGroup aria-label="Step through incidents">
  <Button${props}>Previous</Button>
  <Button${props}>Next</Button>
</ButtonGroup>`}
      >
        {(props) => (
          <ButtonGroup aria-label="Step through incidents">
            <Button {...props}>Previous</Button>
            <Button {...props}>Next</Button>
          </ButtonGroup>
        )}
      </Playground>
      <SpecimenSection title="Action with a menu" note="The main action runs at once. The rest wait in the menu." code={MENU_CODE}>
        <ButtonGroup>
          <Button variant="outline">Edit</Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="More actions" />}>
              <Icon icon={ChevronDown} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Pause</DropdownMenuItem>
              <DropdownMenuItem>Run check</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
      </SpecimenSection>
      <SpecimenSection title="Icon pair" note="At the first or last item, disable the button that leads nowhere." code={STEPPER_CODE}>
        <ButtonGroup aria-label="Step through logs">
          <Button variant="outline" size="icon" aria-label="Previous log" disabled>
            <Icon icon={ChevronUp} />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next log">
            <Icon icon={ChevronDown} />
          </Button>
        </ButtonGroup>
      </SpecimenSection>
      <SpecimenSection title="Responsive width" note="Fills the row on a phone and fits its buttons on wider screens." code={WIDTH_CODE}>
        <div className="flex w-full justify-center">
          <ButtonGroup width="responsive" aria-label="Actions for selected monitors">
            <Button variant="outline">Pause</Button>
            <Button variant="outline">Resume</Button>
            <Button variant="destructive">Delete</Button>
          </ButtonGroup>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Quiet" note="Plain text until people point at it, for a breadcrumb that also switches." code={CRUMB_SWITCHER_CODE}>
        <CrumbSwitcherDemo />
      </SpecimenSection>
    </>
  );
}
