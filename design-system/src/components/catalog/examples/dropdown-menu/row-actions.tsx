"use client";

import {
  EllipsisVertical,
  Pause,
  Pencil,
  Play,
  Trash2,
} from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@tallwatch/ui/primitives/alert-dialog";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import Link from "next/link";
import { useState } from "react";

function ConfirmDelete({
  open,
  onOpenChange,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDelete: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Checkout API?</AlertDialogTitle>
          <AlertDialogDescription>
            Its checks stop and its history is deleted. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button variant="destructive" onClick={onDelete}>
            Delete monitor
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function RowActions() {
  const [status, setStatus] = useState("Up");
  const [confirming, setConfirming] = useState(false);
  const paused = status === "Paused";

  return (
    <div className="w-full max-w-sm">
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>Checkout API</ItemTitle>
          <ItemDescription>{status}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={status === "Deleted"}
              render={<Button variant="ghost" size="icon-sm" />}
              aria-label="Checkout API actions"
            >
              <Icon icon={EllipsisVertical} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem render={<Link href="#edit" />}>
                <Icon icon={Pencil} />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setStatus(paused ? "Up" : "Paused")}
              >
                <Icon icon={paused ? Play : Pause} />
                {paused ? "Resume" : "Pause"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setConfirming(true)}
              >
                <Icon icon={Trash2} />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ItemActions>
      </Item>
      <ConfirmDelete
        open={confirming}
        onOpenChange={setConfirming}
        onDelete={() => {
          setStatus("Deleted");
          setConfirming(false);
        }}
      />
    </div>
  );
}
