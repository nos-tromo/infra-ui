// src/cn.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/primitives/Button.tsx
import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var button = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "border border-border bg-muted text-foreground hover:bg-accent",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        danger: "bg-danger text-primary-foreground hover:bg-danger/90"
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm"
      }
    },
    defaultVariants: { variant: "primary", size: "md" }
  }
);
var Button = forwardRef(
  ({ className, variant, size, ...props }, ref) => /* @__PURE__ */ jsx("button", { ref, className: cn(button({ variant, size }), className), ...props })
);
Button.displayName = "Button";

// src/primitives/ToggleButton.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
var ToggleButton = forwardRef2(
  ({ pressed, size, className, ...props }, ref) => /* @__PURE__ */ jsx2(
    "button",
    {
      ref,
      type: "button",
      "aria-pressed": pressed,
      className: cn(button({ variant: pressed ? "primary" : "secondary", size }), className),
      ...props
    }
  )
);
ToggleButton.displayName = "ToggleButton";

// src/primitives/IconButton.tsx
import {
  forwardRef as forwardRef3
} from "react";

// src/primitives/Spinner.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function Spinner({ className, label = "Loading" }) {
  return /* @__PURE__ */ jsx3(
    "span",
    {
      role: "status",
      "aria-label": label,
      className: cn(
        "inline-block h-4 w-4 animate-spin rounded-full border-2 border-muted border-t-primary",
        className
      )
    }
  );
}

// src/primitives/IconButton.tsx
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
function shell(adorned, tone, className) {
  return cn(
    "shrink-0",
    adorned ? "gap-1.5 px-2.5" : "aspect-square px-0",
    tone === "danger" && "hover:text-danger",
    className
  );
}
var IconButton = forwardRef3(
  ({
    icon,
    label,
    hint,
    children,
    tone = "default",
    busy = false,
    disabled,
    variant = "ghost",
    size = "sm",
    className,
    ...props
  }, ref) => /* @__PURE__ */ jsxs(
    Button,
    {
      ref,
      type: "button",
      variant,
      size,
      "aria-label": label,
      title: hint ?? label,
      "aria-busy": busy || void 0,
      disabled: disabled || busy,
      className: shell(children != null, tone, className),
      ...props,
      children: [
        busy ? /* @__PURE__ */ jsx4(Spinner, { className: "h-4 w-4", label }) : icon,
        children
      ]
    }
  )
);
IconButton.displayName = "IconButton";
var IconLink = forwardRef3(
  ({
    icon,
    label,
    hint,
    children,
    tone = "default",
    variant = "ghost",
    size = "sm",
    className,
    ...props
  }, ref) => /* @__PURE__ */ jsxs(
    "a",
    {
      ref,
      "aria-label": label,
      title: hint ?? label,
      className: cn(button({ variant, size }), shell(children != null, tone, className)),
      ...props,
      children: [
        icon,
        children
      ]
    }
  )
);
IconLink.displayName = "IconLink";

// src/primitives/CycleButton.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function CycleButton({
  name,
  options,
  value,
  onChange,
  ...props
}) {
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const current = options[index];
  const next = options[(index + 1) % options.length];
  return /* @__PURE__ */ jsx5(
    IconButton,
    {
      icon: current.icon,
      label: `${name}: ${current.label}`,
      onClick: () => onChange(next.value),
      ...props
    }
  );
}

// src/primitives/HoverIconAction.tsx
import { forwardRef as forwardRef4 } from "react";
import { jsx as jsx6 } from "react/jsx-runtime";
var HoverIconAction = forwardRef4(
  ({ icon, label, className, ...props }, ref) => /* @__PURE__ */ jsx6(
    Button,
    {
      ref,
      type: "button",
      variant: "ghost",
      size: "sm",
      "aria-label": label,
      title: label,
      className: cn(
        "aspect-square px-0 opacity-0 transition-opacity",
        "group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100",
        className
      ),
      ...props,
      children: icon
    }
  )
);
HoverIconAction.displayName = "HoverIconAction";

// src/primitives/DisclosureText.tsx
import { forwardRef as forwardRef5 } from "react";
import { jsx as jsx7 } from "react/jsx-runtime";
var DisclosureText = forwardRef5(
  ({ expanded, controls, className, ...props }, ref) => /* @__PURE__ */ jsx7(
    "button",
    {
      ref,
      type: "button",
      "aria-expanded": expanded,
      "aria-controls": controls,
      className: cn(
        "max-w-full cursor-pointer break-words rounded-sm text-left transition-colors hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className
      ),
      ...props
    }
  )
);
DisclosureText.displayName = "DisclosureText";

// src/primitives/iconActions.tsx
import { forwardRef as forwardRef6 } from "react";

// src/icons/index.tsx
import { jsx as jsx8, jsxs as jsxs2 } from "react/jsx-runtime";
var base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true
};
var DownloadIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12 3v12" }),
  /* @__PURE__ */ jsx8("path", { d: "m7.5 10.5 4.5 4.5 4.5-4.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" })
] });
var PlusIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M12 5v14M5 12h14" }) });
var XIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M18 6 6 18M6 6l12 12" }) });
var TrashIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M4 7h16M10 11v6M14 11v6" }),
  /* @__PURE__ */ jsx8("path", { d: "M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" }),
  /* @__PURE__ */ jsx8("path", { d: "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" })
] });
var ChevronDownIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "m6 9 6 6 6-6" }) });
var ChevronUpIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "m6 15 6-6 6 6" }) });
var ChevronsUpDownIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "m7 15 5 5 5-5" }),
  /* @__PURE__ */ jsx8("path", { d: "m7 9 5-5 5 5" })
] });
var WarningIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 9v4M12 17h.01" })
] });
var InfoIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("circle", { cx: "12", cy: "12", r: "9" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 16v-5M12 8h.01" })
] });
var HelpIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("circle", { cx: "12", cy: "12", r: "9" }),
  /* @__PURE__ */ jsx8("path", { d: "M9.2 9.3a2.8 2.8 0 0 1 5.5.8c0 1.9-2.7 2.5-2.7 4M12 17h.01" })
] });
var CheckIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M20 6 9 17l-5-5" }) });
var ExternalLinkIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
  /* @__PURE__ */ jsx8("path", { d: "M15 3h6v6" }),
  /* @__PURE__ */ jsx8("path", { d: "M10 14 21 3" })
] });
var StopwatchIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("circle", { cx: "12", cy: "14", r: "8" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 14v-4" }),
  /* @__PURE__ */ jsx8("path", { d: "M9 2h6" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 2v4" })
] });
var ReportIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" }),
  /* @__PURE__ */ jsx8("path", { d: "M14 3v5h5" }),
  /* @__PURE__ */ jsx8("path", { d: "M9 13h6M9 17h6" })
] });
var ReportCheckIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" }),
  /* @__PURE__ */ jsx8("path", { d: "M14 3v5h5" }),
  /* @__PURE__ */ jsx8("path", { d: "m9 15 2 2 4-4" })
] });
var SendIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M21.5 2.5 11 13" }),
  /* @__PURE__ */ jsx8("path", { d: "M21.5 2.5 15 21.5 11 13 2.5 9z" })
] });
var SearchIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("circle", { cx: "11", cy: "11", r: "7" }),
  /* @__PURE__ */ jsx8("path", { d: "m20 20-3.6-3.6" })
] });
var RefreshIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3 15" }),
  /* @__PURE__ */ jsx8("path", { d: "M3.5 12a8.5 8.5 0 0 1 14.6-5.9L21 9" }),
  /* @__PURE__ */ jsx8("path", { d: "M3 20.5V15h5.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M21 3.5V9h-5.5" })
] });
var ArrowLeftIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M19 12H5" }),
  /* @__PURE__ */ jsx8("path", { d: "m12 19-7-7 7-7" })
] });
var ArrowDownIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12 5v14" }),
  /* @__PURE__ */ jsx8("path", { d: "m19 12-7 7-7-7" })
] });
var BrainIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12 5a3 3 0 1 0-5.9.6A3 3 0 0 0 4 9.5a3 3 0 0 0 .5 5A3 3 0 0 0 7 19a3 3 0 0 0 5-1.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 5a3 3 0 1 1 5.9.6A3 3 0 0 1 20 9.5a3 3 0 0 1-.5 5A3 3 0 0 1 17 19a3 3 0 0 1-5-1.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 5v12.5" })
] });
var BrainActiveIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12 5a3 3 0 1 0-5.9.6A3 3 0 0 0 4 9.5a3 3 0 0 0 .5 5A3 3 0 0 0 7 19a3 3 0 0 0 5-1.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 5a3 3 0 1 1 5.9.6A3 3 0 0 1 20 9.5a3 3 0 0 1-.5 5A3 3 0 0 1 17 19a3 3 0 0 1-5-1.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 5v2.5M12 15v2.5" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 8.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" })
] });
var PlayIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M7 5v14l12-7z" }) });
var LayersIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "m12 3 9 5-9 5-9-5z" }),
  /* @__PURE__ */ jsx8("path", { d: "m3 12 9 5 9-5" }),
  /* @__PURE__ */ jsx8("path", { d: "m3 16 9 5 9-5" })
] });
var DocumentsIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M9 3h6l4 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }),
  /* @__PURE__ */ jsx8("path", { d: "M15 3v4h4" }),
  /* @__PURE__ */ jsx8("path", { d: "M4 8v11a2 2 0 0 0 2 2h9" })
] });
var ImageIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" }),
  /* @__PURE__ */ jsx8("circle", { cx: "9", cy: "9.5", r: "1.5" }),
  /* @__PURE__ */ jsx8("path", { d: "m21 15-5-5-9 9" })
] });
var FileIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" }),
  /* @__PURE__ */ jsx8("path", { d: "M14 3v5h5" })
] });
var VideoIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" }),
  /* @__PURE__ */ jsx8("path", { d: "M7 4v16M17 4v16" }),
  /* @__PURE__ */ jsx8("path", { d: "M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4" })
] });
var AudioIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M4 10v4M8 6v12M12 3v18M16 8v8M20 11v2" }) });
var TagIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12.6 3.6A2 2 0 0 0 11.2 3H5a2 2 0 0 0-2 2v6.2a2 2 0 0 0 .6 1.4l7.8 7.8a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8z" }),
  /* @__PURE__ */ jsx8("circle", { cx: "7.5", cy: "7.5", r: "1.5" })
] });
var UndoIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M9 14 4 9l5-5" }),
  /* @__PURE__ */ jsx8("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 0 11H11" })
] });
var StopIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8(
  "path",
  {
    d: "M8.5 7h7A1.5 1.5 0 0 1 17 8.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 15.5v-7A1.5 1.5 0 0 1 8.5 7z",
    fill: "currentColor"
  }
) });
var PaperclipIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M10 15V8a2 2 0 0 1 4 0v9a4 4 0 0 1-8 0V8a6 6 0 0 1 12 0v8" }) });
var MicIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z" }),
  /* @__PURE__ */ jsx8("path", { d: "M5 11v1a7 7 0 0 0 14 0v-1" }),
  /* @__PURE__ */ jsx8("path", { d: "M12 19v2M9 21h6" })
] });
var MoreIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsx8("svg", { ...base, className, ...props, children: /* @__PURE__ */ jsx8("path", { d: "M5 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2zM12 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2zM19 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2z" }) });
var PencilIcon = ({ className = "h-4 w-4", ...props }) => /* @__PURE__ */ jsxs2("svg", { ...base, className, ...props, children: [
  /* @__PURE__ */ jsx8("path", { d: "M5 16 16 5l3 3L8 19l-4 1z" }),
  /* @__PURE__ */ jsx8("path", { d: "m13.5 7.5 3 3" })
] });

// src/primitives/iconActions.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
var DownloadButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(DownloadIcon, {}), ...props }));
DownloadButton.displayName = "DownloadButton";
var DownloadLink = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconLink, { ref, icon: /* @__PURE__ */ jsx9(DownloadIcon, {}), download: true, ...props }));
DownloadLink.displayName = "DownloadLink";
var NewButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(PlusIcon, {}), ...props }));
NewButton.displayName = "NewButton";
var RemoveButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(XIcon, {}), tone: "danger", ...props }));
RemoveButton.displayName = "RemoveButton";
var DeleteButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(TrashIcon, {}), tone: "danger", ...props }));
DeleteButton.displayName = "DeleteButton";
var MoveUpButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(ChevronUpIcon, {}), ...props }));
MoveUpButton.displayName = "MoveUpButton";
var MoveDownButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(ChevronDownIcon, {}), ...props }));
MoveDownButton.displayName = "MoveDownButton";
var SendButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(SendIcon, {}), ...props }));
SendButton.displayName = "SendButton";
var AttachButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(PaperclipIcon, {}), ...props }));
AttachButton.displayName = "AttachButton";
var MicButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(MicIcon, {}), ...props }));
MicButton.displayName = "MicButton";
var SearchButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(SearchIcon, {}), ...props }));
SearchButton.displayName = "SearchButton";
var RefreshButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(RefreshIcon, {}), ...props }));
RefreshButton.displayName = "RefreshButton";
var PlayButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(PlayIcon, {}), ...props }));
PlayButton.displayName = "PlayButton";
var UndoButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(UndoIcon, {}), ...props }));
UndoButton.displayName = "UndoButton";
var StopButton = forwardRef6((props, ref) => /* @__PURE__ */ jsx9(IconButton, { ref, icon: /* @__PURE__ */ jsx9(StopIcon, {}), tone: "danger", ...props }));
StopButton.displayName = "StopButton";
var ScrollToBottomButton = forwardRef6(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx9(
    IconButton,
    {
      ref,
      icon: /* @__PURE__ */ jsx9(ArrowDownIcon, {}),
      variant: "secondary",
      className: cn("rounded-full bg-background shadow-sm", className),
      ...props
    }
  )
);
ScrollToBottomButton.displayName = "ScrollToBottomButton";
var DisclosureButton = forwardRef6(
  ({ expanded, controls, ...props }, ref) => /* @__PURE__ */ jsx9(
    IconButton,
    {
      ref,
      "aria-expanded": expanded,
      "aria-controls": controls,
      icon: /* @__PURE__ */ jsx9(ChevronDownIcon, { className: cn("h-4 w-4 transition-transform", expanded && "rotate-180") }),
      ...props
    }
  )
);
DisclosureButton.displayName = "DisclosureButton";

// src/primitives/CopyButton.tsx
import { forwardRef as forwardRef7, useEffect, useRef, useState } from "react";
import { jsx as jsx10, jsxs as jsxs3 } from "react/jsx-runtime";
var CopyButton = forwardRef7(
  ({
    text,
    label = "Copy",
    copiedLabel = "Copied",
    resetDelayMs = 1500,
    variant = "ghost",
    size = "sm",
    className,
    ...props
  }, ref) => {
    const [copied, setCopied] = useState(false);
    const timerRef = useRef(null);
    useEffect(
      () => () => {
        if (timerRef.current !== null) clearTimeout(timerRef.current);
      },
      []
    );
    async function copy() {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, resetDelayMs);
    }
    const currentLabel = copied ? copiedLabel : label;
    return /* @__PURE__ */ jsx10(
      Button,
      {
        ref,
        type: "button",
        variant,
        size,
        "aria-label": currentLabel,
        title: currentLabel,
        onClick: () => void copy(),
        className: cn("aspect-square px-0", className),
        ...props,
        children: copied ? /* @__PURE__ */ jsx10(CheckIcon, {}) : /* @__PURE__ */ jsx10(CopyGlyph, {})
      }
    );
  }
);
CopyButton.displayName = "CopyButton";
function CopyGlyph() {
  return /* @__PURE__ */ jsxs3(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "h-4 w-4",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsx10("rect", { x: "8", y: "8", width: "14", height: "14", rx: "2", ry: "2" }),
        /* @__PURE__ */ jsx10("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
      ]
    }
  );
}

// src/primitives/SectionHeader.tsx
import { jsx as jsx11, jsxs as jsxs4 } from "react/jsx-runtime";
var filled = (node) => node != null && node !== false && node !== "";
function SectionHeader({
  title,
  caption,
  actions,
  level = 2,
  titleId,
  className,
  ...props
}) {
  const hasText = filled(title) || filled(caption);
  if (!hasText && !filled(actions)) return null;
  const Heading = level === 3 ? "h3" : "h2";
  const hasTitle = filled(title);
  const pull = hasTitle ? level === 3 ? "-mt-1.5" : "-mt-0.5" : void 0;
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      className: cn(
        "flex flex-wrap gap-x-3 gap-y-2",
        hasTitle ? "items-start" : "items-center",
        className
      ),
      ...props,
      children: [
        hasText && /* @__PURE__ */ jsxs4("div", { className: "min-w-0 grow basis-40", children: [
          filled(title) && /* @__PURE__ */ jsx11(
            Heading,
            {
              id: titleId,
              className: level === 3 ? "text-sm font-semibold" : "text-lg font-semibold text-primary",
              children: title
            }
          ),
          filled(caption) && /* @__PURE__ */ jsx11("div", { className: cn("text-muted-foreground", level === 3 ? "text-xs" : "text-sm"), children: caption })
        ] }),
        filled(actions) && /* @__PURE__ */ jsx11("div", { className: cn("ml-auto flex shrink-0 items-center gap-1", pull), children: actions })
      ]
    }
  );
}

