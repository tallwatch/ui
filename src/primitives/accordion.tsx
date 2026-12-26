import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronRight } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";

function Accordion({
  className,
  variant = "default",
  ...props
}: AccordionPrimitive.Root.Props & { variant?: "default" | "plain" }) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-variant={variant}
      className={cn(
        "group/accordion flex w-full flex-col gap-2 data-[variant=plain]:gap-0 data-[variant=plain]:divide-y data-[variant=plain]:divide-border",
        className,
      )}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded-xl bg-muted/60 transition-colors duration-180 ease-out data-open:bg-muted motion-reduce:transition-none group-data-[variant=plain]/accordion:rounded-none group-data-[variant=plain]/accordion:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex min-h-12 min-w-0 flex-1 items-start gap-3 rounded-xl px-4 py-3.5 text-start text-sm leading-5 font-medium transition-colors duration-120 ease-out outline-hidden hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-foreground data-disabled:cursor-default data-disabled:hover:bg-transparent motion-reduce:transition-none group-data-[variant=plain]/accordion:cursor-pointer group-data-[variant=plain]/accordion:px-0 group-data-[variant=plain]/accordion:hover:bg-transparent",
          className,
        )}
        {...props}
      >
        <span
          data-slot="accordion-trigger-icon"
          aria-hidden="true"
          className="pointer-events-none mt-0.5 flex shrink-0 transition-transform duration-180 ease-out group-aria-expanded/accordion-trigger:rotate-90 group-data-disabled/accordion-trigger:invisible motion-reduce:transition-none rtl:rotate-180 rtl:group-aria-expanded/accordion-trigger:rotate-90 group-data-[variant=plain]/accordion:hidden"
        >
          <Icon icon={ChevronRight} size="md" tone="muted" />
        </span>
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-180 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "ps-11 pe-4 pb-4 leading-relaxed text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4 group-data-[variant=plain]/accordion:px-0",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
