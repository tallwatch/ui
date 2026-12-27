type ColorRow = readonly [
  name: string,
  description: string,
  sample?: { textOn: string } | "border",
];

export const COLOR_GROUPS: Record<string, readonly ColorRow[]> = {
  surfaces: [
    ["background", "App canvas"],
    ["card", "Panels, cards and tables"],
    ["popover", "Menus, popovers and dialogs"],
    ["muted", "Wells, trays and code blocks"],
    ["accent", "Hovered and pressed controls"],
  ],
  text: [
    ["foreground", "Body text and headings", { textOn: "background" }],
    ["card-foreground", "Text on cards and panels", { textOn: "card" }],
    ["popover-foreground", "Text in menus and dialogs", { textOn: "popover" }],
    ["muted-foreground", "Labels, captions, units and timestamps", { textOn: "card" }],
  ],
  actions: [
    ["primary", "Primary buttons, checked controls and selection"],
    ["primary-foreground", "Text on primary", { textOn: "primary" }],
    ["link", "Blue text. Write text-primary, which uses this value because the fill blue is too dark to read on dark", { textOn: "card" }],
    ["secondary", "Secondary buttons and controls"],
    ["secondary-foreground", "Text on secondary", { textOn: "secondary" }],
    ["destructive", "Actions that delete or revoke. A thing that is down uses status-down instead"],
  ],
  borders: [
    ["border", "Panel edges and dividers", "border"],
    ["input", "Field borders and fills", "border"],
    ["ring", "Keyboard focus indicator", "border"],
  ],
  sidebar: [
    ["sidebar", "Navigation surface"],
    ["sidebar-foreground", "Navigation text", { textOn: "sidebar" }],
    ["sidebar-accent", "Hovered and selected navigation items"],
    ["sidebar-accent-foreground", "Text on sidebar accent", { textOn: "sidebar-accent" }],
    ["sidebar-border", "Sidebar dividers and edges", "border"],
    ["sidebar-ring", "Sidebar focus indicator", "border"],
  ],
  status: [
    ["status-up", "Passing, healthy or resolved"],
    ["status-up-foreground", "Text for healthy states", { textOn: "card" }],
    ["status-degraded", "Slow or partially available"],
    ["status-degraded-foreground", "Text for degraded states", { textOn: "card" }],
    ["status-down", "Down or failing"],
    ["status-down-foreground", "Text for failing states", { textOn: "card" }],
    ["status-paused", "Monitoring paused by a user, with muted-foreground text"],
    ["status-unknown", "Pending first check, with muted-foreground text"],
    ["status-maintenance", "Scheduled maintenance"],
    ["status-maintenance-foreground", "Text for maintenance states", { textOn: "card" }],
  ],
  charts: [
    ["chart-1", "Blue, first series"],
    ["chart-2", "Aqua, second series"],
    ["chart-3", "Violet, third series"],
    ["chart-4", "Orange, fourth series"],
    ["chart-5", "Magenta, fifth series"],
  ],
};