// src/primitives/FileList.tsx
import { Fragment, jsx as jsx12, jsxs as jsxs5 } from "react/jsx-runtime";
function mergeFiles(existing, incoming) {
  const key = (file) => `${file.webkitRelativePath || file.name}:${file.size ?? ""}`;
  const seen = new Set(existing.map(key));
  const result = [...existing];
  for (const file of incoming) {
    const k = key(file);
    if (seen.has(k)) continue;
    seen.add(k);
    result.push(file);
  }
  return result;
}
var KB = 1024;
var SIZE_UNITS = ["KB", "MB", "GB", "TB"];
function formatBytes(bytes) {
  if (bytes < KB) return `${bytes} B`;
  let value = bytes / KB;
  let unit = 0;
  while (value >= KB && unit < SIZE_UNITS.length - 1) {
    value /= KB;
    unit += 1;
  }
  let rounded = value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  if (rounded >= KB && unit < SIZE_UNITS.length - 1) {
    rounded = 1;
    unit += 1;
  }
  return `${rounded} ${SIZE_UNITS[unit]}`;
}
function FileList({ files, onRemove, onClear, labels, className }) {
  if (files.length === 0) return null;
  const filesLabel = labels?.files ?? ((n) => `${n} file${n === 1 ? "" : "s"}`);
  const clearAllLabel = labels?.clearAll ?? "Clear all";
  const removeLabel = labels?.remove ?? "Remove";
  const totalBytes = files.reduce((sum, file) => sum + (file.size ?? 0), 0);
  return /* @__PURE__ */ jsxs5("div", { className: cn("rounded-lg border border-border bg-muted/30", className), children: [
    /* @__PURE__ */ jsx12(
      SectionHeader,
      {
        className: "border-b border-border px-3 py-2",
        caption: /* @__PURE__ */ jsxs5(Fragment, { children: [
          filesLabel(files.length),
          totalBytes > 0 && /* @__PURE__ */ jsxs5(Fragment, { children: [
            " \xB7 ",
            formatBytes(totalBytes)
          ] })
        ] }),
        actions: onClear && /* @__PURE__ */ jsx12(Button, { variant: "ghost", size: "sm", onClick: onClear, children: clearAllLabel })
      }
    ),
    /* @__PURE__ */ jsx12("ul", { className: "max-h-64 divide-y divide-border overflow-y-auto", children: files.map((file, index) => /* @__PURE__ */ jsxs5(
      "li",
      {
        className: "group flex items-center gap-3 px-3 py-1.5 text-sm",
        children: [
          /* @__PURE__ */ jsx12("span", { className: "w-6 shrink-0 text-right tabular-nums text-muted-foreground", children: index + 1 }),
          /* @__PURE__ */ jsx12("span", { className: "flex-1 truncate text-foreground", title: file.name, children: file.name }),
          file.size !== void 0 && /* @__PURE__ */ jsx12("span", { className: "shrink-0 tabular-nums text-muted-foreground", children: formatBytes(file.size) }),
          onRemove && /* @__PURE__ */ jsx12(
            HoverIconAction,
            {
              icon: /* @__PURE__ */ jsx12(XIcon, {}),
              label: `${removeLabel} ${file.name}`,
              onClick: () => onRemove(index)
            }
          )
        ]
      },
      `${file.webkitRelativePath || file.name}:${file.size ?? ""}`
    )) })
  ] });
}
FileList.displayName = "FileList";

// src/primitives/Card.tsx
import { forwardRef as forwardRef8 } from "react";
import { jsx as jsx13, jsxs as jsxs6 } from "react/jsx-runtime";
var Card = forwardRef8(
  ({ className, title, caption, actions, titleId, titleLevel, interactive, children, ...props }, ref) => /* @__PURE__ */ jsxs6(
    "div",
    {
      ref,
      className: cn(
        "rounded-lg border border-border bg-muted p-4",
        interactive && "transition-colors hover:border-primary",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx13(
          SectionHeader,
          {
            className: "mb-4",
            title,
            caption,
            actions,
            level: titleLevel ?? 2,
            titleId
          }
        ),
        children
      ]
    }
  )
);
Card.displayName = "Card";

// src/primitives/Input.tsx
import { forwardRef as forwardRef9 } from "react";
import { jsx as jsx14 } from "react/jsx-runtime";
var Input = forwardRef9(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx14(
    "input",
    {
      ref,
      className: cn(
        "h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50",
        className
      ),
      ...props
    }
  )
);
Input.displayName = "Input";

// src/primitives/Select.tsx
import { forwardRef as forwardRef10 } from "react";
import { jsx as jsx15 } from "react/jsx-runtime";
var Select = forwardRef10(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx15(
    "select",
    {
      ref,
      className: cn(
        "h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50",
        className
      ),
      ...props
    }
  )
);
Select.displayName = "Select";

// src/primitives/SelectMenu.tsx
import {
  Fragment as Fragment2,
  useEffect as useEffect2,
  useId,
  useRef as useRef2,
  useState as useState2
} from "react";

// src/primitives/menuStyles.ts
var MENU_PANEL = "rounded-2xl border border-border bg-muted p-1.5 text-sm shadow-xl outline-none [&_button:not([role=menuitem])]:rounded-full";
var MENU_ROW = "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-foreground";
var MENU_ROW_ICON = "flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4";

// src/primitives/SelectMenu.tsx
import { jsx as jsx16, jsxs as jsxs7 } from "react/jsx-runtime";
var search = new Intl.Collator(void 0, { sensitivity: "base", usage: "search" });
var TYPEAHEAD_RESET_MS = 500;
function printable(e) {
  return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function SelectMenu({
  options,
  value,
  onChange,
  label,
  placeholder = "Select\u2026",
  emptyLabel,
  align = "start",
  className,
  triggerClassName,
  disabled = false,
  variant = "inline"
}) {
  const [open, setOpen] = useState2(false);
  const [activeIndex, setActiveIndex] = useState2(-1);
  const rootRef = useRef2(null);
  const triggerRef = useRef2(null);
  const listRef = useRef2(null);
  const typeahead = useRef2({
    buffer: "",
    timer: void 0
  });
  const id = useId();
  const listboxId = `${id}-listbox`;
  const isEmpty = options.length === 0;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const inert = disabled || isEmpty;
  const triggerText = isEmpty ? emptyLabel ?? placeholder : selectedIndex >= 0 ? options[selectedIndex].label : placeholder;
  const step = (from, dir) => {
    for (let i = from; i >= 0 && i < options.length; i += dir) {
      if (!options[i].disabled) return i;
    }
    return -1;
  };
  const resetTypeahead = () => {
    clearTimeout(typeahead.current.timer);
    typeahead.current.buffer = "";
    typeahead.current.timer = void 0;
  };
  const openMenu = (fallback) => {
    if (inert) return;
    resetTypeahead();
    setActiveIndex(
      selectedIndex >= 0 && !options[selectedIndex].disabled ? selectedIndex : fallback === "last" ? step(options.length - 1, -1) : step(0, 1)
    );
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
  };
  const commit = (index) => {
    const option = options[index];
    if (!option || option.disabled) return;
    close();
    onChange(option.value);
  };
  const typeAhead = (key) => {
    const state = typeahead.current;
    clearTimeout(state.timer);
    const cycling = state.buffer.length > 0 && [...state.buffer].every((c) => search.compare(c, key) === 0);
    const buffer = cycling ? state.buffer : (state.buffer + key).normalize("NFC");
    state.buffer = buffer;
    state.timer = setTimeout(() => {
      typeahead.current.buffer = "";
    }, TYPEAHEAD_RESET_MS);
    const current = open ? activeIndex : selectedIndex;
    const from = cycling || buffer.length === 1 ? current + 1 : Math.max(current, 0);
    for (let i = 0; i < options.length; i++) {
      const index = ((from + i) % options.length + options.length) % options.length;
      const option = options[index];
      if (option.disabled) continue;
      if (search.compare(option.label.normalize("NFC").slice(0, buffer.length), buffer) !== 0)
        continue;
      if (open) setActiveIndex(index);
      else commit(index);
      return;
    }
  };
  useEffect2(() => clearTimeout(typeahead.current.timer), []);
  useEffect2(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) close();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);
  useEffect2(() => {
    if (!open) return;
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView?.({ block: "nearest" });
  }, [open, activeIndex]);
  const onKeyDown = (e) => {
    if (inert) return;
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu("first");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        openMenu("last");
      } else if (printable(e)) {
        e.preventDefault();
        typeAhead(e.key);
      }
      return;
    }
    const move = (next) => {
      e.preventDefault();
      if (next !== -1) setActiveIndex(next);
    };
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        close();
        break;
      case "ArrowDown":
        move(step(activeIndex + 1, 1));
        break;
      case "ArrowUp":
        move(step(activeIndex - 1, -1));
        break;
      case "Home":
        move(step(0, 1));
        break;
      case "End":
        move(step(options.length - 1, -1));
        break;
      case "Enter":
        e.preventDefault();
        commit(activeIndex);
        break;
      case " ":
        e.preventDefault();
        if (typeahead.current.buffer) typeAhead(" ");
        else commit(activeIndex);
        break;
      case "Tab":
        close();
        break;
      default:
        if (printable(e)) {
          e.preventDefault();
          typeAhead(e.key);
        }
    }
  };
  const renderOption = (index) => {
    const option = options[index];
    return /* @__PURE__ */ jsxs7(
      "div",
      {
        id: `${id}-o${index}`,
        role: "option",
        "aria-selected": option.value === value,
        "aria-disabled": option.disabled || void 0,
        "data-active": index === activeIndex || void 0,
        title: option.label,
        onMouseDown: (e) => e.preventDefault(),
        onClick: () => commit(index),
        onMouseMove: () => {
          if (!option.disabled && index !== activeIndex) setActiveIndex(index);
        },
        className: cn(
          MENU_ROW,
          // Two marks, two meanings: the tick is the current value, the
          // tinted row is the keyboard cursor. They are usually apart.
          index === activeIndex && "bg-accent",
          option.disabled ? "cursor-default text-muted-foreground opacity-50" : "cursor-pointer"
        ),
        children: [
          /* @__PURE__ */ jsx16("span", { className: "min-w-0 flex-1 truncate", children: option.label }),
          option.value === value && /* @__PURE__ */ jsx16(CheckIcon, { className: "h-3.5 w-3.5 shrink-0 text-primary" })
        ]
      },
      option.value
    );
  };
  const segments = [];
  options.forEach((option, index) => {
    const group = option.group || null;
    const last = segments[segments.length - 1];
    if (last && last.group === group) last.indices.push(index);
    else segments.push({ group, indices: [index] });
  });
  return /* @__PURE__ */ jsxs7("div", { ref: rootRef, className: cn("relative", className), children: [
    /* @__PURE__ */ jsxs7(
      "button",
      {
        ref: triggerRef,
        type: "button",
        role: "combobox",
        "aria-label": label,
        "aria-expanded": open,
        "aria-haspopup": "listbox",
        "aria-controls": open ? listboxId : void 0,
        "aria-activedescendant": open && activeIndex >= 0 ? `${id}-o${activeIndex}` : void 0,
        "aria-disabled": isEmpty || void 0,
        disabled,
        onClick: () => {
          triggerRef.current?.focus();
          if (open) close();
          else openMenu("first");
        },
        onKeyDown,
        className: cn(
          "flex min-w-0 items-center gap-1.5 rounded-md text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          // The field variant is `Input`'s own recipe, so a picker and a text
          // box standing in the same form row are the same box.
          variant === "field" ? "h-10 w-full border border-border bg-background px-3 text-sm disabled:opacity-50" : "max-w-full bg-transparent",
          inert ? "cursor-default" : "cursor-pointer",
          selectedIndex >= 0 && !isEmpty ? "text-foreground" : "text-muted-foreground",
          triggerClassName
        ),
        children: [
          /* @__PURE__ */ jsx16("span", { className: cn("min-w-0 truncate", variant === "field" && "flex-1"), children: triggerText }),
          !isEmpty && /* @__PURE__ */ jsx16(
            ChevronDownIcon,
            {
              className: cn(
                // Inline is sized in `em`, not `h-4`: the caller owns the
                // trigger's text size — that is the entire reason this primitive
                // exists — and a fixed 16px caret reads as pinned on beside a
                // `text-2xl` title and swamps a `text-xs` one. The field variant
                // fixes the text size itself, so that argument lapses and 0.8em
                // of 14px is just a smudge in a 40px box. One chevron rotated,
                // never a pair.
                variant === "field" ? "h-4 w-4" : "h-[0.8em] w-[0.8em]",
                "shrink-0 text-muted-foreground transition-transform",
                open && "rotate-180"
              )
            }
          )
        ]
      }
    ),
    open && /* @__PURE__ */ jsx16(
      "div",
      {
        ref: listRef,
        id: listboxId,
        role: "listbox",
        "aria-label": label,
        className: cn(
          "absolute top-full z-30 mt-1 max-h-80 min-w-48 max-w-[min(32rem,90vw)] overflow-y-auto",
          // The panel `Menu` draws too; `text-sm` is restated on it and on
          // every row (menuStyles.ts says why).
          MENU_PANEL,
          // A native popup is never narrower than the control it belongs to.
          variant === "field" && "min-w-full",
          align === "end" ? "right-0" : "left-0"
        ),
        children: segments.map(
          (segment, position) => segment.group === null ? /* @__PURE__ */ jsx16(Fragment2, { children: segment.indices.map(renderOption) }, `s${position}`) : /* @__PURE__ */ jsxs7("div", { role: "group", "aria-labelledby": `${id}-h${position}`, children: [
            /* @__PURE__ */ jsx16(
              "div",
              {
                id: `${id}-h${position}`,
                role: "presentation",
                onMouseDown: (e) => e.preventDefault(),
                className: "select-none px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground",
                children: segment.group
              }
            ),
            segment.indices.map(renderOption)
          ] }, `s${position}`)
        )
      }
    )
  ] });
}
SelectMenu.displayName = "SelectMenu";

