// The design-system practices a machine can check. The rest are the `practices` in design-system/src/components/catalog/registry-*.ts.

// Plain ESTree nodes: oxlint ships no types for them.
type Node = any;
type Context = { filename: string; report(finding: { node: Node; message: string }): void };

const BUTTONS = new Set(["Button", "ActionButton"]);
const CONTROLS = new Set(["Input", "InputGroupInput", "Textarea", "SelectTrigger", "Switch", "Checkbox"]);
const LABELS = new Set(["label", "Label", "FieldLabel", "ItemLabel"]);

const tagName = (element: Node): string => element.openingElement.name.name ?? "";
const attribute = (element: Node, name: string): Node =>
  element.openingElement.attributes.find((a: Node) => a.type === "JSXAttribute" && a.name.name === name);
const isSpread = (element: Node): boolean =>
  element.openingElement.attributes.some((a: Node) => a.type === "JSXSpreadAttribute");
const isNamed = (element: Node): boolean =>
  Boolean(attribute(element, "aria-label") ?? attribute(element, "aria-labelledby"));
const literal = (element: Node, name: string): string => {
  const value = attribute(element, name)?.value;
  return typeof value?.value === "string" ? value.value : "";
};

function descendants(element: Node): Node[] {
  return (element.children ?? []).flatMap((child: Node) => [child, ...descendants(child)]);
}

/** Text a screen reader gets from inside the element; an expression counts, since it may render text. */
function hasReadableText(element: Node): boolean {
  return (element.children ?? []).some((child: Node) => {
    if (child.type === "JSXText") return child.value.trim() !== "";
    if (child.type === "JSXExpressionContainer") return child.expression.type !== "JSXEmptyExpression";
    if (child.type !== "JSXElement") return child.type === "JSXFragment" && hasReadableText(child);
    const classes = literal(child, "className").split(/\s+/);
    return !classes.includes("hidden") && hasReadableText(child);
  });
}

function hasIconOnly(element: Node): boolean {
  const children = element.children.filter((c: Node) => c.type !== "JSXText" || c.value.trim() !== "");
  return (
    children.length > 0 &&
    children.every((c: Node) => c.type === "JSXElement" && tagName(c) === "Icon")
  );
}

function isInside(node: Node, names: Set<string>): boolean {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === "JSXElement" && names.has(tagName(parent))) return true;
  }
  return false;
}

/** A button passed as `render={<Button />}` gets its children and often its label from the element around it. */
const isRenderProp = (element: Node): boolean =>
  element.parent?.type === "JSXExpressionContainer" && element.parent.parent?.type === "JSXAttribute";

function elementRule(check: (element: Node, report: (message: string) => void) => void) {
  return {
    create: (context: Context) => ({
      JSXElement: (element: Node) => check(element, (message) => context.report({ node: element.openingElement, message })),
    }),
  };
}

const rules = {
  "button-name": elementRule((element, report) => {
    if (!BUTTONS.has(tagName(element)) || isNamed(element) || isSpread(element) || isRenderProp(element)) return;
    const hidesLabel = descendants(element).some(
      (n) => n.type === "JSXElement" && literal(n, "className").split(/\s+/).includes("hidden"),
    );
    if (hasIconOnly(element) || (hidesLabel && !hasReadableText(element))) {
      report("A button that shows only an icon, at any width, needs an aria-label that names the action.");
    }
  }),
  "action-button": elementRule((element, report) => {
    if (tagName(element) !== "Button") return;
    const inner = descendants(element);
    if (inner.some((n) => n.type === "JSXElement" && tagName(n) === "Spinner")) {
      report("Use ActionButton for a button that shows its own progress, not a Spinner inside a Button.");
    } else if (inner.some((n) => n.type === "JSXText" && /^\s*(Retry|Try again)\s*$/.test(n.value))) {
      report("Use ActionButton for Retry, so the press shows that the request is running again.");
    }
  }),
  "button-title": elementRule((element, report) => {
    if (BUTTONS.has(tagName(element)) && attribute(element, "title")) {
      report("Use Tooltip, not title: title never shows on touch or keyboard focus.");
    }
  }),
  "alert-icon": elementRule((element, report) => {
    if (tagName(element) !== "Alert" || ["", "default"].includes(literal(element, "variant"))) return;
    if (element.children.some((c: Node) => c.type === "JSXElement" && tagName(c) === "Icon")) {
      report("Drop the Icon: an Alert in a color style draws its own. Pass one only to the neutral style.");
    }
  }),
  "control-label": elementRule((element, report) => {
    if (!CONTROLS.has(tagName(element)) || isNamed(element) || isSpread(element)) return;
    if (attribute(element, "id") || isInside(element, LABELS)) return;
    report("Give the control a visible FieldLabel through a matching id, or an aria-label when the layout has no label.");
  }),
  "confirm-dialog": {
    create: (context: Context) => ({
      JSXOpeningElement: (node: Node) => {
        if (node.name.name !== "AlertDialogContent" || !/apps[\\/]web[\\/]/.test(context.filename)) return;
        if (/(confirm-dialog|org-danger-zone)\.tsx$/.test(context.filename)) return;
        context.report({ node, message: "Use ConfirmDialog from components/shared, which keeps the dialog open while the action runs." });
      },
    }),
  },
  "error-toast": {
    create: (context: Context) => ({
      CallExpression: (node: Node) => {
        const { callee, arguments: args } = node;
        if (callee.type !== "MemberExpression" || callee.object.name !== "toast" || callee.property.name !== "error") return;
        if (args[0]?.type === "CallExpression" && /error/i.test(args[0].callee.name ?? "")) {
          context.report({ node, message: "Title an error toast with what failed (Couldn't save the monitor) and put the reason in its description." });
        }
      },
    }),
  },
  "real-plural": {
    create: (context: Context) => {
      const check = (node: Node, text: string) => {
        if (/[a-z]\(s\)/.test(text)) context.report({ node, message: "Write the real plural for the count, not (s)." });
      };
      return {
        JSXText: (node: Node) => check(node, node.value),
        Literal: (node: Node) => typeof node.value === "string" && check(node, node.value),
        TemplateElement: (node: Node) => check(node, node.value.raw),
      };
    },
  },
};

export default { meta: { name: "practices" }, rules };
