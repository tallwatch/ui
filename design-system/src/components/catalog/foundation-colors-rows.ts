type ColorRow = readonly [
  name: string,
  description: string,
  sample?: { textOn: string } | "border",
];

type ColorGroup = {
  title: string;
  note: string;
  rows: readonly ColorRow[];
};

export const COLOR_GROUPS: readonly ColorGroup[] = [
  {
    title: "Surfaces",
    note: "Use surface tokens for fills, with their paired foregrounds for text.",
    rows: [
      ["background", "App canvas"],
      ["card", "Panels, cards and tables"],
      ["popover", "Menus, popovers and dialogs"],
      ["muted", "Wells, trays and code blocks"],
      ["accent", "Hovered and pressed controls"],
    ],
  },
  {
    title: "Text",
    note: "Use foreground tokens on the surfaces they are named for.",
    rows: [
      ["foreground", "Body text and headings", { textOn: "background" }],
      ["card-foreground", "Text on cards and panels", { textOn: "card" }],
      ["popover-foreground", "Text in menus and dialogs", { textOn: "popover" }],
      ["muted-foreground", "Labels, captions and metadata", { textOn: "card" }],
      ["accent-foreground", "Text on accent surfaces", { textOn: "accent" }],
    ],
  },
  {
    title: "Actions",
    note: "Blue marks the primary action. Secondary actions use a neutral fill.",
    rows: [
      ["primary", "Primary buttons, checked controls and selection"],
      ["primary-foreground", "Text on primary", { textOn: "primary" }],
      ["link", "Text links, as text-primary", { textOn: "card" }],
      ["secondary", "Secondary buttons and controls"],
      ["secondary-foreground", "Text on secondary", { textOn: "secondary" }],
      ["destructive", "Actions such as deleting or revoking access"],
    ],
  },
  {
    title: "Borders and focus",
    note: "Use border-border for dividers, border-input for fields and ring-ring for focus.",
    rows: [
      ["border", "Panel edges and dividers", "border"],
      ["input", "Field borders and fills", "border"],
      ["ring", "Keyboard focus indicator", "border"],
    ],
  },
  {
    title: "Sidebar",
    note: "Navigation has its own surface, hover, selection and focus roles.",
    rows: [
      ["sidebar", "Navigation surface"],
      ["sidebar-foreground", "Navigation text", { textOn: "sidebar" }],
      ["sidebar-primary", "Primary emphasis in navigation"],
      ["sidebar-primary-foreground", "Text on sidebar primary", { textOn: "sidebar-primary" }],
      ["sidebar-accent", "Hovered and selected navigation items"],
      ["sidebar-accent-foreground", "Text on sidebar accent", { textOn: "sidebar-accent" }],
      ["sidebar-border", "Sidebar dividers and edges", "border"],
      ["sidebar-ring", "Sidebar focus indicator", "border"],
    ],
  },
  {
    title: "Status",
    note: "Pair each status with a label or shape. Use the solid color for marks, /10 for tints and /30 for borders.",
    rows: [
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
  },
  {
    title: "Charts",
    note: "Use these categorical series colors in order. Use status colors for series that represent a state.",
    rows: [
      ["chart-1", "Blue, first series"],
      ["chart-2", "Aqua, second series"],
      ["chart-3", "Violet, third series"],
      ["chart-4", "Orange, fourth series"],
      ["chart-5", "Magenta, fifth series"],
    ],
  },
];

export const CONTRAST_ROWS = [
  ["Default text on card", 19.80, 17.18, 4.5],
  ["Muted text on card", 4.74, 6.94, 4.5],
  ["Text on primary", 6.28, 8.11, 4.5],
  ["Link on card", 6.82, 4.76, 4.5],
  ["Text on sidebar primary", 4.82, 3.46, 4.5],
  ["Status text on its tint (lowest)", 4.17, 6.08, 4.5],
  ["Status solid on card (lowest)", 3.34, 3.39, 3],
  ["Off switch track on card", 2.71, 4.00, 3],
  ["Focus ring at 50% on card", 1.54, 1.87, 3],
  ["Field border on card", 1.26, 1.58, 3],
] as const;