// src/primitives/Menu.tsx
import {
  createContext,
  useContext,
  useEffect as useEffect3,
  useId as useId2,
  useRef as useRef3,
  useState as useState3
} from "react";
import { Fragment as Fragment3, jsx as jsx17, jsxs as jsxs8 } from "react/jsx-runtime";
var MenuContext = createContext(null);
function itemClasses(disabled, tone, className) {
  return cn(
    MENU_ROW,
    "w-full whitespace-nowrap text-left outline-none hover:bg-accent focus:bg-accent",
    disabled ? "cursor-default text-muted-foreground opacity-50" : "cursor-pointer",
    tone === "danger" && !disabled && "text-danger",
    className
  );
}
function MenuItem({
  children,
  icon,
  disabled = false,
  tone = "default",
  hint,
  closeOnSelect = true,
  className,
  ...rest
}) {
  const menu = useContext(MenuContext);
  if (!menu) throw new Error("MenuItem must be rendered inside a Menu.");
  const { href, download, target, rel, onSelect } = rest;
  const activate = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onSelect?.();
    if (closeOnSelect) menu.close(true);
  };
  const shared = {
    role: "menuitem",
    // Roving focus: the panel moves real focus between rows, so only the panel
    // itself is ever in the tab order.
    tabIndex: -1,
    "aria-disabled": disabled || void 0,
    title: hint,
    onClick: activate,
    onMouseMove: (event) => {
      if (!disabled) event.currentTarget.focus();
    },
    className: itemClasses(disabled, tone, className)
  };
  const content = /* @__PURE__ */ jsxs8(Fragment3, { children: [
    icon && /* @__PURE__ */ jsx17("span", { "aria-hidden": "true", className: MENU_ROW_ICON, children: icon }),
    children
  ] });
  if (href !== void 0) {
    return /* @__PURE__ */ jsx17("a", { href, download, target, rel, ...shared, children: content });
  }
  return /* @__PURE__ */ jsx17("button", { type: "button", ...shared, children: content });
}
MenuItem.displayName = "MenuItem";
function Menu({
  trigger: trigger2,
  children,
  label,
  align = "start",
  className,
  panelClassName,
  onOpenChange
}) {
  const [open, setOpen] = useState3(false);
  const openRef = useRef3(false);
  const rootRef = useRef3(null);
  const triggerRef = useRef3(null);
  const panelRef = useRef3(null);
  const pendingFocus = useRef3(null);
  const id = useId2();
  const triggerId = `${id}-trigger`;
  const menuId = `${id}-menu`;
  const enabledItems = () => Array.from(
    panelRef.current?.querySelectorAll(
      '[role="menuitem"]:not([aria-disabled="true"])'
    ) ?? []
  );
  const setOpenState = (next, restoreFocus = false) => {
    if (openRef.current === next) return;
    openRef.current = next;
    setOpen(next);
    if (!next) {
      pendingFocus.current = null;
      if (restoreFocus) triggerRef.current?.focus();
    }
    onOpenChange?.(next);
  };
  const openMenu = (fallback) => {
    pendingFocus.current = fallback;
    setOpenState(true);
  };
  const close = (restoreFocus = true) => setOpenState(false, restoreFocus);
  useEffect3(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const want = pendingFocus.current;
    if (want) {
      pendingFocus.current = null;
      const rows = enabledItems();
      const target = want === "panel" ? panel : want === "last" ? rows[rows.length - 1] : rows[0];
      (target ?? panel).focus();
      return;
    }
    const active = document.activeElement;
    if (active && active.isConnected && rootRef.current?.contains(active)) return;
    const fallback = enabledItems()[0] ?? panel.querySelector('button:not([disabled]), a[href], [tabindex="0"]');
    (fallback ?? panel).focus();
  });
  useEffect3(() => {
    if (!open) return;
    const onDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) close(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);
  const onTriggerKeyDown = (event) => {
    if (openRef.current) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close(true);
      }
      return;
    }
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu("first");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu("last");
    }
  };
  const onPanelKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    const active = document.activeElement;
    const onRow = Boolean(active?.matches('[role="menuitem"]'));
    const onPanel = active !== null && active === panelRef.current;
    if (event.key === "Tab") {
      if (onRow || onPanel) close(true);
      return;
    }
    if (onPanel) {
      const rows2 = enabledItems();
      const target = event.key === "ArrowDown" || event.key === "Home" ? rows2[0] : event.key === "ArrowUp" || event.key === "End" ? rows2[rows2.length - 1] : void 0;
      if (target) {
        event.preventDefault();
        target.focus();
      }
      return;
    }
    if (!onRow) return;
    const rows = enabledItems();
    const index = rows.indexOf(active);
    const move = (next) => {
      event.preventDefault();
      rows[Math.max(0, Math.min(rows.length - 1, next))]?.focus();
    };
    switch (event.key) {
      case "ArrowDown":
        move(index + 1);
        break;
      case "ArrowUp":
        move(index - 1);
        break;
      case "Home":
        move(0);
        break;
      case "End":
        move(rows.length - 1);
        break;
    }
  };
  const onRootBlur = (event) => {
    if (!openRef.current) return;
    const next = event.relatedTarget;
    if (next && !rootRef.current?.contains(next)) close(false);
  };
  return /* @__PURE__ */ jsxs8("div", { ref: rootRef, className: cn("relative", className), onBlur: onRootBlur, children: [
    trigger2({
      ref: triggerRef,
      id: triggerId,
      "aria-haspopup": "menu",
      "aria-expanded": open,
      "aria-controls": open ? menuId : void 0,
      onClick: () => {
        triggerRef.current?.focus();
        if (openRef.current) close(true);
        else openMenu("panel");
      },
      onKeyDown: onTriggerKeyDown
    }),
    open && /* @__PURE__ */ jsx17(
      "div",
      {
        ref: panelRef,
        id: menuId,
        role: "menu",
        tabIndex: -1,
        ...label ? { "aria-label": label } : { "aria-labelledby": triggerId },
        onKeyDown: onPanelKeyDown,
        className: cn(
          "absolute top-full z-30 mt-1 min-w-44 max-w-[min(24rem,90vw)]",
          MENU_PANEL,
          align === "end" ? "right-0" : "left-0",
          panelClassName
        ),
        children: /* @__PURE__ */ jsx17(MenuContext.Provider, { value: { close }, children: typeof children === "function" ? children({ close: () => close(true) }) : children })
      }
    )
  ] });
}
Menu.displayName = "Menu";

// src/primitives/Badge.tsx
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx18 } from "react/jsx-runtime";
var badge = cva2("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", {
  variants: {
    variant: {
      neutral: "bg-muted text-muted-foreground",
      accent: "bg-primary/15 text-primary",
      danger: "bg-danger/15 text-danger"
    }
  },
  defaultVariants: { variant: "neutral" }
});
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsx18("span", { className: cn(badge({ variant }), className), ...props });
}

// src/primitives/StatusIcon.tsx
import { jsx as jsx19 } from "react/jsx-runtime";
var MARKERS = {
  idle: { Icon: StopwatchIcon, tint: "text-muted-foreground" },
  done: { Icon: CheckIcon, tint: "text-primary" },
  failed: { Icon: XIcon, tint: "text-danger" },
  cancelled: { Icon: XIcon, tint: "text-muted-foreground" }
};
function StatusIcon({ status, label, className }) {
  if (status === "running") {
    return /* @__PURE__ */ jsx19("span", { title: label, className: "inline-flex shrink-0", children: /* @__PURE__ */ jsx19(Spinner, { label, className: cn("h-4 w-4", className) }) });
  }
  const { Icon, tint } = MARKERS[status];
  return /* @__PURE__ */ jsx19(
    "span",
    {
      role: "img",
      "aria-label": label,
      title: label,
      className: "inline-flex shrink-0 items-center justify-center",
      children: /* @__PURE__ */ jsx19(Icon, { className: cn("h-4 w-4", tint, className) })
    }
  );
}

// src/primitives/Banner.tsx
import { cva as cva3 } from "class-variance-authority";
import { jsx as jsx20 } from "react/jsx-runtime";
var banner = cva3("rounded-md border px-4 py-3 text-sm", {
  variants: {
    variant: {
      info: "border-border bg-muted/40 text-foreground",
      danger: "border-danger/40 bg-danger/10 text-foreground"
    }
  },
  defaultVariants: { variant: "info" }
});
function Banner({ className, variant, ...props }) {
  const role = variant === "danger" ? "alert" : "status";
  return /* @__PURE__ */ jsx20("div", { role, className: cn(banner({ variant }), className), ...props });
}

// src/primitives/Divider.tsx
import { Children } from "react";
import { jsx as jsx21, jsxs as jsxs9 } from "react/jsx-runtime";
function Divider({ className, children, ...props }) {
  if (Children.toArray(children).length === 0) {
    return /* @__PURE__ */ jsx21(
      "div",
      {
        role: "separator",
        "aria-orientation": "horizontal",
        className: cn("h-px w-full bg-border", className),
        ...props
      }
    );
  }
  return /* @__PURE__ */ jsxs9(
    "div",
    {
      className: cn("flex w-full items-center gap-3 text-xs text-muted-foreground", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx21("span", { "aria-hidden": "true", "data-part": "rule", className: "h-px min-w-6 flex-1 bg-border" }),
        /* @__PURE__ */ jsx21("div", { className: "min-w-0 text-center", children }),
        /* @__PURE__ */ jsx21("span", { "aria-hidden": "true", "data-part": "rule", className: "h-px min-w-6 flex-1 bg-border" })
      ]
    }
  );
}

// src/primitives/ChatComposer.tsx
import { forwardRef as forwardRef11 } from "react";
import { jsx as jsx22, jsxs as jsxs10 } from "react/jsx-runtime";
var ChatComposer = forwardRef11(
  ({ start, end, boxClassName, className, rows = 1, ...props }, ref) => /* @__PURE__ */ jsxs10(
    "div",
    {
      className: cn(
        "flex items-end gap-1 rounded-3xl border border-border bg-muted px-2 py-1.5 focus-within:border-primary [&_button]:rounded-full",
        boxClassName
      ),
      children: [
        start !== void 0 && /* @__PURE__ */ jsx22("div", { className: "flex shrink-0 items-center gap-1", children: start }),
        /* @__PURE__ */ jsx22(
          "textarea",
          {
            ref,
            rows,
            className: cn(
              "block max-h-48 min-h-8 min-w-0 flex-1 resize-none self-center bg-transparent px-2 py-1.5 text-sm outline-none field-sizing-content placeholder:text-muted-foreground",
              className
            ),
            ...props
          }
        ),
        end !== void 0 && /* @__PURE__ */ jsx22("div", { className: "flex shrink-0 items-center gap-1", children: end })
      ]
    }
  )
);
ChatComposer.displayName = "ChatComposer";

// src/primitives/UserBubble.tsx
import { jsx as jsx23 } from "react/jsx-runtime";
function UserBubble({ className, ...props }) {
  return /* @__PURE__ */ jsx23(
    "div",
    {
      className: cn(
        "ml-auto w-fit max-w-[85%] space-y-2 break-words rounded-2xl rounded-br-md bg-bubble px-4 py-2 text-sm text-bubble-foreground",
        className
      ),
      ...props
    }
  );
}

// src/scroll/useStickToBottom.ts
import { useCallback, useLayoutEffect, useRef as useRef4, useState as useState4 } from "react";
var PIN_THRESHOLD_PX = 40;
function canGlide(el) {
  return typeof el.scrollTo === "function" && typeof window.matchMedia === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function useStickToBottom(dep) {
  const ref = useRef4(null);
  const pinnedRef = useRef4(true);
  const glidingRef = useRef4(false);
  const lastTopRef = useRef4(0);
  const [atBottom, setAtBottom] = useState4(true);
  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight <= PIN_THRESHOLD_PX;
    if (glidingRef.current) {
      const turnedBack = el.scrollTop < lastTopRef.current;
      lastTopRef.current = el.scrollTop;
      if (!near && !turnedBack) return;
      glidingRef.current = false;
    }
    pinnedRef.current = near;
    setAtBottom(near);
  }, []);
  const scrollToBottom = useCallback(
    (behavior = "smooth") => {
      const el = ref.current;
      if (!el) return;
      pinnedRef.current = true;
      setAtBottom(true);
      if (behavior === "instant" || !canGlide(el)) {
        glidingRef.current = false;
        el.scrollTop = el.scrollHeight;
        return;
      }
      glidingRef.current = true;
      lastTopRef.current = el.scrollTop;
      el.addEventListener(
        "scrollend",
        () => {
          glidingRef.current = false;
          onScroll();
        },
        { once: true }
      );
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    },
    [onScroll]
  );
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && pinnedRef.current) el.scrollTop = el.scrollHeight;
  }, [dep]);
  return { ref, onScroll, atBottom, scrollToBottom };
}

