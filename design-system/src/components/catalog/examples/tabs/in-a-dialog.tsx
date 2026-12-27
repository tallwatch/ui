"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@tallwatch/ui/primitives/dialog";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tallwatch/ui/primitives/tabs";

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];
const WEEKS = Array.from({ length: 24 }, (_, week) => ({
  week: week + 1,
  person: PEOPLE[week % PEOPLE.length],
}));

export default function ScheduleDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit schedule
      </DialogTrigger>
      <DialogContent variant="flush">
        <DialogHeader>
          <DialogTitle>Edit schedule</DialogTitle>
          <DialogDescription>Who gets paged, week by week.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="details" fill>
          <div className="shrink-0 px-4 pt-2">
            <TabsList aria-label="Schedule">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="weeks">Weeks</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="details" keepMounted>
            <div className="p-4">
              <Field>
                <FieldLabel htmlFor="schedule-name">Name</FieldLabel>
                <Input id="schedule-name" defaultValue="Shop on-call" />
              </Field>
            </div>
          </TabsContent>
          <TabsContent value="weeks">
            <ol className="flex h-72 flex-col gap-3 overflow-y-auto p-4">
              {WEEKS.map(({ week, person }) => (
                <li key={week}>
                  Week {week}: {person}
                </li>
              ))}
            </ol>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