// src/primitives/AttachmentTile.tsx
import { useId as useId3, useState as useState5 } from "react";
import { cva as cva4 } from "class-variance-authority";
import { Fragment as Fragment4, jsx as jsx24, jsxs as jsxs11 } from "react/jsx-runtime";
var KIND_ICONS = {
  image: ImageIcon,
  document: FileIcon,
  video: VideoIcon,
  audio: AudioIcon
};
var DEFAULT_STATUS_LABELS = {
  uploading: "Uploading",
  processing: "Processing",
  failed: "Failed",
  expired: "Expired"
};
var face = cva4(
  "relative flex items-center border bg-background text-left text-sm text-foreground",
  {
    variants: {
      kind: {
        image: "justify-center overflow-hidden rounded-xl",
        other: "gap-3 rounded-xl px-2"
      },
      size: { sm: "", md: "" }
    },
    compoundVariants: [
      { kind: "image", size: "sm", class: "size-14" },
      { kind: "image", size: "md", class: "size-28" },
      { kind: "other", size: "sm", class: "h-14 w-56" },
      { kind: "other", size: "md", class: "h-16 w-64" }
    ]
  }
);
function AttachmentTile({
  name,
  kind,
  status,
  thumbnailUrl,
  detail,
  warning,
  statusLabel,
  onOpen,
  onRemove,
  removeLabel,
  size = "sm",
  className
}) {
  const id = useId3();
  const markerId = `${id}-status`;
  const detailId = `${id}-detail`;
  const warningId = `${id}-warning`;
  const [failedUrl, setFailedUrl] = useState5();
  const isImage = kind === "image";
  const picture = isImage && status !== "expired" && thumbnailUrl && failedUrl !== thumbnailUrl ? thumbnailUrl : void 0;
  const busy = status === "uploading" || status === "processing";
  const failed = status === "failed";
  const expired = status === "expired";
  const hasMarker = busy || failed || expired;
  const label = status === "ready" ? "" : statusLabel ?? DEFAULT_STATUS_LABELS[status];
  const row = !isImage || expired && size === "sm";
  const hasDetail = !isImage && Boolean(detail);
  const showWarning = Boolean(warning?.trim()) && status === "ready";
  const describedBy = [hasDetail && detailId, hasMarker && markerId, showWarning && warningId].filter(Boolean).join(" ") || void 0;
  const big = size === "md";
  const spinner = /* @__PURE__ */ jsx24(Spinner, { label, className: big ? "h-7 w-7" : "h-5 w-5" });
  const failureMark = (iconClass) => /* @__PURE__ */ jsx24("span", { role: "img", "aria-label": label, title: label, className: "inline-flex text-danger", children: /* @__PURE__ */ jsx24(WarningIcon, { className: iconClass }) });
  const badge2 = /* @__PURE__ */ jsx24(Badge, { className: "block max-w-full truncate", children: label });
  const said = onOpen ? /* @__PURE__ */ jsx24("span", { id: markerId, className: "sr-only", children: label }) : null;
  const Icon = KIND_ICONS[kind];
  let content;
  if (!row) {
    const drawing = /* @__PURE__ */ jsx24(ImageIcon, { className: "h-6 w-6 text-muted-foreground" });
    const stand = onOpen ? drawing : /* @__PURE__ */ jsx24("span", { role: "img", "aria-label": name, title: name, className: "inline-flex", children: drawing });
    content = /* @__PURE__ */ jsxs11(Fragment4, { children: [
      picture ? /* @__PURE__ */ jsx24(
        "img",
        {
          src: picture,
          alt: onOpen ? "" : name,
          title: name,
          onError: () => setFailedUrl(picture),
          className: "h-full w-full object-cover"
        }
      ) : expired ? /* @__PURE__ */ jsxs11("span", { className: "flex max-w-full min-w-0 flex-col items-center gap-1 px-1", children: [
        stand,
        /* @__PURE__ */ jsx24("span", { id: markerId, className: "flex max-w-full min-w-0", children: badge2 })
      ] }) : busy || failed ? (
        // No picture: the marker takes the drawing's place, so the two never stack.
        /* @__PURE__ */ jsxs11("span", { className: "flex items-center justify-center", title: name, children: [
          busy ? spinner : failureMark(big ? "h-7 w-7" : "h-5 w-5"),
          said,
          !onOpen && /* @__PURE__ */ jsx24("span", { className: "sr-only", children: name })
        ] })
      ) : stand,
      picture && (busy || failed) && // A picture is veiled, so the marker reads on any of them.
      /* @__PURE__ */ jsxs11("span", { className: "absolute inset-0 flex items-center justify-center bg-background/50", children: [
        busy ? spinner : failureMark(big ? "h-7 w-7" : "h-5 w-5"),
        said
      ] }),
      showWarning && // No room for a line: the drawing alone, bottom left, clear of the remove cross.
      /* @__PURE__ */ jsxs11(
        "span",
        {
          title: warning,
          className: "absolute bottom-1 left-1 inline-flex rounded-full bg-background p-0.5 text-warning",
          children: [
            /* @__PURE__ */ jsx24(WarningIcon, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsx24("span", { id: warningId, className: "sr-only", children: warning })
          ]
        }
      )
    ] });
  } else {
    content = /* @__PURE__ */ jsxs11(Fragment4, { children: [
      /* @__PURE__ */ jsx24(
        "span",
        {
          className: cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg",
            expired ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"
          ),
          children: busy ? /* @__PURE__ */ jsxs11(Fragment4, { children: [
            /* @__PURE__ */ jsx24(Spinner, { label, className: "h-5 w-5" }),
            said
          ] }) : /* @__PURE__ */ jsx24(Icon, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxs11("span", { className: "flex min-w-0 flex-1 flex-col", children: [
        /* @__PURE__ */ jsx24("span", { className: "truncate font-medium", title: name, children: name }),
        hasDetail && /* @__PURE__ */ jsx24("span", { id: detailId, className: "truncate text-xs text-muted-foreground", children: detail }),
        showWarning && /* @__PURE__ */ jsxs11("span", { title: warning, className: "flex min-w-0 items-center gap-1 text-xs text-warning", children: [
          /* @__PURE__ */ jsx24(WarningIcon, { className: "h-3 w-3 shrink-0" }),
          /* @__PURE__ */ jsx24("span", { id: warningId, className: "truncate", children: warning })
        ] })
      ] }),
      failed && /* @__PURE__ */ jsxs11("span", { className: "flex shrink-0", children: [
        failureMark("h-5 w-5"),
        said
      ] }),
      expired && /* @__PURE__ */ jsx24("span", { id: markerId, className: "flex max-w-[40%] min-w-0", children: badge2 })
    ] });
  }
  const faceClass = cn(
    face({ kind: row ? "other" : "image", size }),
    failed ? "border-danger" : "border-border",
    // The offset keeps the ring apart from the face: on `UserBubble` the accent is
    // the primary colour, and a ring in it would vanish.
    onOpen && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  );
  return /* @__PURE__ */ jsxs11(
    "div",
    {
      "data-kind": kind,
      "data-status": status,
      "data-size": size,
      className: cn("group/tile relative w-fit", className),
      children: [
        onOpen ? /* @__PURE__ */ jsx24(
          "button",
          {
            type: "button",
            "data-part": "face",
            "aria-label": name,
            "aria-describedby": describedBy,
            onClick: () => onOpen(),
            className: faceClass,
            children: content
          }
        ) : /* @__PURE__ */ jsx24("div", { "data-part": "face", className: faceClass, children: content }),
        onRemove && /* @__PURE__ */ jsx24(
          RemoveButton,
          {
            label: removeLabel ?? `Remove ${name}`,
            onClick: () => onRemove(),
            className: cn(
              "absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full border border-border bg-background shadow-sm [&_svg]:h-3 [&_svg]:w-3",
              // Drawn at 20px, a target of 24px (WCAG 2.2, 2.5.8).
              "after:absolute after:-inset-0.5 after:content-['']",
              // Shown on hover or keyboard focus where a pointer can hover; always on a touch screen. The hover and focus
              // classes outrank the hiding one by specificity, not by order.
              "transition-opacity [@media(hover:hover)]:opacity-0 group-hover/tile:opacity-100 group-has-[:focus-visible]/tile:opacity-100"
            )
          }
        )
      ]
    }
  );
}
AttachmentTile.displayName = "AttachmentTile";

// src/primitives/ImageLightbox.tsx
import {
  useLayoutEffect as useLayoutEffect2,
  useRef as useRef5
} from "react";
import { createPortal } from "react-dom";
import { jsx as jsx25, jsxs as jsxs12 } from "react/jsx-runtime";
function OpenImageLightbox({
  src,
  alt,
  onClose,
  closeLabel,
  downloadHref,
  downloadName,
  downloadLabel = "Download",
  onDownload
}) {
  const dialogRef = useRef5(null);
  const stageRef = useRef5(null);
  const closeRef = useRef5(null);
  useLayoutEffect2(() => {
    const active = document.activeElement;
    const returnFocus = active instanceof HTMLElement && active !== document.body ? active : null;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    closeRef.current?.focus();
    return () => {
      if (dialog?.open) dialog.close();
      if (returnFocus?.isConnected) returnFocus.focus();
    };
  }, []);
  const onKeyDown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      if (event.nativeEvent.isComposing) return;
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll(
      "a[href], button:not([disabled])"
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    const [from, to] = event.shiftKey ? [first, last] : [last, first];
    if (!from || document.activeElement !== from) return;
    event.preventDefault();
    to.focus();
  };
  const onClick = (event) => {
    event.stopPropagation();
    if (event.target === event.currentTarget || event.target === stageRef.current) onClose();
  };
  const onCancel = (event) => {
    event.stopPropagation();
    event.preventDefault();
    onClose();
  };
  const buttonClass = "rounded-full bg-muted/80";
  return createPortal(
    /* @__PURE__ */ jsxs12(
      "dialog",
      {
        ref: dialogRef,
        "aria-modal": "true",
        "aria-label": alt,
        onKeyDown,
        onClick,
        onCancel,
        className: "fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background/95 p-0 text-foreground",
        children: [
          /* @__PURE__ */ jsx25(
            "div",
            {
              ref: stageRef,
              "data-part": "stage",
              className: "flex h-full w-full items-center justify-center p-4 pt-14",
              children: /* @__PURE__ */ jsx25(
                "img",
                {
                  src,
                  alt,
                  className: "max-h-full max-w-full rounded-lg object-contain shadow-lg"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxs12("div", { className: "absolute right-3 top-3 flex gap-1", children: [
            downloadHref ? (
              // `download={undefined}` would cancel the attribute the link sets itself.
              /* @__PURE__ */ jsx25(
                DownloadLink,
                {
                  label: downloadLabel,
                  href: downloadHref,
                  ...downloadName ? { download: downloadName } : {},
                  className: buttonClass
                }
              )
            ) : onDownload ? /* @__PURE__ */ jsx25(
              DownloadButton,
              {
                label: downloadLabel,
                onClick: () => onDownload(),
                className: buttonClass
              }
            ) : null,
            /* @__PURE__ */ jsx25(
              IconButton,
              {
                ref: closeRef,
                icon: /* @__PURE__ */ jsx25(XIcon, {}),
                label: closeLabel,
                onClick: () => onClose(),
                className: buttonClass
              }
            )
          ] })
        ]
      }
    ),
    document.body
  );
}
function ImageLightbox({ open, ...props }) {
  return open ? /* @__PURE__ */ jsx25(OpenImageLightbox, { ...props }) : null;
}
ImageLightbox.displayName = "ImageLightbox";

// src/primitives/HelpDialog.tsx
import {
  useEffect as useEffect4,
  useLayoutEffect as useLayoutEffect3,
  useRef as useRef6,
  useState as useState6
} from "react";
import { createPortal as createPortal2 } from "react-dom";
import { Fragment as Fragment5, jsx as jsx26, jsxs as jsxs13 } from "react/jsx-runtime";
var PROSE = cn(
  "text-sm leading-relaxed [overflow-wrap:anywhere]",
  "[&>:first-child]:mt-0 [&>:last-child]:mb-0",
  "[&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold",
  "[&_h3]:mb-1 [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-semibold",
  "[&_p]:my-3",
  "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:my-1 [&_li>p]:my-1 [&_li>ol]:my-1 [&_li>ul]:my-1",
  "[&_strong]:font-semibold",
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2",
  "[&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs",
  "[&_table]:my-4 [&_table]:block [&_table]:overflow-x-auto [&_table]:[overflow-wrap:normal]",
  "[&_th]:border [&_th]:border-border [&_th]:bg-muted [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-semibold",
  "[&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-1.5 [&_td]:align-top",
  "[&_hr]:my-6 [&_hr]:border-border"
);
function replaceHash(hash) {
  const { pathname, search: search2 } = window.location;
  window.history.replaceState(window.history.state, "", `${pathname}${search2}${hash}`);
}
function OpenHelpDialog({ title, closeLabel, onClose, triggerRef, children }) {
  const dialogRef = useRef6(null);
  const closeRef = useRef6(null);
  const pressedOutside = useRef6(false);
  const unmounting = useRef6(false);
  useLayoutEffect3(() => {
    unmounting.current = false;
    const active = document.activeElement;
    const held = active instanceof HTMLElement && active !== document.body ? active : null;
    const trigger2 = triggerRef.current;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    closeRef.current?.focus();
    return () => {
      unmounting.current = true;
      if (dialog?.open) dialog.close();
      const target = held?.isConnected ? held : trigger2;
      target?.focus();
    };
  }, [triggerRef]);
  const isOutside = (event) => {
    if (event.target !== event.currentTarget) return false;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    return x < left || x > right || y < top || y > bottom;
  };
  const onMouseDown = (event) => {
    event.stopPropagation();
    pressedOutside.current = isOutside(event);
  };
  const onClick = (event) => {
    event.stopPropagation();
    if (pressedOutside.current && isOutside(event)) onClose();
  };
  const onKeyDown = (event) => {
    event.stopPropagation();
    if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
    event.preventDefault();
    onClose();
  };
  const onCancel = (event) => {
    event.stopPropagation();
    event.preventDefault();
    onClose();
  };
  return createPortal2(
    /* @__PURE__ */ jsxs13(
      "dialog",
      {
        ref: dialogRef,
        "aria-label": title,
        onMouseDown,
        onClick,
        onKeyDown,
        onCancel,
        onClose: () => {
          if (!unmounting.current && !dialogRef.current?.open) onClose();
        },
        className: "m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-lg border border-border bg-background p-0 text-foreground shadow-lg backdrop:bg-background/80",
        children: [
          /* @__PURE__ */ jsxs13("div", { className: "sticky top-0 flex items-center justify-between gap-3 border-b border-border bg-background py-2 pl-6 pr-3", children: [
            /* @__PURE__ */ jsx26("h1", { className: "text-lg font-semibold", children: title }),
            /* @__PURE__ */ jsx26(IconButton, { ref: closeRef, icon: /* @__PURE__ */ jsx26(XIcon, {}), label: closeLabel, onClick: onClose })
          ] }),
          /* @__PURE__ */ jsx26("div", { className: cn("px-6 py-5", PROSE), children })
        ]
      }
    ),
    document.body
  );
}
function HelpDialog({
  title = "User guide",
  closeLabel = "Close",
  hash = "#help",
  children
}) {
  const triggerRef = useRef6(null);
  const [open, setOpen] = useState6(() => window.location.hash === hash);
  useEffect4(() => {
    const follow = () => setOpen(window.location.hash === hash);
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [hash]);
  const show = () => {
    replaceHash(hash);
    setOpen(true);
  };
  const close = () => {
    if (window.location.hash === hash) replaceHash("");
    setOpen(false);
  };
  return /* @__PURE__ */ jsxs13(Fragment5, { children: [
    /* @__PURE__ */ jsx26(
      "button",
      {
        ref: triggerRef,
        type: "button",
        "aria-haspopup": "dialog",
        "aria-label": title,
        title,
        onClick: show,
        className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground",
        children: /* @__PURE__ */ jsx26(HelpIcon, {})
      }
    ),
    open && /* @__PURE__ */ jsx26(
      OpenHelpDialog,
      {
        title,
        closeLabel,
        onClose: close,
        triggerRef,
        children
      }
    )
  ] });
}
HelpDialog.displayName = "HelpDialog";

// src/primitives/ContextMeter.tsx
import { jsx as jsx27, jsxs as jsxs14 } from "react/jsx-runtime";
function ContextMeter({
  value,
  label,
  warnAt = 0.8,
  className
}) {
  const fraction = Number.isNaN(value) ? 0 : Math.min(1, Math.max(0, value));
  const percent = Math.round(fraction * 100);
  const level = fraction >= warnAt ? "warn" : "normal";
  return /* @__PURE__ */ jsx27(
    "span",
    {
      role: "meter",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": percent,
      "aria-label": label,
      title: label,
      "data-level": level,
      className: cn("inline-flex size-4.5 shrink-0", className),
      children: /* @__PURE__ */ jsxs14("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", className: "h-full w-full -rotate-90", children: [
        /* @__PURE__ */ jsx27(
          "circle",
          {
            "data-part": "track",
            cx: 12,
            cy: 12,
            r: 9,
            stroke: "currentColor",
            strokeWidth: 3,
            className: "text-border"
          }
        ),
        percent > 0 && /* @__PURE__ */ jsx27(
          "circle",
          {
            "data-part": "arc",
            cx: 12,
            cy: 12,
            r: 9,
            stroke: "currentColor",
            strokeWidth: 3,
            strokeLinecap: "round",
            pathLength: 100,
            strokeDasharray: `${percent} 100`,
            className: level === "warn" ? "text-warning" : "text-muted-foreground"
          }
        )
      ] })
    }
  );
}
ContextMeter.displayName = "ContextMeter";

// src/primitives/PageHeader.tsx
import { jsx as jsx28, jsxs as jsxs15 } from "react/jsx-runtime";
function PageHeader({ title, caption, actions, className, ...props }) {
  return /* @__PURE__ */ jsxs15("div", { className: cn("mb-6", className), ...props, children: [
    /* @__PURE__ */ jsxs15("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
      /* @__PURE__ */ jsx28("h1", { className: "text-2xl font-semibold", children: title }),
      actions && /* @__PURE__ */ jsx28("div", { className: "ml-auto flex items-center gap-2", children: actions })
    ] }),
    caption && /* @__PURE__ */ jsx28("p", { "data-testid": "pageheader-caption", className: "mt-1 text-sm text-muted-foreground", children: caption })
  ] });
}

// src/primitives/ActionBar.tsx
import { forwardRef as forwardRef12 } from "react";
import { jsx as jsx29 } from "react/jsx-runtime";
var ActionBar = forwardRef12(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx29(
    "div",
    {
      ref,
      className: cn("flex flex-wrap gap-2 *:flex-[1_1_8rem] *:whitespace-nowrap", className),
      ...props
    }
  )
);
ActionBar.displayName = "ActionBar";

// src/primitives/EmptyState.tsx
import { jsx as jsx30, jsxs as jsxs16 } from "react/jsx-runtime";
function EmptyState({ action, className, children, ...props }) {
  return /* @__PURE__ */ jsxs16(
    "div",
    {
      className: cn(
        "flex flex-col items-center gap-3 rounded-lg border border-dashed border-border p-8 text-center",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx30("div", { className: "text-sm text-muted-foreground", children }),
        action
      ]
    }
  );
}

// src/theme/useTheme.ts
import { useSyncExternalStore, useCallback as useCallback2 } from "react";
var THEME_STORAGE_KEY = "infra-ui-theme";
function readMode() {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}
function systemPrefersDark() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function apply(mode2) {
  const root = document.documentElement;
  if (mode2 === "system") delete root.dataset.theme;
  else root.dataset.theme = mode2;
}
var mode = readMode();
var osDark = systemPrefersDark();
var cachedSnapshot = { mode, osDark };
var listeners = /* @__PURE__ */ new Set();
var mql = null;
function updateSnapshot() {
  cachedSnapshot = { mode, osDark };
}
function notifyListeners() {
  updateSnapshot();
  listeners.forEach((listener) => listener());
}
function initializeListeners() {
  if (mql !== null) return;
  mode = readMode();
  mql = matchMedia("(prefers-color-scheme: dark)");
  osDark = mql.matches;
  updateSnapshot();
  apply(mode);
  const onMedia = (e) => {
    osDark = e.matches;
    notifyListeners();
  };
  const onStorage = (e) => {
    if (e.key === THEME_STORAGE_KEY) {
      mode = readMode();
      apply(mode);
      notifyListeners();
    }
  };
  mql.addEventListener("change", onMedia);
  window.addEventListener("storage", onStorage);
}
function subscribe(listener) {
  initializeListeners();
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function getSnapshot() {
  return cachedSnapshot;
}
function getServerSnapshot() {
  return { mode: "system", osDark: false };
}
function useTheme() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const cycle = useCallback2(() => {
    const next = mode === "system" ? "light" : mode === "light" ? "dark" : "system";
    mode = next;
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
    }
    apply(next);
    notifyListeners();
  }, []);
  const resolved = snapshot.mode === "system" ? snapshot.osDark ? "dark" : "light" : snapshot.mode;
  return { mode: snapshot.mode, resolved, cycle };
}

// src/primitives/ThemeToggle.tsx
import { jsx as jsx31, jsxs as jsxs17 } from "react/jsx-runtime";
var ICON_PROPS = {
  viewBox: "0 0 16 16",
  className: "h-4 w-4",
  "aria-hidden": true
};
var MODE_ICON = {
  system: /* @__PURE__ */ jsxs17("svg", { ...ICON_PROPS, children: [
    /* @__PURE__ */ jsx31("circle", { cx: "8", cy: "8", r: "6.25", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ jsx31("path", { d: "M8 1.75a6.25 6.25 0 0 0 0 12.5Z", fill: "currentColor" })
  ] }),
  light: /* @__PURE__ */ jsxs17("svg", { ...ICON_PROPS, children: [
    /* @__PURE__ */ jsx31("circle", { cx: "8", cy: "8", r: "3.25", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ jsx31(
      "path",
      {
        d: "M8 .75v2.5M8 12.75v2.5M.75 8h2.5M12.75 8h2.5M2.87 2.87l1.77 1.77M11.36 11.36l1.77 1.77M13.13 2.87l-1.77 1.77M4.64 11.36l-1.77 1.77",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      }
    )
  ] }),
  dark: /* @__PURE__ */ jsx31("svg", { ...ICON_PROPS, children: /* @__PURE__ */ jsx31(
    "path",
    {
      d: "M13.54 9.83A6.25 6.25 0 1 1 6.17 2.46a5 5 0 0 0 7.37 7.37Z",
      fill: "currentColor"
    }
  ) })
};
function ThemeToggle({
  labels = { system: "system", light: "light", dark: "dark" }
}) {
  const { mode: mode2, cycle } = useTheme();
  return /* @__PURE__ */ jsx31(
    "button",
    {
      type: "button",
      onClick: cycle,
      "aria-label": `Theme: ${labels[mode2]}`,
      title: `Theme: ${labels[mode2]}`,
      className: "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground",
      children: MODE_ICON[mode2]
    }
  );
}

// src/primitives/AppHeader.tsx
import { jsx as jsx32, jsxs as jsxs18 } from "react/jsx-runtime";
function AppHeader({
  title,
  user,
  version,
  homeHref = "/",
  homeLabel = "Apps",
  themeLabels = { system: "system", light: "light", dark: "dark" },
  actions,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs18(
    "header",
    {
      className: cn(
        "flex h-12 items-center gap-3 border-b border-border bg-background px-4 text-foreground",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxs18("div", { className: "flex items-baseline gap-3", children: [
          /* @__PURE__ */ jsxs18(
            "a",
            {
              href: homeHref,
              className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
              children: [
                /* @__PURE__ */ jsx32(ArrowLeftIcon, { className: "h-3.5 w-3.5" }),
                homeLabel
              ]
            }
          ),
          /* @__PURE__ */ jsx32("span", { className: "text-sm font-semibold", children: title }),
          version && /* @__PURE__ */ jsx32("span", { "data-testid": "appheader-version", className: "text-xs text-muted-foreground", children: version })
        ] }),
        actions ? (
          // In the spacer's place, as in AppShell: leftover room only.
          /* @__PURE__ */ jsx32("div", { className: "flex min-w-8 flex-1 items-center justify-end gap-2 sm:min-w-0", children: actions })
        ) : /* @__PURE__ */ jsx32("span", { className: "flex-1" }),
        user && /* @__PURE__ */ jsx32("span", { "data-testid": "appheader-user", className: "text-sm text-muted-foreground", children: user }),
        /* @__PURE__ */ jsx32(ThemeToggle, { labels: themeLabels })
      ]
    }
  );
}

// src/purpose/purpose.ts
var PURPOSE_HEADER = "X-Audit-Purpose";
var PURPOSE_REQUIRED_STATUS = 428;
var MAX_PURPOSE_FIELD = 256;
var MAX_PURPOSE_HEADER = 4096;
var PurposeError = class extends Error {
  /** The problems {@link validatePurpose} found. */
  errors;
  constructor(errors) {
    super(`invalid purpose: ${JSON.stringify(errors)}`);
    this.name = "PurposeError";
    this.errors = errors;
  }
};
var EDGE_CHAR = /[\s\x1c-\x1f\x85]/;
var CONTROL = /[\x00-\x1f\x7f-\x9f\u2028\u2029]/;
function trimField(value) {
  if (typeof value !== "string") return "";
  let start = 0;
  let end = value.length;
  while (start < end && EDGE_CHAR.test(value[start] ?? "")) start++;
  while (end > start && EDGE_CHAR.test(value[end - 1] ?? "")) end--;
  return value.slice(start, end);
}
function normalize(input) {
  return { caseRef: trimField(input?.caseRef), reason: trimField(input?.reason) };
}
function isPurposeStated(input) {
  const { caseRef, reason } = normalize(input);
  return caseRef !== "" || reason !== "";
}
function encodePurpose(input) {
  const { caseRef, reason } = normalize(input);
  const pairs = [];
  if (caseRef) pairs.push(["case_ref", caseRef]);
  if (reason) pairs.push(["reason", reason]);
  return new URLSearchParams(pairs).toString();
}
function fieldError(text) {
  if (CONTROL.test(text)) return "control";
  if ([...text].length > MAX_PURPOSE_FIELD) return "length";
  return void 0;
}
function validatePurpose(input) {
  const purpose = normalize(input);
  const caseRef = fieldError(purpose.caseRef);
  const reason = fieldError(purpose.reason);
  if (caseRef || reason) {
    const errors = {};
    if (caseRef) errors.caseRef = caseRef;
    if (reason) errors.reason = reason;
    return errors;
  }
  return encodePurpose(purpose).length > MAX_PURPOSE_HEADER ? { header: "length" } : null;
}
var PURPOSE_STORAGE_PREFIX = "infra-ui-purpose:";
var scopes = /* @__PURE__ */ new Map();
function sessionStore() {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
}
function freeze(input) {
  return Object.freeze(normalize(input));
}
function load(scope) {
  try {
    const raw = sessionStore()?.getItem(PURPOSE_STORAGE_PREFIX + scope);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return null;
    const { caseRef, reason } = data;
    const input = {
      caseRef: typeof caseRef === "string" ? caseRef : null,
      reason: typeof reason === "string" ? reason : null
    };
    return isPurposeStated(input) && !validatePurpose(input) ? freeze(input) : null;
  } catch {
    return null;
  }
}
function persist(scope, purpose) {
  const store = sessionStore();
  if (!store) return;
  const key = PURPOSE_STORAGE_PREFIX + scope;
  try {
    if (purpose) store.setItem(key, JSON.stringify(purpose));
    else store.removeItem(key);
  } catch {
    try {
      store.removeItem(key);
    } catch {
    }
  }
}
function scopeState(scope) {
  let state = scopes.get(scope);
  if (!state) {
    state = {
      purpose: load(scope),
      listeners: /* @__PURE__ */ new Set(),
      watchers: /* @__PURE__ */ new Set(),
      request: null,
      editors: []
    };
    scopes.set(scope, state);
  }
  return state;
}
function samePurpose(a, b) {
  return a === b || !!a && !!b && a.caseRef === b.caseRef && a.reason === b.reason;
}
function settle(state, purpose) {
  const request = state.request;
  if (!request) return;
  state.request = null;
  request.resolve(purpose);
  for (const watcher of [...state.watchers]) watcher();
}
function getPurpose(scope) {
  return scopeState(scope).purpose;
}
function setPurpose(scope, input) {
  const errors = input ? validatePurpose(input) : null;
  if (errors) throw new PurposeError(errors);
  const state = scopeState(scope);
  const next = input && isPurposeStated(input) ? freeze(input) : null;
  if (!samePurpose(state.purpose, next)) {
    state.purpose = next;
    persist(scope, next);
    for (const listener of [...state.listeners]) listener(next);
  }
  settle(state, state.purpose);
  return state.purpose;
}
function clearPurpose(scope) {
  setPurpose(scope, null);
}
function clearAllPurposes() {
  const store = sessionStore();
  try {
    const keys = [];
    for (let i = 0; store && i < store.length; i++) {
      const key = store.key(i);
      if (key?.startsWith(PURPOSE_STORAGE_PREFIX)) keys.push(key);
    }
    for (const key of keys) store?.removeItem(key);
  } catch {
  }
  for (const scope of [...scopes.keys()]) setPurpose(scope, null);
}
function subscribePurpose(scope, listener) {
  const state = scopeState(scope);
  state.listeners.add(listener);
  return () => {
    state.listeners.delete(listener);
  };
}
function purposeHeaders(scope) {
  const purpose = getPurpose(scope);
  return purpose ? { [PURPOSE_HEADER]: encodePurpose(purpose) } : {};
}
function requestPurpose(scope) {
  const state = scopeState(scope);
  if (state.request) return state.request.promise;
  const editor = state.editors.find((e) => e.isOpen()) ?? state.editors[state.editors.length - 1];
  if (!editor) return Promise.resolve(null);
  let resolve;
  const promise = new Promise((done) => {
    resolve = done;
  });
  state.request = { promise, resolve };
  for (const watcher of [...state.watchers]) watcher();
  editor.open();
  return promise;
}
async function withPurpose(scope, send) {
  const sent = purposeHeaders(scope)[PURPOSE_HEADER];
  const response = await send(sent ? { [PURPOSE_HEADER]: sent } : {});
  if (response.status !== PURPOSE_REQUIRED_STATUS) return response;
  const now = purposeHeaders(scope)[PURPOSE_HEADER];
  if (now && now !== sent) return send(purposeHeaders(scope));
  const purpose = await requestPurpose(scope);
  return purpose ? send(purposeHeaders(scope)) : response;
}
function registerPurposeEditor(scope, editor) {
  const state = scopeState(scope);
  state.editors.push(editor);
  return () => {
    const wasOpen = editor.isOpen();
    state.editors = state.editors.filter((e) => e !== editor);
    if (wasOpen || state.editors.length === 0) settle(state, null);
  };
}
function dismissPurposeRequest(scope) {
  settle(scopeState(scope), null);
}
function isPurposeRequested(scope) {
  return scopeState(scope).request !== null;
}
function subscribePurposeRequest(scope, watcher) {
  const state = scopeState(scope);
  state.watchers.add(watcher);
  return () => {
    state.watchers.delete(watcher);
  };
}

// src/primitives/UserMenu.tsx
import { jsx as jsx33, jsxs as jsxs19 } from "react/jsx-runtime";
function UserMenu({
  user,
  signOutHref = "/auth/logout",
  signOutLabel = "Sign out",
  menuLabel = "Account"
}) {
  return /* @__PURE__ */ jsx33(
    Menu,
    {
      align: "end",
      trigger: (props) => /* @__PURE__ */ jsxs19(
        "button",
        {
          type: "button",
          ...props,
          "aria-label": `${menuLabel}: ${user}`,
          className: cn(
            "inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-sm",
            "hover:border-primary hover:text-foreground",
            props["aria-expanded"] ? "text-foreground" : "text-muted-foreground"
          ),
          children: [
            user,
            /* @__PURE__ */ jsx33(ChevronDownIcon, { className: "h-3.5 w-3.5" })
          ]
        }
      ),
      children: /* @__PURE__ */ jsx33(MenuItem, { href: signOutHref, onSelect: clearAllPurposes, children: signOutLabel })
    }
  );
}

// src/layout/AppShell.tsx
import { useState as useState7 } from "react";
import { jsx as jsx34, jsxs as jsxs20 } from "react/jsx-runtime";
var SIDEBAR_STORAGE_KEY = "infra-ui-sidebar";
function readCollapsed() {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
function AppShell({
  title,
  version,
  user,
  homeHref = "/",
  homeLabel = "Apps",
  themeLabels,
  signOutHref,
  signOutLabel,
  sidebar,
  headerActions,
  help,
  sidebarToggleLabel = "Toggle sidebar",
  children
}) {
  const [collapsed, setCollapsed] = useState7(readCollapsed);
  const toggleSidebar = () => {
    setCollapsed((v) => {
      const next = !v;
      try {
        if (next) localStorage.setItem(SIDEBAR_STORAGE_KEY, "1");
        else localStorage.removeItem(SIDEBAR_STORAGE_KEY);
      } catch {
      }
      return next;
    });
  };
  return /* @__PURE__ */ jsxs20("div", { className: "relative flex h-screen flex-col overflow-clip bg-chrome text-foreground", children: [
    /* @__PURE__ */ jsxs20("header", { className: "flex h-12 items-center gap-3 px-4", children: [
      sidebar && /* @__PURE__ */ jsx34(
        "button",
        {
          type: "button",
          "aria-label": sidebarToggleLabel,
          "aria-expanded": !collapsed,
          onClick: toggleSidebar,
          className: "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground",
          children: /* @__PURE__ */ jsx34("span", { "aria-hidden": true, children: "\u2630" })
        }
      ),
      /* @__PURE__ */ jsxs20(
        "a",
        {
          href: homeHref,
          className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
          children: [
            /* @__PURE__ */ jsx34(ArrowLeftIcon, { className: "h-3.5 w-3.5" }),
            homeLabel
          ]
        }
      ),
      /* @__PURE__ */ jsx34("span", { className: "text-sm font-semibold", children: title }),
      version && /* @__PURE__ */ jsx34("span", { className: "text-xs text-muted-foreground", children: version }),
      headerActions ? (
        // In the spacer's place, with no width of its own: the actions get
        // only the room left over, and truncate into it rather than squeeze
        // the chrome beside them.
        /* @__PURE__ */ jsx34("div", { className: "flex min-w-8 flex-1 items-center justify-end gap-2 sm:min-w-0", children: headerActions })
      ) : /* @__PURE__ */ jsx34("span", { className: "flex-1" }),
      help,
      /* @__PURE__ */ jsx34(ThemeToggle, { labels: themeLabels }),
      user && /* @__PURE__ */ jsx34(UserMenu, { user, signOutHref, signOutLabel })
    ] }),
    /* @__PURE__ */ jsxs20("div", { className: "flex min-h-0 flex-1", children: [
      sidebar && !collapsed && /* @__PURE__ */ jsx34("aside", { className: "flex w-72 shrink-0 flex-col gap-4 overflow-y-auto p-4", children: sidebar }),
      /* @__PURE__ */ jsx34(
        "main",
        {
          className: cn(
            "min-w-0 flex-1 overflow-auto border-t border-border bg-background",
            sidebar && "rounded-tl-lg border-l"
          ),
          children
        }
      )
    ] })
  ] });
}
function SidebarGroup({ label, children }) {
  return /* @__PURE__ */ jsxs20("div", { className: "flex flex-col gap-1", children: [
    label && /* @__PURE__ */ jsx34("div", { className: "px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground", children: label }),
    children
  ] });
}

// src/graph/ForceGraph.tsx
import { useCallback as useCallback3, useEffect as useEffect5, useImperativeHandle, useMemo, useRef as useRef7, useState as useState8 } from "react";

// src/graph/forceSimulation.ts
var DEFAULTS = {
  centerX: 0,
  centerY: 0,
  linkDistance: 70,
  repulsion: 320,
  linkStrength: 0.08,
  centerStrength: 0.04,
  velocityDecay: 0.6,
  collidePadding: 6
};
var ALPHA_DECAY = 0.0228;
var ALPHA_MIN = 1e-3;
var EPS = 1e-6;
function createForceSimulation(nodes, links, options = {}) {
  const opts = { ...DEFAULTS, ...options };
  const byId = /* @__PURE__ */ new Map();
  for (const n of nodes) byId.set(n.id, n);
  const edges = links.map((l) => ({ s: byId.get(l.source), t: byId.get(l.target), weight: l.weight })).filter((e) => !!e.s && !!e.t && e.s !== e.t);
  let alpha = 1;
  function applyFixed(n) {
    if (n.fx != null) {
      n.x = n.fx;
      n.vx = 0;
    }
    if (n.fy != null) {
      n.y = n.fy;
      n.vy = 0;
    }
  }
  function tick() {
    alpha += (0 - alpha) * ALPHA_DECAY;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < EPS) {
          dx = (i - j) % 7 + 0.5;
          dy = (i + j) % 5 - 2;
          d2 = dx * dx + dy * dy;
        }
        const force = opts.repulsion * alpha / d2;
        const dist = Math.sqrt(d2);
        const fx = dx / dist * force;
        const fy = dy / dist * force;
        a.vx -= fx;
        a.vy -= fy;
        b.vx += fx;
        b.vy += fy;
      }
    }
    for (const e of edges) {
      let dx = e.t.x - e.s.x;
      let dy = e.t.y - e.s.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < EPS) {
        dx = 1;
        dy = 0;
        dist = 1;
      }
      const desired = opts.linkDistance;
      const k = (dist - desired) / dist * alpha * opts.linkStrength;
      const sx = dx * k;
      const sy = dy * k;
      e.s.vx += sx;
      e.s.vy += sy;
      e.t.vx -= sx;
      e.t.vy -= sy;
    }
    for (const n of nodes) {
      n.vx += (opts.centerX - n.x) * opts.centerStrength * alpha;
      n.vy += (opts.centerY - n.y) * opts.centerStrength * alpha;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const minDist = a.r + b.r + opts.collidePadding;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 >= minDist * minDist) continue;
        if (d2 < EPS) {
          dx = (i - j) % 3 + 0.5;
          dy = (i + j) % 3 - 1;
          d2 = dx * dx + dy * dy;
        }
        const dist = Math.sqrt(d2);
        const overlap = (minDist - dist) / dist;
        const sx = dx * overlap * 0.5;
        const sy = dy * overlap * 0.5;
        a.vx -= sx;
        a.vy -= sy;
        b.vx += sx;
        b.vy += sy;
      }
    }
    for (const n of nodes) {
      if (n.fx != null || n.fy != null) {
        applyFixed(n);
        continue;
      }
      n.vx *= opts.velocityDecay;
      n.vy *= opts.velocityDecay;
      n.x += n.vx;
      n.y += n.vy;
    }
    return alpha;
  }
  return {
    nodes,
    get alpha() {
      return alpha;
    },
    set alpha(v) {
      alpha = v;
    },
    tick,
    isSettled: () => alpha < ALPHA_MIN,
    reheat: (value = 0.6) => {
      alpha = Math.max(alpha, value);
    },
    setOptions: (partial) => {
      Object.assign(opts, partial);
    },
    fixNode: (id, x, y) => {
      const n = byId.get(id);
      if (!n) return;
      n.fx = x;
      n.fy = y;
      n.x = x;
      n.y = y;
    },
    releaseNode: (id) => {
      const n = byId.get(id);
      if (!n) return;
      n.fx = null;
      n.fy = null;
    },
    nodeById: (id) => byId.get(id)
  };
}
function phyllotaxisSeed(count, centerX, centerY, spacing = 24) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const out = [];
  for (let i = 0; i < count; i++) {
    const radius = spacing * Math.sqrt(i + 0.5);
    const theta = i * golden;
    out.push({ x: centerX + radius * Math.cos(theta), y: centerY + radius * Math.sin(theta) });
  }
  return out;
}

// src/graph/mergePositions.ts
var BLOOM_RADIUS = 30;
var GOLDEN = Math.PI * (3 - Math.sqrt(5));
function seedPositions(nodes, edges, previous, centerX, centerY) {
  const out = /* @__PURE__ */ new Map();
  const neighborOf = /* @__PURE__ */ new Map();
  for (const e of edges) {
    if (previous.has(e.source) && !previous.has(e.target) && !neighborOf.has(e.target))
      neighborOf.set(e.target, e.source);
    if (previous.has(e.target) && !previous.has(e.source) && !neighborOf.has(e.source))
      neighborOf.set(e.source, e.target);
  }
  const orphans = [];
  let bloomIndex = 0;
  for (const n of nodes) {
    const prev = previous.get(n.id);
    if (prev) {
      out.set(n.id, { x: prev.x, y: prev.y });
      continue;
    }
    const anchorId = neighborOf.get(n.id);
    const anchor = anchorId ? previous.get(anchorId) : void 0;
    if (anchor) {
      const theta = bloomIndex * GOLDEN;
      bloomIndex += 1;
      out.set(n.id, {
        x: anchor.x + BLOOM_RADIUS * Math.cos(theta),
        y: anchor.y + BLOOM_RADIUS * Math.sin(theta)
      });
      continue;
    }
    orphans.push(n.id);
  }
  const base2 = out.size;
  const spiral = phyllotaxisSeed(base2 + orphans.length, centerX, centerY, 30);
  orphans.forEach((id, i) => out.set(id, spiral[base2 + i]));
  return out;
}

// src/graph/ForceGraph.tsx
import { jsx as jsx35, jsxs as jsxs21 } from "react/jsx-runtime";
var WIDTH = 960;
var HEIGHT = 620;
var CENTER_X = WIDTH / 2;
var CENTER_Y = HEIGHT / 2;
var MIN_ZOOM = 0.25;
var MAX_ZOOM = 4;
var DRAG_THRESHOLD = 4;
var MIN_SPREAD = 0.5;
var MAX_SPREAD = 8;
var BASE_LINK_DISTANCE = 70;
var BASE_REPULSION = 320;
var DEFAULT_LABELS = {
  minEdges: "Min edges",
  edgeLength: "Edge length",
  zoom: "Zoom",
  reset: "Reset",
  fit: "Fit",
  expandSelected: "Expand node",
  removeSelected: "Remove node",
  removeSelectedMany: "Remove {n} nodes",
  maximize: "Expand graph",
  minimize: "Collapse graph"
};
function radiusForSize(size) {
  return Math.min(34, 7 + Math.sqrt(Math.max(1, size ?? 1)) * 2.4);
}
function ExpandIcon() {
  return /* @__PURE__ */ jsxs21(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsx35("polyline", { points: "15 3 21 3 21 9" }),
        /* @__PURE__ */ jsx35("polyline", { points: "9 21 3 21 3 15" }),
        /* @__PURE__ */ jsx35("path", { d: "M 21 3 L 14 10" }),
        /* @__PURE__ */ jsx35("path", { d: "M 3 21 L 10 14" })
      ]
    }
  );
}
function CollapseIcon() {
  return /* @__PURE__ */ jsxs21(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsx35("polyline", { points: "4 14 10 14 10 20" }),
        /* @__PURE__ */ jsx35("polyline", { points: "20 10 14 10 14 4" }),
        /* @__PURE__ */ jsx35("path", { d: "M 14 10 L 21 3" }),
        /* @__PURE__ */ jsx35("path", { d: "M 3 21 L 10 14" })
      ]
    }
  );
}
function ForceGraph({
  nodes,
  edges,
  nodeStyles,
  edgeStyles,
  selectedIds,
  onSelectionChange,
  onExpandNode,
  expandingId,
  expandActions,
  onExpandAction,
  onDeleteNodes,
  statusText,
  legend,
  labels,
  heightClassName,
  className,
  apiRef
}) {
  const L = { ...DEFAULT_LABELS, ...labels };
  const selectedIdsArr = selectedIds ?? [];
  const selectedSet = useMemo(() => new Set(selectedIdsArr), [selectedIdsArr]);
  const actionsActive = !!(expandActions && expandActions.length > 0 && onExpandAction);
  const svgRef = useRef7(null);
  const [minDegree, setMinDegree] = useState8(0);
  const [spread, setSpread] = useState8(1);
  const [isMaximized, setIsMaximized] = useState8(false);
  const degreeById = useMemo(() => {
    const deg = /* @__PURE__ */ new Map();
    for (const e of edges) {
      deg.set(e.source, (deg.get(e.source) ?? 0) + 1);
      deg.set(e.target, (deg.get(e.target) ?? 0) + 1);
    }
    return deg;
  }, [edges]);
  const maxDegree = useMemo(() => {
    let m = 0;
    for (const n of nodes) m = Math.max(m, degreeById.get(n.id) ?? 0);
    return m;
  }, [nodes, degreeById]);
  useEffect5(() => {
    setMinDegree((d) => Math.min(d, maxDegree));
  }, [maxDegree]);
  const visibleNodes = useMemo(
    () => minDegree <= 0 ? nodes : nodes.filter((n) => (degreeById.get(n.id) ?? 0) >= minDegree),
    [nodes, degreeById, minDegree]
  );
  const visibleEdges = useMemo(() => {
    if (minDegree <= 0) return edges;
    const ids = new Set(visibleNodes.map((n) => n.id));
    return edges.filter((e) => ids.has(e.source) && ids.has(e.target));
  }, [edges, visibleNodes, minDegree]);
  const positionsRef = useRef7(/* @__PURE__ */ new Map());
  const sim = useMemo(() => {
    const seeds = seedPositions(visibleNodes, visibleEdges, positionsRef.current, CENTER_X, CENTER_Y);
    const simNodes = visibleNodes.map((n) => {
      const p = seeds.get(n.id);
      return { id: n.id, x: p.x, y: p.y, vx: 0, vy: 0, r: radiusForSize(n.size) };
    });
    const simLinks = visibleEdges.map((e) => ({
      source: e.source,
      target: e.target,
      weight: e.weight ?? 1
    }));
    return createForceSimulation(simNodes, simLinks, { centerX: CENTER_X, centerY: CENTER_Y });
  }, [visibleNodes, visibleEdges]);
  const [, setFrame] = useState8(0);
  const [view, setView] = useState8({ x: 0, y: 0, k: 1 });
  const draggingNodeRef = useRef7(null);
  const dragStartRef = useRef7(null);
  const movedRef = useRef7(false);
  const panRef = useRef7(null);
  const panMovedRef = useRef7(false);
  const marqueeRef = useRef7(null);
  const [marqueeRect, setMarqueeRect] = useState8(null);
  const rafRef = useRef7(0);
  const runningRef = useRef7(false);
  const runLoop = useCallback3(() => {
    if (typeof requestAnimationFrame !== "function" || runningRef.current) return;
    runningRef.current = true;
    const step = () => {
      for (let i = 0; i < 3; i++) sim.tick();
      for (const n of sim.nodes) positionsRef.current.set(n.id, { x: n.x, y: n.y });
      setFrame((f) => (f + 1) % 1e6);
      if (!sim.isSettled() || draggingNodeRef.current) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        runningRef.current = false;
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [sim]);
  useEffect5(() => {
    runLoop();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, [runLoop]);
  useImperativeHandle(
    apiRef,
    () => ({
      getPositions: () => {
        const out = {};
        for (const n of sim.nodes) out[n.id] = { x: n.x, y: n.y };
        return out;
      }
    }),
    [sim]
  );
  useEffect5(() => {
    sim.setOptions({
      linkDistance: BASE_LINK_DISTANCE * spread,
      repulsion: BASE_REPULSION * spread
    });
    sim.reheat();
    runLoop();
  }, [sim, spread, runLoop]);
  useEffect5(() => {
    if (!isMaximized) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMaximized(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMaximized]);
  useEffect5(() => {
    if (selectedIdsArr.length === 0 || !onDeleteNodes) return;
    const onKeyDown = (e) => {
      if (e.key !== "Backspace" && e.key !== "Delete") return;
      const target = e.target;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      onDeleteNodes(selectedIdsArr);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdsArr, onDeleteNodes]);
  useEffect5(() => {
    if (nodes.length === 0) setIsMaximized(false);
  }, [nodes.length]);
  const screenToLayout = useCallback3(
    (clientX, clientY) => {
      const svg = svgRef.current;
      if (!svg) return { x: 0, y: 0 };
      const rect = svg.getBoundingClientRect();
      const w = rect.width || WIDTH;
      const h = rect.height || HEIGHT;
      const px = (clientX - rect.left) / w * WIDTH;
      const py = (clientY - rect.top) / h * HEIGHT;
      return { x: (px - view.x) / view.k, y: (py - view.y) / view.k };
    },
    [view]
  );
  const setSvgRef = useCallback3((svg) => {
    svgRef.current = svg;
    if (!svg) return;
    const onWheel = (e) => {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      const w = rect.width || WIDTH;
      const h = rect.height || HEIGHT;
      const px = (e.clientX - rect.left) / w * WIDTH;
      const py = (e.clientY - rect.top) / h * HEIGHT;
      setView((v) => {
        const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
        const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.k * factor));
        const lx = (px - v.x) / v.k;
        const ly = (py - v.y) / v.k;
        return { k, x: px - lx * k, y: py - ly * k };
      });
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      svg.removeEventListener("wheel", onWheel);
      svgRef.current = null;
    };
  }, []);
  const zoomBy = useCallback3((factor) => {
    setView((v) => {
      const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.k * factor));
      const lx = (CENTER_X - v.x) / v.k;
      const ly = (CENTER_Y - v.y) / v.k;
      return { k, x: CENTER_X - lx * k, y: CENTER_Y - ly * k };
    });
  }, []);
  const fitToView = useCallback3(() => {
    const simNodes = sim.nodes;
    if (simNodes.length === 0) return;
    const PAD = 24;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const n of simNodes) {
      minX = Math.min(minX, n.x - n.r);
      minY = Math.min(minY, n.y - n.r);
      maxX = Math.max(maxX, n.x + n.r);
      maxY = Math.max(maxY, n.y + n.r);
    }
    minX -= PAD;
    minY -= PAD;
    maxX += PAD;
    maxY += PAD;
    const w = Math.max(1, maxX - minX);
    const h = Math.max(1, maxY - minY);
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(WIDTH / w, HEIGHT / h)));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    setView({ k, x: CENTER_X - cx * k, y: CENTER_Y - cy * k });
  }, [sim]);
  const resetControls = useCallback3(() => {
    setMinDegree(0);
    setSpread(1);
    setView({ x: 0, y: 0, k: 1 });
  }, []);
  const onBackgroundPointerDown = useCallback3(
    (e) => {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      if (e.shiftKey) {
        const p = screenToLayout(e.clientX, e.clientY);
        marqueeRef.current = { startX: p.x, startY: p.y };
        setMarqueeRect({ x: p.x, y: p.y, width: 0, height: 0 });
        return;
      }
      panRef.current = { startX: e.clientX, startY: e.clientY, view };
      panMovedRef.current = false;
    },
    [view, screenToLayout]
  );
  const onBackgroundPointerMove = useCallback3(
    (e) => {
      const marquee = marqueeRef.current;
      if (marquee) {
        const p = screenToLayout(e.clientX, e.clientY);
        setMarqueeRect({
          x: Math.min(marquee.startX, p.x),
          y: Math.min(marquee.startY, p.y),
          width: Math.abs(p.x - marquee.startX),
          height: Math.abs(p.y - marquee.startY)
        });
        return;
      }
      const pan = panRef.current;
      if (!pan) return;
      if (Math.hypot(e.clientX - pan.startX, e.clientY - pan.startY) > DRAG_THRESHOLD) {
        panMovedRef.current = true;
      }
      const svg = svgRef.current;
      const rect = svg?.getBoundingClientRect();
      const w = rect?.width || WIDTH;
      const h = rect?.height || HEIGHT;
      const dx = (e.clientX - pan.startX) / w * WIDTH;
      const dy = (e.clientY - pan.startY) / h * HEIGHT;
      setView({ k: pan.view.k, x: pan.view.x + dx, y: pan.view.y + dy });
    },
    [screenToLayout]
  );
  const onBackgroundPointerUp = useCallback3(
    (e) => {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      if (marqueeRef.current) {
        const rect = marqueeRect;
        marqueeRef.current = null;
        setMarqueeRect(null);
        if (rect) {
          const next = new Set(selectedIdsArr);
          for (const n of sim.nodes) {
            if (n.x >= rect.x && n.x <= rect.x + rect.width && n.y >= rect.y && n.y <= rect.y + rect.height) {
              next.add(n.id);
            }
          }
          onSelectionChange?.([...next]);
        }
        return;
      }
      const pan = panRef.current;
      const movedAtUp = pan != null && Math.hypot(e.clientX - pan.startX, e.clientY - pan.startY) > DRAG_THRESHOLD;
      const wasClick = pan != null && !panMovedRef.current && !movedAtUp;
      panRef.current = null;
      if (wasClick) onSelectionChange?.([]);
    },
    [onSelectionChange, marqueeRect, selectedIdsArr, sim]
  );
  const onBackgroundPointerCancel = useCallback3(
    (e) => {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      if (marqueeRef.current) {
        marqueeRef.current = null;
        setMarqueeRect(null);
        return;
      }
      panRef.current = null;
    },
    []
  );
  const onNodePointerDown = useCallback3(
    (e, id) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      draggingNodeRef.current = id;
      movedRef.current = false;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      const p = screenToLayout(e.clientX, e.clientY);
      sim.fixNode(id, p.x, p.y);
      sim.reheat(0.3);
      runLoop();
    },
    [runLoop, screenToLayout, sim]
  );
  const onNodePointerMove = useCallback3(
    (e, id) => {
      if (draggingNodeRef.current !== id) return;
      const start = dragStartRef.current;
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD) {
        movedRef.current = true;
      }
      const p = screenToLayout(e.clientX, e.clientY);
      sim.fixNode(id, p.x, p.y);
      sim.reheat(0.3);
      runLoop();
    },
    [runLoop, screenToLayout, sim]
  );
  const onNodePointerUp = useCallback3(
    (e, id) => {
      ;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      if (draggingNodeRef.current === id) {
        draggingNodeRef.current = null;
        sim.releaseNode(id);
      }
    },
    [sim]
  );
  const onNodePointerCancel = useCallback3(
    (e, id) => {
      ;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      if (draggingNodeRef.current === id) {
        draggingNodeRef.current = null;
        sim.releaseNode(id);
      }
    },
    [sim]
  );
  const handleSelect = useCallback3(
    (id, shiftKey) => {
      if (movedRef.current) {
        movedRef.current = false;
        return;
      }
      if (shiftKey) {
        const next = new Set(selectedIdsArr);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        onSelectionChange?.([...next]);
      } else {
        onSelectionChange?.([id]);
      }
    },
    [onSelectionChange, selectedIdsArr]
  );
  const neighborIds = useMemo(() => {
    if (selectedSet.size === 0) return null;
    const set = /* @__PURE__ */ new Set();
    for (const e of visibleEdges) {
      if (selectedSet.has(e.source)) set.add(e.target);
      if (selectedSet.has(e.target)) set.add(e.source);
    }
    return set;
  }, [visibleEdges, selectedSet]);
  const transform = `translate(${view.x} ${view.y}) scale(${view.k})`;
  return /* @__PURE__ */ jsxs21(
    "div",
    {
      "data-maximized": isMaximized,
      className: cn(
        "space-y-2",
        isMaximized && "fixed inset-0 z-50 flex flex-col bg-background p-4",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs21("div", { className: "space-y-2", children: [
          statusText && /* @__PURE__ */ jsx35("p", { className: "text-sm text-muted-foreground", children: statusText }),
          /* @__PURE__ */ jsxs21("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-2", children: [
            /* @__PURE__ */ jsxs21("div", { className: "flex items-center gap-1", role: "group", "aria-label": "Minimum edges per node", children: [
              /* @__PURE__ */ jsx35("span", { className: "text-xs text-muted-foreground", children: L.minEdges }),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": "Decrease minimum edges",
                  disabled: minDegree <= 0,
                  onClick: () => setMinDegree((d) => Math.max(0, d - 1)),
                  className: "h-7 w-7 rounded-md border border-border text-sm leading-none disabled:opacity-40",
                  children: "\u2212"
                }
              ),
              /* @__PURE__ */ jsx35("span", { "aria-live": "polite", className: "w-5 text-center text-xs tabular-nums", children: minDegree }),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": "Increase minimum edges",
                  disabled: minDegree >= maxDegree,
                  onClick: () => setMinDegree((d) => Math.min(maxDegree, d + 1)),
                  className: "h-7 w-7 rounded-md border border-border text-sm leading-none disabled:opacity-40",
                  children: "+"
                }
              )
            ] }),
            /* @__PURE__ */ jsx35("span", { "aria-hidden": "true", className: "h-5 border-l border-border" }),
            /* @__PURE__ */ jsxs21("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx35("span", { className: "text-xs text-muted-foreground", children: L.edgeLength }),
              /* @__PURE__ */ jsx35(
                "input",
                {
                  type: "range",
                  min: MIN_SPREAD,
                  max: MAX_SPREAD,
                  step: 0.1,
                  value: spread,
                  onChange: (e) => setSpread(Number(e.target.value)),
                  "aria-label": L.edgeLength,
                  title: "Spread nodes apart to de-clutter a dense graph",
                  className: "w-28 cursor-pointer accent-primary"
                }
              )
            ] }),
            /* @__PURE__ */ jsx35("span", { "aria-hidden": "true", className: "h-5 border-l border-border" }),
            /* @__PURE__ */ jsxs21("div", { className: "flex items-center gap-1", role: "group", "aria-label": "Zoom", children: [
              /* @__PURE__ */ jsx35("span", { className: "text-xs text-muted-foreground", children: L.zoom }),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": "Zoom in",
                  onClick: () => zoomBy(1.25),
                  className: "h-7 w-7 rounded-md border border-border text-sm leading-none",
                  children: "+"
                }
              ),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": "Zoom out",
                  onClick: () => zoomBy(1 / 1.25),
                  className: "h-7 w-7 rounded-md border border-border text-sm leading-none",
                  children: "\u2212"
                }
              ),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": L.fit,
                  onClick: fitToView,
                  title: "Fit graph to view",
                  className: "h-7 px-2 rounded-md border border-border text-xs",
                  children: L.fit
                }
              )
            ] }),
            /* @__PURE__ */ jsx35("span", { "aria-hidden": "true", className: "h-5 border-l border-border" }),
            /* @__PURE__ */ jsx35(
              "button",
              {
                type: "button",
                onClick: resetControls,
                title: "Reset min edges, edge length, and zoom",
                className: "h-7 px-2 rounded-md border border-border text-xs",
                children: L.reset
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs21(
          "div",
          {
            className: cn(
              "relative rounded-md border border-border bg-background overflow-hidden",
              isMaximized && "flex-1 min-h-0"
            ),
            children: [
              /* @__PURE__ */ jsxs21(
                "svg",
                {
                  ref: setSvgRef,
                  viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
                  className: cn(
                    "w-full touch-none select-none",
                    isMaximized ? "h-full" : heightClassName ?? "h-[60vh]"
                  ),
                  role: "application",
                  "aria-label": "Force-directed graph",
                  children: [
                    /* @__PURE__ */ jsx35(
                      "rect",
                      {
                        x: 0,
                        y: 0,
                        width: WIDTH,
                        height: HEIGHT,
                        fill: "transparent",
                        onPointerDown: onBackgroundPointerDown,
                        onPointerMove: onBackgroundPointerMove,
                        onPointerUp: onBackgroundPointerUp,
                        onPointerCancel: onBackgroundPointerCancel
                      }
                    ),
                    /* @__PURE__ */ jsxs21("g", { transform, children: [
                      /* @__PURE__ */ jsx35("defs", { children: /* @__PURE__ */ jsx35(
                        "marker",
                        {
                          id: "fg-arrow",
                          viewBox: "0 0 10 10",
                          refX: "9",
                          refY: "5",
                          markerWidth: "7",
                          markerHeight: "7",
                          orient: "auto-start-reverse",
                          className: "fill-muted-foreground",
                          children: /* @__PURE__ */ jsx35("path", { d: "M 0 0 L 10 5 L 0 10 z" })
                        }
                      ) }),
                      visibleEdges.map((e, i) => {
                        const a = sim.nodeById(e.source);
                        const b = sim.nodeById(e.target);
                        if (!a || !b) return null;
                        const style = edgeStyles?.[e.kind];
                        const incident = selectedSet.size > 0 && (selectedSet.has(e.source) || selectedSet.has(e.target));
                        const dimmed = selectedSet.size > 0 && !incident;
                        const dx = b.x - a.x;
                        const dy = b.y - a.y;
                        const dist = Math.hypot(dx, dy) || 1;
                        const tx = e.directed ? b.x - dx / dist * (b.r + 2) : b.x;
                        const ty = e.directed ? b.y - dy / dist * (b.r + 2) : b.y;
                        return /* @__PURE__ */ jsx35(
                          "line",
                          {
                            x1: a.x,
                            y1: a.y,
                            x2: tx,
                            y2: ty,
                            className: "stroke-muted-foreground",
                            strokeOpacity: dimmed ? 0.15 : style?.opacity ?? 0.6,
                            strokeWidth: Math.min(4, 0.6 + Math.log2((e.weight ?? 1) + 1)) / view.k,
                            strokeDasharray: style?.dashed ? `${4 / view.k} ${3 / view.k}` : void 0,
                            markerEnd: e.directed ? "url(#fg-arrow)" : void 0
                          },
                          `${e.source}->${e.target}:${e.kind}:${i}`
                        );
                      }),
                      visibleNodes.map((n) => {
                        const sn = sim.nodeById(n.id);
                        if (!sn) return null;
                        const isSelected = selectedSet.has(n.id);
                        const isNeighbor = neighborIds?.has(n.id) ?? false;
                        const dimmed = selectedSet.size > 0 && !isSelected && !isNeighbor;
                        const r = sn.r;
                        return /* @__PURE__ */ jsxs21(
                          "g",
                          {
                            transform: `translate(${sn.x} ${sn.y})`,
                            role: "button",
                            tabIndex: 0,
                            "aria-label": `${n.label} (${n.kind})`,
                            "aria-pressed": isSelected,
                            className: "cursor-pointer outline-none",
                            opacity: dimmed ? 0.35 : 1,
                            onPointerDown: (e) => onNodePointerDown(e, n.id),
                            onPointerMove: (e) => onNodePointerMove(e, n.id),
                            onPointerUp: (e) => onNodePointerUp(e, n.id),
                            onPointerCancel: (e) => onNodePointerCancel(e, n.id),
                            onClick: (e) => handleSelect(n.id, e.shiftKey),
                            onDoubleClick: () => {
                              if (actionsActive) onExpandAction(expandActions[0].id, n.id);
                              else if (onExpandNode) onExpandNode(n.id);
                            },
                            onKeyDown: (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onSelectionChange?.([n.id]);
                              }
                            },
                            children: [
                              /* @__PURE__ */ jsx35("title", { children: `${n.label} (${n.kind})` }),
                              /* @__PURE__ */ jsx35(
                                "circle",
                                {
                                  r,
                                  fill: nodeStyles[n.kind]?.color ?? "currentColor",
                                  fillOpacity: isSelected ? 1 : 0.85,
                                  className: isSelected ? "stroke-foreground" : "stroke-border",
                                  strokeWidth: (isSelected ? 3 : 1.5) / view.k
                                }
                              ),
                              /* @__PURE__ */ jsx35(
                                "text",
                                {
                                  y: r + 11 / view.k,
                                  textAnchor: "middle",
                                  fontSize: 11 / view.k,
                                  className: "pointer-events-none stroke-background",
                                  strokeWidth: 3 / view.k,
                                  strokeLinejoin: "round",
                                  style: { paintOrder: "stroke" },
                                  fill: nodeStyles[n.kind]?.labelColor ?? nodeStyles[n.kind]?.color ?? "currentColor",
                                  children: n.label.length > 24 ? `${n.label.slice(0, 23)}\u2026` : n.label
                                }
                              )
                            ]
                          },
                          n.id
                        );
                      }),
                      marqueeRect && /* @__PURE__ */ jsx35(
                        "rect",
                        {
                          x: marqueeRect.x,
                          y: marqueeRect.y,
                          width: marqueeRect.width,
                          height: marqueeRect.height,
                          className: "stroke-primary fill-primary",
                          fillOpacity: 0.08,
                          strokeWidth: 1 / view.k,
                          strokeDasharray: `${4 / view.k} ${4 / view.k}`
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsx35(
                "button",
                {
                  type: "button",
                  "aria-label": isMaximized ? L.minimize : L.maximize,
                  "aria-pressed": isMaximized,
                  title: isMaximized ? L.minimize : L.maximize,
                  onClick: () => setIsMaximized((m) => !m),
                  className: "absolute left-2 top-2 z-10 rounded-md border border-border bg-background/90 p-1.5 text-muted-foreground hover:text-foreground",
                  children: isMaximized ? /* @__PURE__ */ jsx35(CollapseIcon, {}) : /* @__PURE__ */ jsx35(ExpandIcon, {})
                }
              ),
              selectedIdsArr.length > 0 && (onExpandNode || onExpandAction || onDeleteNodes) && /* @__PURE__ */ jsxs21("div", { className: "absolute bottom-2 left-2 z-10 flex items-center gap-1.5", children: [
                actionsActive && selectedIdsArr.length === 1 ? expandActions.map((action) => /* @__PURE__ */ jsx35(
                  "button",
                  {
                    type: "button",
                    disabled: expandingId === selectedIdsArr[0],
                    onClick: () => onExpandAction(action.id, selectedIdsArr[0]),
                    className: "rounded-md border border-border bg-background/90 px-2 py-1 text-xs text-foreground disabled:opacity-40",
                    children: action.label
                  },
                  action.id
                )) : onExpandNode && selectedIdsArr.length === 1 && /* @__PURE__ */ jsx35(
                  "button",
                  {
                    type: "button",
                    disabled: expandingId === selectedIdsArr[0],
                    onClick: () => onExpandNode(selectedIdsArr[0]),
                    className: "rounded-md border border-border bg-background/90 px-2 py-1 text-xs text-foreground disabled:opacity-40",
                    children: L.expandSelected
                  }
                ),
                onDeleteNodes && /* @__PURE__ */ jsx35(
                  "button",
                  {
                    type: "button",
                    "aria-label": selectedIdsArr.length === 1 ? L.removeSelected : L.removeSelectedMany.replace("{n}", String(selectedIdsArr.length)),
                    onClick: () => onDeleteNodes(selectedIdsArr),
                    className: "rounded-md border border-border bg-background/90 px-2 py-1 text-xs text-foreground",
                    children: selectedIdsArr.length === 1 ? L.removeSelected : L.removeSelectedMany.replace("{n}", String(selectedIdsArr.length))
                  }
                )
              ] }),
              legend && legend.length > 0 && /* @__PURE__ */ jsx35("div", { className: "absolute right-2 top-2 max-w-[12rem] rounded-md border border-border bg-background/90 p-2 text-xs space-y-1", children: /* @__PURE__ */ jsx35("ul", { className: "space-y-0.5", children: legend.map(({ kind, label }) => /* @__PURE__ */ jsxs21("li", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsx35(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: "inline-block h-2.5 w-2.5 rounded-full shrink-0",
                    style: { backgroundColor: nodeStyles[kind]?.color ?? "currentColor" }
                  }
                ),
                /* @__PURE__ */ jsx35("span", { className: "truncate", children: label })
              ] }, kind)) }) })
            ]
          }
        )
      ]
    }
  );
}

// src/graph/graphExport.ts
function toGraphJson(nodes, edges) {
  return JSON.stringify({ nodes, edges }, null, 2);
}
var XML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function escapeXml(value) {
  return value.replace(/[&<>"']/g, (ch) => XML_ESCAPES[ch]);
}
function toGraphML(nodes, edges) {
  const hasWeight = edges.some((e) => e.weight !== void 0);
  const lines = [];
  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push('<graphml xmlns="http://graphml.graphdrawing.org/xmlns">');
  lines.push('  <key id="d_n_label" for="node" attr.name="label" attr.type="string"/>');
  lines.push('  <key id="d_n_kind" for="node" attr.name="kind" attr.type="string"/>');
  lines.push('  <key id="d_e_kind" for="edge" attr.name="kind" attr.type="string"/>');
  if (hasWeight) {
    lines.push('  <key id="d_e_weight" for="edge" attr.name="weight" attr.type="double"/>');
  }
  lines.push('  <graph edgedefault="undirected">');
  for (const n of nodes) {
    lines.push(`    <node id="${escapeXml(n.id)}">`);
    lines.push(`      <data key="d_n_label">${escapeXml(n.label)}</data>`);
    lines.push(`      <data key="d_n_kind">${escapeXml(n.kind)}</data>`);
    lines.push("    </node>");
  }
  for (const e of edges) {
    const directedAttr = e.directed ? ' directed="true"' : "";
    lines.push(
      `    <edge source="${escapeXml(e.source)}" target="${escapeXml(e.target)}"${directedAttr}>`
    );
    lines.push(`      <data key="d_e_kind">${escapeXml(e.kind)}</data>`);
    if (e.weight !== void 0) {
      lines.push(`      <data key="d_e_weight">${e.weight}</data>`);
    }
    lines.push("    </edge>");
  }
  lines.push("  </graph>");
  lines.push("</graphml>");
  return lines.join("\n");
}
var HTML_ESCAPES = XML_ESCAPES;
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}
function nodeRadius(size) {
  return Math.min(34, 7 + Math.sqrt(Math.max(1, size ?? 1)) * 2.4);
}
function resolvePositions(nodes, positions) {
  const resolved = {};
  const missing = [];
  for (const n of nodes) {
    const p = positions[n.id];
    if (p) {
      resolved[n.id] = p;
    } else {
      missing.push(n.id);
    }
  }
  if (missing.length === 0) return resolved;
  let minX = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const id in resolved) {
    const { x, y } = resolved[id];
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  if (!Number.isFinite(minX)) {
    minX = 0;
    maxX = 0;
    maxY = 0;
  }
  const cx = (minX + maxX) / 2;
  const startY = maxY + 60;
  missing.forEach((id, i) => {
    const angle = i * 2.4;
    const spiralRadius = 20 + i * 14;
    resolved[id] = {
      x: cx + spiralRadius * Math.cos(angle),
      y: startY + spiralRadius * Math.sin(angle)
    };
  });
  return resolved;
}
function boundingBox(points) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const { x, y } of points) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  if (!Number.isFinite(minX)) {
    minX = 0;
    minY = 0;
    maxX = 0;
    maxY = 0;
  }
  return { minX, minY, maxX, maxY };
}
var EDGE_STROKE = "#71717a";
var LABEL_HALO = "#18181b";
var DEFAULT_EDGE_OPACITY = 0.6;
function toGraphHtml(opts) {
  const { title, nodes, edges, positions, nodeStyles, edgeStyles = {}, legend = [] } = opts;
  const resolved = resolvePositions(nodes, positions);
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const PADDING = 40;
  const { minX, minY, maxX, maxY } = boundingBox(Object.values(resolved));
  const viewMinX = minX - PADDING;
  const viewMinY = minY - PADDING;
  const viewWidth = Math.max(1, maxX - minX + PADDING * 2);
  const viewHeight = Math.max(1, maxY - minY + PADDING * 2);
  const edgeLines = [];
  let hasDirected = false;
  for (const e of edges) {
    const source = resolved[e.source];
    const target = resolved[e.target];
    if (!source || !target) continue;
    const style = edgeStyles[e.kind];
    const opacity = style?.opacity ?? DEFAULT_EDGE_OPACITY;
    const dashAttr = style?.dashed ? ' stroke-dasharray="6 4"' : "";
    let ex = target.x;
    let ey = target.y;
    let markerAttr = "";
    if (e.directed) {
      hasDirected = true;
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetNode = nodeById.get(e.target);
      const pullback = nodeRadius(targetNode?.size) + 4;
      ex = target.x - dx / dist * pullback;
      ey = target.y - dy / dist * pullback;
      markerAttr = ' marker-end="url(#arrowhead)"';
    }
    edgeLines.push(
      `      <line x1="${source.x}" y1="${source.y}" x2="${ex}" y2="${ey}" stroke="${EDGE_STROKE}" stroke-opacity="${opacity}"${dashAttr}${markerAttr}><title>${escapeHtml(e.kind)}</title></line>`
    );
  }
  const nodeCircles = [];
  for (const n of nodes) {
    const pos = resolved[n.id];
    if (!pos) continue;
    const color = nodeStyles[n.kind]?.color ?? "#94a3b8";
    const r = nodeRadius(n.size);
    const label = escapeHtml(n.label);
    nodeCircles.push(
      `      <g><circle cx="${pos.x}" cy="${pos.y}" r="${r}" fill="${color}"><title>${label} (${escapeHtml(n.kind)})</title></circle><text x="${pos.x + r + 4}" y="${pos.y + 4}" fill="${color}" stroke="${LABEL_HALO}" stroke-width="3" paint-order="stroke" font-size="11" font-family="sans-serif">${label}</text></g>`
    );
  }
  const legendChips = legend.map((entry) => {
    const color = nodeStyles[entry.kind]?.color ?? "#94a3b8";
    return `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px;"><span style="width:10px;height:10px;border-radius:50%;background:${color};display:inline-block;"></span>${escapeHtml(entry.label)}</span>`;
  }).join("");
  const markerDefs = hasDirected ? `    <defs>
      <marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="${EDGE_STROKE}" />
      </marker>
    </defs>
` : "";
  const vb = [viewMinX, viewMinY, viewWidth, viewHeight].map((n) => {
    const v = Number(n);
    return Number.isFinite(v) ? v : 0;
  });
  const vbLiteral = `[${vb.join(", ")}]`;
  const script = `<script>
  (function () {
    var svg = document.getElementById('graph-svg');
    var g = document.getElementById('graph-viewport');
    var VB = ${vbLiteral}; // [minX, minY, width, height] \u2014 baked numeric viewBox
    var scale = 1, tx = 0, ty = 0;

    function apply() {
      g.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + scale + ')');
    }

    // preserveAspectRatio="xMidYMid meet" scales the viewBox to fit the
    // rendered (CSS pixel) box uniformly and centers it; convert pointer
    // coords from CSS pixels into viewBox units before using them, since tx/ty
    // translate a <g> living in viewBox space.
    function toViewBoxPoint(clientX, clientY) {
      var rect = svg.getBoundingClientRect();
      var s = Math.min(rect.width / VB[2], rect.height / VB[3]);
      var offX = (rect.width - VB[2] * s) / 2;
      var offY = (rect.height - VB[3] * s) / 2;
      return {
        x: VB[0] + (clientX - rect.left - offX) / s,
        y: VB[1] + (clientY - rect.top - offY) / s,
        s: s,
      };
    }

    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var p = toViewBoxPoint(e.clientX, e.clientY);
      var prevScale = scale;
      var delta = e.deltaY < 0 ? 1.1 : 0.9;
      scale = Math.min(8, Math.max(0.15, scale * delta));
      tx = p.x - (p.x - tx) * (scale / prevScale);
      ty = p.y - (p.y - ty) * (scale / prevScale);
      apply();
    }, { passive: false });

    var dragging = false, lastX = 0, lastY = 0;
    svg.addEventListener('mousedown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      var rect = svg.getBoundingClientRect();
      var s = Math.min(rect.width / VB[2], rect.height / VB[3]);
      tx += (e.clientX - lastX) / s;
      ty += (e.clientY - lastY) / s;
      lastX = e.clientX;
      lastY = e.clientY;
      apply();
    });
    window.addEventListener('mouseup', function () {
      dragging = false;
    });
    svg.addEventListener('dblclick', function () {
      scale = 1;
      tx = 0;
      ty = 0;
      apply();
    });
  })();
</script>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  html, body { margin: 0; padding: 0; background: #0b0b0f; color: #e4e4e7; font-family: sans-serif; }
  h1 { font-size: 1.25rem; font-weight: 600; padding: 16px 20px 4px; margin: 0; }
  .counts { padding: 0 20px; color: #a1a1aa; font-size: 0.85rem; }
  .legend { padding: 8px 20px 16px; font-size: 0.85rem; }
  svg { width: 100%; height: calc(100vh - 110px); display: block; background: #0b0b0f; cursor: grab; }
</style>
</head>
<body>
<h1>${escapeHtml(title)}</h1>
<p class="counts">${nodes.length} nodes, ${edges.length} edges</p>
<p class="legend">${legendChips}</p>
<svg id="graph-svg" viewBox="${viewMinX} ${viewMinY} ${viewWidth} ${viewHeight}" preserveAspectRatio="xMidYMid meet">
${markerDefs}    <g id="graph-viewport">
${edgeLines.join("\n")}
${nodeCircles.join("\n")}
    </g>
</svg>
${script}
</body>
</html>
`;
}
function downloadText(filename, text, mimeType) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

// src/purpose/usePurpose.ts
import { useCallback as useCallback4, useSyncExternalStore as useSyncExternalStore2 } from "react";
function usePurpose(scope) {
  const subscribe2 = useCallback4(
    (onChange) => subscribePurpose(scope, onChange),
    [scope]
  );
  const snapshot = useCallback4(() => getPurpose(scope), [scope]);
  const purpose = useSyncExternalStore2(subscribe2, snapshot, () => null);
  const set = useCallback4((input) => setPurpose(scope, input), [scope]);
  const clear = useCallback4(() => clearPurpose(scope), [scope]);
  return { purpose, setPurpose: set, clearPurpose: clear };
}

// src/purpose/PurposeBar.tsx
import {
  useCallback as useCallback5,
  useEffect as useEffect6,
  useId as useId4,
  useLayoutEffect as useLayoutEffect4,
  useRef as useRef8,
  useState as useState9,
  useSyncExternalStore as useSyncExternalStore3
} from "react";
import { createPortal as createPortal3 } from "react-dom";
import { cva as cva5 } from "class-variance-authority";
import { Fragment as Fragment6, jsx as jsx36, jsxs as jsxs22 } from "react/jsx-runtime";
var DEFAULT_LABELS2 = {
  purpose: "Purpose",
  empty: "No purpose stated",
  required: "Purpose required",
  title: "Purpose",
  description: "Sent with each request you make in this app until you change or clear it, or the session ends.",
  requested: "This action needs a stated purpose.",
  caseRef: "Case reference",
  reason: "Reason",
  save: "Save",
  cancel: "Cancel",
  clear: "Clear",
  errorLength: "At most {max} characters.",
  errorControl: "Remove line breaks, tabs and other control characters.",
  errorHeader: "Too long to send together. Shorten one of the fields.",
  errorEmpty: "Enter a case reference or a reason."
};
var trigger = cva5(
  [
    // A square icon button below `sm`, where the header has no room for words;
    // from there up it widens and truncates to whatever room is left.
    "inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-md border text-sm transition-colors",
    "sm:w-auto sm:min-w-0 sm:shrink sm:justify-start sm:px-3",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
  ],
  {
    variants: {
      state: {
        set: "border-border text-foreground hover:border-primary",
        // Dashed: an empty slot waiting to be filled, quieter than a set purpose.
        empty: "border-dashed border-border text-muted-foreground hover:border-primary hover:text-foreground",
        // Banner's danger recipe: the colour sits in the border, tint and icon,
        // so the text keeps the foreground's contrast.
        required: "border-danger/40 bg-danger/10 text-foreground hover:border-danger"
      }
    }
  }
);
function PurposeField({
  id,
  label,
  value,
  onChange,
  error,
  formErrorId,
  inputRef,
  spellCheck
}) {
  const errorId = `${id}-error`;
  const describedBy = [error && errorId, formErrorId].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs22("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsx36("label", { htmlFor: id, className: "text-sm font-medium text-foreground", children: label }),
    /* @__PURE__ */ jsx36(
      Input,
      {
        ref: inputRef,
        id,
        value,
        onChange: (event) => onChange(event.target.value),
        autoComplete: "off",
        spellCheck,
        "aria-invalid": error || formErrorId ? true : void 0,
        "aria-describedby": describedBy || void 0,
        className: "aria-invalid:border-danger aria-invalid:focus-visible:ring-danger"
      }
    ),
    error && /* @__PURE__ */ jsx36("p", { id: errorId, className: "text-sm text-danger", children: error })
  ] });
}
function PurposeBar({ scope, required = false, labels, className }) {
  const L = { ...DEFAULT_LABELS2, ...labels };
  const { purpose } = usePurpose(scope);
  const subscribeRequested = useCallback5(
    (watcher) => subscribePurposeRequest(scope, watcher),
    [scope]
  );
  const requested = useSyncExternalStore3(
    subscribeRequested,
    () => isPurposeRequested(scope),
    () => false
  );
  const [open, setOpen] = useState9(false);
  const [draft, setDraft] = useState9({ caseRef: "", reason: "" });
  const [attempted, setAttempted] = useState9(false);
  const openRef = useRef8(false);
  const triggerRef = useRef8(null);
  const dialogRef = useRef8(null);
  const caseRefInput = useRef8(null);
  const reasonInput = useRef8(null);
  const returnFocus = useRef8(null);
  const id = useId4();
  const show = useCallback5(() => {
    if (openRef.current) return;
    const active = document.activeElement;
    returnFocus.current = active instanceof HTMLElement && active !== document.body ? active : null;
    const current = getPurpose(scope);
    setDraft({ caseRef: current?.caseRef ?? "", reason: current?.reason ?? "" });
    setAttempted(false);
    openRef.current = true;
    setOpen(true);
  }, [scope]);
  useEffect6(
    () => registerPurposeEditor(scope, { open: show, isOpen: () => openRef.current }),
    [scope, show]
  );
  useLayoutEffect4(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    caseRefInput.current?.focus();
  }, [open]);
  const finish = () => {
    openRef.current = false;
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    const target = returnFocus.current?.isConnected ? returnFocus.current : triggerRef.current;
    returnFocus.current = null;
    target?.focus();
    setOpen(false);
  };
  const cancel = () => {
    if (!openRef.current) return;
    dismissPurposeRequest(scope);
    finish();
  };
  const errors = open ? validatePurpose(draft) : null;
  const mustState = required || requested;
  const missing = attempted && mustState && !isPurposeStated(draft);
  const save = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (errors || mustState && !isPurposeStated(draft)) {
      setAttempted(true);
      const target = errors?.caseRef ? caseRefInput : errors ? reasonInput : caseRefInput;
      target.current?.focus();
      return;
    }
    setPurpose(scope, draft);
    finish();
  };
  const clear = () => {
    clearPurpose(scope);
    finish();
  };
  const onKeyDown = (event) => {
    if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.stopPropagation();
    cancel();
  };
  const onCancel = (event) => {
    event.preventDefault();
    cancel();
  };
  const fieldMessage = (error) => error === "length" ? L.errorLength.replaceAll("{max}", String(MAX_PURPOSE_FIELD)) : error === "control" ? L.errorControl : void 0;
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const requestedId = `${id}-requested`;
  const formErrorId = `${id}-form-error`;
  const formError = errors?.header ? L.errorHeader : missing ? L.errorEmpty : void 0;
  const state = purpose ? "set" : required ? "required" : "empty";
  const summary = purpose ? [purpose.caseRef, purpose.reason].filter(Boolean).join(" \xB7 ") : "";
  const name = purpose ? `${L.purpose}: ${summary}` : required ? L.required : L.empty;
  const detail = purpose ? [
    purpose.caseRef && `${L.caseRef}: ${purpose.caseRef}`,
    purpose.reason && `${L.reason}: ${purpose.reason}`
  ].filter(Boolean).join("\n") : void 0;
  return /* @__PURE__ */ jsxs22(Fragment6, { children: [
    /* @__PURE__ */ jsxs22(
      "button",
      {
        ref: triggerRef,
        type: "button",
        "aria-haspopup": "dialog",
        "aria-label": name,
        title: detail,
        "data-state": state,
        onClick: show,
        className: cn(trigger({ state }), className),
        children: [
          state === "required" ? /* @__PURE__ */ jsx36(WarningIcon, { className: "h-4 w-4 shrink-0 text-danger" }) : (
            // Lit with the accent once stated, so the icon alone still tells
            // the two quiet states apart where the words are hidden.
            /* @__PURE__ */ jsx36(
              TagIcon,
              {
                className: cn("h-4 w-4 shrink-0", purpose ? "text-primary" : "text-muted-foreground")
              }
            )
          ),
          purpose ? /* @__PURE__ */ jsxs22(Fragment6, { children: [
            /* @__PURE__ */ jsx36("span", { className: "hidden shrink-0 text-muted-foreground sm:inline", children: L.purpose }),
            /* @__PURE__ */ jsx36("span", { className: "hidden min-w-0 max-w-xs truncate sm:block", children: summary })
          ] }) : /* @__PURE__ */ jsx36("span", { className: "hidden min-w-0 truncate sm:block", children: name })
        ]
      }
    ),
    open && createPortal3(
      /* @__PURE__ */ jsx36(
        "dialog",
        {
          ref: dialogRef,
          "aria-labelledby": titleId,
          "aria-describedby": requested ? `${requestedId} ${descriptionId}` : descriptionId,
          onKeyDown,
          onCancel,
          onClose: () => {
            if (openRef.current) cancel();
          },
          className: "m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-border bg-background p-0 text-foreground shadow-lg backdrop:bg-background/80",
          children: /* @__PURE__ */ jsxs22("form", { noValidate: true, onSubmit: save, className: "flex flex-col gap-4 p-5", children: [
            /* @__PURE__ */ jsxs22("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsx36("h2", { id: titleId, className: "text-base font-semibold", children: L.title }),
              requested && /* @__PURE__ */ jsxs22("p", { id: requestedId, className: "flex items-start gap-1.5 text-sm text-foreground", children: [
                /* @__PURE__ */ jsx36(InfoIcon, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }),
                L.requested
              ] }),
              /* @__PURE__ */ jsx36("p", { id: descriptionId, className: "text-sm text-muted-foreground", children: L.description })
            ] }),
            /* @__PURE__ */ jsx36(
              PurposeField,
              {
                id: `${id}-case-ref`,
                label: L.caseRef,
                value: draft.caseRef,
                onChange: (caseRef) => setDraft((d) => ({ ...d, caseRef })),
                error: fieldMessage(errors?.caseRef),
                formErrorId: formError ? formErrorId : void 0,
                inputRef: caseRefInput,
                spellCheck: false
              }
            ),
            /* @__PURE__ */ jsx36(
              PurposeField,
              {
                id: `${id}-reason`,
                label: L.reason,
                value: draft.reason,
                onChange: (reason) => setDraft((d) => ({ ...d, reason })),
                error: fieldMessage(errors?.reason),
                formErrorId: formError ? formErrorId : void 0,
                inputRef: reasonInput
              }
            ),
            formError && /* @__PURE__ */ jsx36("p", { id: formErrorId, className: "text-sm text-danger", children: formError }),
            /* @__PURE__ */ jsxs22(ActionBar, { className: "pt-1", children: [
              purpose && /* @__PURE__ */ jsx36(Button, { type: "button", variant: "secondary", size: "sm", onClick: clear, children: L.clear }),
              /* @__PURE__ */ jsx36(Button, { type: "button", variant: "secondary", size: "sm", onClick: cancel, children: L.cancel }),
              /* @__PURE__ */ jsx36(Button, { type: "submit", size: "sm", children: L.save })
            ] })
          ] })
        }
      ),
      document.body
    )
  ] });
}
PurposeBar.displayName = "PurposeBar";
export {
  ActionBar,
  AppHeader,
  AppShell,
  ArrowDownIcon,
  ArrowLeftIcon,
  AttachButton,
  AttachmentTile,
  AudioIcon,
  Badge,
  Banner,
  BrainActiveIcon,
  BrainIcon,
  Button,
  Card,
  ChatComposer,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronsUpDownIcon,
  ContextMeter,
  CopyButton,
  CycleButton,
  DeleteButton,
  DisclosureButton,
  DisclosureText,
  Divider,
  DocumentsIcon,
  DownloadButton,
  DownloadIcon,
  DownloadLink,
  EmptyState,
  ExternalLinkIcon,
  FileIcon,
  FileList,
  ForceGraph,
  HelpDialog,
  HelpIcon,
  HoverIconAction,
  IconButton,
  IconLink,
  ImageIcon,
  ImageLightbox,
  InfoIcon,
  Input,
  LayersIcon,
  MAX_PURPOSE_FIELD,
  MAX_PURPOSE_HEADER,
  Menu,
  MenuItem,
  MicButton,
  MicIcon,
  MoreIcon,
  MoveDownButton,
  MoveUpButton,
  NewButton,
  PURPOSE_HEADER,
  PURPOSE_REQUIRED_STATUS,
  PageHeader,
  PaperclipIcon,
  PencilIcon,
  PlayButton,
  PlayIcon,
  PlusIcon,
  PurposeBar,
  PurposeError,
  RefreshButton,
  RefreshIcon,
  RemoveButton,
  ReportCheckIcon,
  ReportIcon,
  SIDEBAR_STORAGE_KEY,
  ScrollToBottomButton,
  SearchButton,
  SearchIcon,
  SectionHeader,
  Select,
  SelectMenu,
  SendButton,
  SendIcon,
  SidebarGroup,
  Spinner,
  StatusIcon,
  StopButton,
  StopIcon,
  StopwatchIcon,
  THEME_STORAGE_KEY,
  TagIcon,
  ToggleButton,
  TrashIcon,
  UndoButton,
  UndoIcon,
  UserBubble,
  UserMenu,
  VideoIcon,
  WarningIcon,
  XIcon,
  clearAllPurposes,
  clearPurpose,
  cn,
  downloadText,
  encodePurpose,
  getPurpose,
  isPurposeStated,
  mergeFiles,
  purposeHeaders,
  requestPurpose,
  setPurpose,
  subscribePurpose,
  toGraphHtml,
  toGraphJson,
  toGraphML,
  usePurpose,
  useStickToBottom,
  useTheme,
  validatePurpose,
  withPurpose
};
