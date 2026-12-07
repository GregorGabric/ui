import type { Registry } from "shadcn/schema"

export const preskokUi: Registry["items"] = [
  // ===== FOUNDATION COMPONENTS (No Internal Dependencies) =====
  {
    name: "avatar",
    type: "registry:ui",
    description: "A flexible avatar component with initials and image support",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/avatar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "async-image",
    type: "registry:ui",
    description:
      "Compound async image with lazy loading, skeleton placeholder, and error fallback.",
    dependencies: ["cn@^0.2.4", "lucide-react"],
    registryDependencies: ["skeleton", "text"],
    files: [
      {
        path: "ui/preskok-ui/async-image.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "badge",
    type: "registry:ui",
    description: "A versatile badge component with multiple intents and styles",
    dependencies: ["tailwind-variants"],
    files: [
      {
        path: "ui/preskok-ui/badge.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "button",
    type: "registry:ui",
    description:
      "A comprehensive button component with multiple variants and sizes",
    dependencies: ["react-aria-components", "tailwind-variants"],
    registryDependencies: ["loader"],
    files: [
      {
        path: "ui/preskok-ui/button.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "button-group",
    type: "registry:ui",
    description:
      "A component for grouping related buttons with horizontal or vertical orientation",
    dependencies: ["cn@^0.2.4", "tailwind-variants"],
    files: [
      {
        path: "ui/preskok-ui/button-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "card",
    type: "registry:ui",
    description:
      "A flexible card component with header, content, and footer sections",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/card.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "container",
    type: "registry:ui",
    description: "A responsive container component with optional constraints",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/container.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "heading",
    type: "registry:ui",
    description: "A semantic heading component with configurable levels",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/heading.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "keyboard",
    type: "registry:ui",
    description:
      "A component for displaying keyboard shortcuts and key combinations",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/keyboard.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "link",
    type: "registry:ui",
    description: "An accessible link component with multiple styling options",
    dependencies: ["react-aria-components"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/link.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "loader",
    type: "registry:ui",
    description: "A collection of loading indicators with multiple variants",
    dependencies: [
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
      "tailwind-variants",
    ],
    files: [
      {
        path: "ui/preskok-ui/loader.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "note",
    type: "registry:ui",
    description:
      "A note component for displaying contextual information with different intents",
    dependencies: ["lucide-react", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/note.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "separator",
    type: "registry:ui",
    description:
      "A separator component for dividing content horizontally or vertically",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/separator.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "skeleton",
    type: "registry:ui",
    description: "A skeleton loading component with soft variant option",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/skeleton.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "text",
    type: "registry:ui",
    description: "A simple typography component for consistent text styling",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/text.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "switch",
    type: "registry:ui",
    description: "An accessible switch component for boolean inputs",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/switch.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "preview-trigger",
    type: "registry:ui",
    description:
      "A trigger that displays an interactive popover on hover, focus, or long press",
    dependencies: ["react-aria-components@^1.20.0"],
    registryDependencies: ["popover"],
    files: [
      {
        path: "ui/preskok-ui/preview-trigger.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tooltip",
    type: "registry:ui",
    description: "A tooltip component with arrow and multiple styling options",
    dependencies: ["react-aria-components", "cn@^0.2.4", "tailwind-variants"],
    files: [
      {
        path: "ui/preskok-ui/tooltip.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== CORE FORM COMPONENTS =====
  {
    name: "field",
    type: "registry:ui",
    description:
      "Core field components including Input, Label, Description, and FieldError",
    dependencies: ["react-aria-components", "cn@^0.2.4", "tailwind-variants"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "form",
    type: "registry:ui",
    description: "A form wrapper component with accessibility features",
    dependencies: ["react-aria-components"],
    files: [
      {
        path: "ui/preskok-ui/form.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== FORM & INPUT COMPONENTS =====
  {
    name: "checkbox",
    type: "registry:ui",
    description: "Checkbox and CheckboxGroup components with field integration",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/checkbox.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "input",
    type: "registry:ui",
    description:
      "Input and InputGroup components for text input with icons, loaders, and buttons",
    dependencies: ["react-aria-components"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/input.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "input-otp",
    type: "registry:ui",
    description: "One-time password input component with customizable slots",
    dependencies: ["input-otp", "lucide-react", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/input-otp.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "number-field",
    type: "registry:ui",
    description: "A number input field with stepper buttons and validation",
    dependencies: ["lucide-react", "react-aria-components"],
    registryDependencies: ["field", "input", "primitive"],

    files: [
      {
        path: "ui/preskok-ui/number-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radio",
    type: "registry:ui",
    description: "Radio and RadioGroup components with field integration",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/radio.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "search-field",
    type: "registry:ui",
    description:
      "A search input field with loading state and clear functionality",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "input", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/search-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "slider",
    type: "registry:ui",
    description: "A range slider with inline output and editable number inputs",
    dependencies: ["react-aria-components@^1.23.0", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/slider.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "resizable",
    type: "registry:ui",
    description:
      "A resizable panel group with draggable splitters, persistence, and imperative APIs",
    dependencies: ["lucide-react", "react-resizable-panels", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/resizable.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "text-field",
    type: "registry:ui",
    description:
      "A comprehensive text input field with prefix, suffix, and password reveal",
    dependencies: ["react-aria-components"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/text-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "textarea",
    type: "registry:ui",
    description: "A multi-line text input component with field integration",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/textarea.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "time-field",
    type: "registry:ui",
    description: "A time input field with segmented time entry",
    dependencies: ["react-aria-components"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/time-field.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== OVERLAY & DIALOG COMPONENTS =====
  {
    name: "popover",
    type: "registry:ui",
    description: "A popover component for displaying content in an overlay",
    dependencies: ["react-aria-components"],
    registryDependencies: ["dialog", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/popover.tsx",
        type: "registry:ui",
      },
    ],
  },

  {
    name: "dialog",
    type: "registry:ui",
    description:
      "A comprehensive dialog component with header, body, and footer sections",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["button", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/dialog.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "modal",
    type: "registry:ui",
    description: "A modal dialog component with overlay and blur effects",
    dependencies: ["react-aria-components@^1.23.0", "cn@^0.2.4"],
    registryDependencies: ["dialog", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/modal.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sheet",
    type: "registry:ui",
    description:
      "A swipeable sheet built on the React Aria Sheet, with snap points and stacking",
    dependencies: ["react-aria-components@^1.22.0", "tailwind-variants"],
    registryDependencies: ["dialog"],
    css: {
      "@keyframes sheet-backdrop": {
        from: { opacity: "0" },
        to: { opacity: "1" },
      },
      "@keyframes sheet-scale-back": {
        to: {
          transform:
            "translate(var(--sheet-stack-x, 0px), var(--sheet-stack-y, 0px)) scale(0.95)",
        },
      },
    },
    files: [
      {
        path: "ui/preskok-ui/sheet.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== DROPDOWN & MENU COMPONENTS =====
  {
    name: "dropdown",
    type: "registry:ui",
    description: "Core dropdown components used by other menu-like components",
    dependencies: [
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
      "tailwind-variants",
    ],
    registryDependencies: ["keyboard"],
    files: [
      {
        path: "ui/preskok-ui/dropdown.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "menu",
    type: "registry:ui",
    description: "A comprehensive menu component with submenus and sections",
    dependencies: [
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
      "tailwind-variants",
    ],
    registryDependencies: ["dropdown", "popover", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "context-menu",
    type: "registry:ui",
    description: "A context menu component triggered by right-click",
    dependencies: ["cn@^0.2.4"],
    registryDependencies: ["menu"],
    files: [
      {
        path: "ui/preskok-ui/context-menu.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== SELECT COMPONENTS =====
  {
    name: "list-box",
    type: "registry:ui",
    description: "A list box component for displaying selectable options",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["dropdown", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/list-box.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "select",
    type: "registry:ui",
    description:
      "A select component with searchable options and custom styling",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive", "field", "popover", "dropdown"],
    files: [
      {
        path: "ui/preskok-ui/select.tsx",
        type: "registry:ui",
      },
    ],
  },

  {
    name: "combo-box",
    type: "registry:ui",
    description: "A combo box component with filtering and custom input",
    dependencies: ["lucide-react", "react-aria-components"],
    registryDependencies: [
      "dropdown",
      "field",
      "input",
      "popover",
      "primitive",
    ],
    files: [
      {
        path: "ui/preskok-ui/combo-box.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== LAYOUT & NAVIGATION COMPONENTS =====
  {
    name: "breadcrumbs",
    type: "registry:ui",
    description:
      "A breadcrumb navigation component with customizable separators",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["link", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/breadcrumbs.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "description-list",
    type: "registry:ui",
    description: "A description list component for key-value pairs",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/description-list.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "disclosure",
    type: "registry:ui",
    description: "Disclosure and accordion components for collapsible content",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/disclosure-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "grid-list",
    type: "registry:ui",
    description: "A grid list component for displaying items in a grid layout",
    dependencies: ["react-aria-components@^1.23.0", "cn@^0.2.4"],
    registryDependencies: ["checkbox", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/grid-list.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tabs",
    type: "registry:ui",
    description: "A tabs component with accessible tab navigation",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/tabs.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "wizard",
    type: "registry:ui",
    description:
      "A multi-step flow with a step list, panels and previous/next buttons",
    dependencies: [
      "react-aria-components@^1.23.0",
      "cn@^0.2.4",
      "lucide-react",
    ],
    registryDependencies: ["primitive", "button", "progress-list"],
    files: [
      {
        path: "ui/preskok-ui/wizard.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tree",
    type: "registry:ui",
    description: "A tree component for hierarchical data display",
    dependencies: [
      "lucide-react",
      "react-aria-components@^1.23.0",
      "cn@^0.2.4",
    ],
    registryDependencies: ["checkbox", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/tree.tsx",
        type: "registry:ui",
      },
    ],
  },
  // ===== DATE & TIME COMPONENTS =====
  {
    name: "calendar",
    type: "registry:ui",
    description: "A calendar component with single and range selection support",
    dependencies: [
      "@internationalized/date",
      "lucide-react",
      "react-aria",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    registryDependencies: ["button", "select"],
    files: [
      {
        path: "ui/preskok-ui/calendar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "date-field",
    type: "registry:ui",
    description:
      "A date field component with input segments for date and time entry",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/date-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "date-picker",
    type: "registry:ui",
    description:
      "A date picker component with calendar popup for date selection",
    dependencies: [
      "@internationalized/date",
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    registryDependencies: [
      "button",
      "calendar",
      "popover",
      "primitive",
      "modal",
      "range-calendar",
      "date-field",
      "field",
      "input",
      "use-media-query",
    ],
    files: [
      {
        path: "ui/preskok-ui/date-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "date-range-picker",
    type: "registry:ui",
    description: "A date range picker component with calendar popup",
    dependencies: [
      "@internationalized/date",
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    registryDependencies: [
      "button",
      "date-picker",
      "field",
      "input",
      "date-field",
      "primitive",
    ],
    files: [
      {
        path: "ui/preskok-ui/date-range-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "range-calendar",
    type: "registry:ui",
    description: "A calendar component for selecting date ranges",
    dependencies: [
      "@internationalized/date",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    registryDependencies: ["calendar", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/range-calendar.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== ADVANCED FORM COMPONENTS =====
  {
    name: "editor",
    type: "registry:ui",
    description: "A minimal rich text editor built on Tiptap",
    dependencies: [
      "@tiptap/react",
      "@tiptap/extension-text-style",
      "@tiptap/extension-typography",
      "@tiptap/extensions",
      "@tiptap/starter-kit",
      "@tiptap/extension-color",
      "@tiptap/extension-horizontal-rule",
      "@tiptap/pm",
      "lucide-react",
    ],
    registryDependencies: [
      "button",
      "field",
      "input",
      "menu",
      "popover",
      "separator",
      "switch",
      "text-field",
      "toggle",
      "toggle-group",
      "tooltip",
      "utils",
    ],
    files: [
      {
        path: "ui/preskok-ui/editor/editor.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/utils.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/extensions/horizontal-rule.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/extensions/reset-marks-on-enter.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/extensions/unset-all-marks.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/extensions/color.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/types.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/styles/index.css",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/styles/partials/typography.css",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/styles/partials/placeholder.css",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/styles/partials/lists.css",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/section/three.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/section/two.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/section/four.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/section/one.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/section/five.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/toolbar-button.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/measured-container.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/link/link-edit-block.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/link/link-popover-block.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/link/link-edit-popover.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/toolbar-section.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/shortcut-key.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/components/bubble-menu/link-bubble-menu.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/hooks/use-throttle.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/hooks/use-container-size.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/hooks/use-editor-context.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/hooks/use-editor.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/editor/hooks/use-theme.ts",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tag-group",
    type: "registry:ui",
    description: "A tag group component for displaying and managing tags",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/tag-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "multi-select",
    type: "registry:ui",
    description: "A multiple select component with tag-based selection",
    dependencies: ["lucide-react", "react-aria-components"],
    registryDependencies: [
      "button",
      "field",
      "list-box",
      "popover",
      "search-field",
      "tag-group",
      "primitive",
    ],
    files: [
      {
        path: "ui/preskok-ui/multi-select.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tag-field",
    type: "registry:ui",
    description: "A tag input field for adding and removing tags",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["field", "tag-group", "text-field"],
    files: [
      {
        path: "ui/preskok-ui/tag-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "filter-bar",
    type: "registry:ui",
    description:
      "A toolbar of filter chips with operators, a searchable add menu and client-side matching",
    dependencies: [
      "@internationalized/date",
      "@internationalized/number",
      "lucide-react",
      "react-aria-components@^1.20.0",
      "cn@^0.2.4",
    ],
    registryDependencies: [
      "button",
      "calendar",
      "input",
      "keyboard",
      "list-box",
      "menu",
      "popover",
      "range-calendar",
      "search-field",
    ],
    files: [
      {
        path: "ui/preskok-ui/filter-bar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "token-field",
    type: "registry:ui",
    description: "A text field that supports editable inline tokens",
    dependencies: ["react-aria-components@^1.20.0"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/token-field.tsx",
        type: "registry:ui",
      },
    ],
  },

  {
    name: "toggle",
    type: "registry:ui",
    description: "A toggle button component with multiple variants",
    dependencies: ["react-aria-components", "cn@^0.2.4", "tailwind-variants"],
    files: [
      {
        path: "ui/preskok-ui/toggle.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toggle-group",
    type: "registry:ui",
    description: "A toggle group component for single or multiple selection",
    dependencies: ["react-aria-components", "cn@^0.2.4", "tailwind-variants"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/toggle-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "choice-box",
    type: "registry:ui",
    description: "A choice box component for selecting from a grid of options",
    dependencies: ["react-aria-components", "cn@^0.2.4", "tailwind-variants"],
    registryDependencies: ["checkbox", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/choice-box.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "carousel",
    type: "registry:ui",
    description: "A carousel component with navigation and pagination",
    dependencies: [
      // Exact pin: later v9 release candidates may break. Use ^9 once v9 is stable.
      "embla-carousel-react@9.0.0-rc04",
      "lucide-react",
      "cn@^0.2.4",
    ],
    registryDependencies: ["button", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/carousel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "lightbox",
    type: "registry:ui",
    description:
      "A fullscreen image viewer with zoom, swipe, captions and thumbnails",
    dependencies: [
      "@ramka/react@0.1.1",
      "lucide-react",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    files: [
      {
        path: "ui/preskok-ui/lightbox.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== MEDIA & BRAND COMPONENTS =====
  {
    name: "preskok-icon",
    type: "registry:ui",
    description: "The official Preskok brand icon component",
    files: [
      {
        path: "ui/preskok-ui/preskok-icon.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "preskok-auth-button",
    type: "registry:ui",
    description:
      "A branded authentication button component for Preskok integration",
    registryDependencies: ["button"],
    files: [
      {
        path: "ui/preskok-ui/preskok-auth-button.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== ADVANCED NAVIGATION & LAYOUT =====
  {
    name: "navbar",
    type: "registry:ui",
    description: "A comprehensive navigation bar with responsive design",
    dependencies: [
      "lucide-react",
      "motion",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    registryDependencies: [
      "button",
      "separator",
      "sheet",
      "use-media-query",
      "primitive",
    ],
    files: [
      {
        path: "ui/preskok-ui/navbar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sidebar",
    type: "registry:ui",
    description: "A composable, themeable, and customizable React Aria sidebar",
    dependencies: [
      "class-variance-authority",
      "cn@^0.2.4",
      "lucide-react",
      "react-aria-components",
    ],
    registryDependencies: [
      "button",
      "input",
      "separator",
      "sheet",
      "skeleton",
      "tooltip",
      "use-mobile",
    ],
    files: [
      {
        path: "ui/preskok-ui/sidebar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "pagination",
    type: "registry:ui",
    description: "A pagination component with page navigation controls",
    dependencies: ["cn@^0.2.4"],
    registryDependencies: ["button", "link"],
    files: [
      {
        path: "ui/preskok-ui/pagination.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toolbar",
    type: "registry:ui",
    description: "A toolbar component for grouping action buttons",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["separator", "toggle", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/toolbar.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== PROGRESS & FEEDBACK COMPONENTS =====
  {
    name: "meter",
    type: "registry:ui",
    description:
      "A meter component for displaying scalar values within a range",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/meter.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress-bar",
    type: "registry:ui",
    description: "A progress bar component for showing completion status",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/progress-bar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress-list",
    type: "registry:ui",
    description:
      "A read-only list of the steps in a multi-step process, showing which are done",
    dependencies: [
      "react-aria-components@^1.23.0",
      "cn@^0.2.4",
      "lucide-react",
    ],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/progress-list.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress-circle",
    type: "registry:ui",
    description: "A circular progress component for showing completion status",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/progress-circle.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tracker",
    type: "registry:ui",
    description:
      "A tracker component for visualizing data over time with tooltips",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["tooltip"],
    files: [
      {
        path: "ui/preskok-ui/tracker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "toast",
    type: "registry:ui",
    description: "A toast notification component using Sonner",
    dependencies: ["sonner"],
    files: [
      {
        path: "ui/preskok-ui/toast.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== CHART COMPONENTS =====
  {
    name: "chart",
    type: "registry:ui",
    description:
      "Chart foundations, legend, tooltip, and utilities built on TanStack Charts",
    dependencies: [
      "@tanstack/charts@1.0.0",
      "d3-shape@3.2.0",
      "react-aria-components",
      "cn@^0.2.4",
    ],
    devDependencies: ["@types/d3-shape@3.1.8"],
    files: [
      {
        path: "ui/preskok-ui/chart.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/chart-core.ts",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "area-chart",
    type: "registry:ui",
    description: "An area chart with gradient fills, stacking, and animation",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/area-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "bar-chart",
    type: "registry:ui",
    description: "A bar chart with stacking and percentage options",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/bar-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "line-chart",
    type: "registry:ui",
    description: "A line chart with multiple series",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/line-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "pie-chart",
    type: "registry:ui",
    description: "A pie and donut chart with a selectable center label",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/pie-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radial-chart",
    type: "registry:ui",
    description: "A concentric radial bar chart",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/radial-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radar-chart",
    type: "registry:ui",
    description: "A radar chart for single and comparative profiles",
    registryDependencies: ["chart"],
    files: [
      {
        path: "ui/preskok-ui/radar-chart.tsx",
        type: "registry:ui",
      },
    ],
  },

  // Deprecated Recharts charts, kept for existing installs.
  {
    name: "recharts-chart",
    type: "registry:ui",
    description: "Deprecated: Recharts chart helpers. Use chart instead.",
    dependencies: ["react-aria-components", "recharts", "cn@^0.2.4"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/recharts-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "recharts-area-chart",
    type: "registry:ui",
    description: "Deprecated: Recharts area chart. Use area-chart instead.",
    dependencies: ["recharts", "cn@^0.2.4"],
    registryDependencies: ["recharts-chart"],
    files: [
      {
        path: "ui/preskok-ui/recharts-area-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "recharts-bar-chart",
    type: "registry:ui",
    description: "Deprecated: Recharts bar chart. Use bar-chart instead.",
    dependencies: ["recharts", "cn@^0.2.4"],
    registryDependencies: ["recharts-chart"],
    files: [
      {
        path: "ui/preskok-ui/recharts-bar-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "recharts-line-chart",
    type: "registry:ui",
    description: "Deprecated: Recharts line chart. Use line-chart instead.",
    dependencies: ["recharts", "cn@^0.2.4"],
    registryDependencies: ["recharts-chart"],
    files: [
      {
        path: "ui/preskok-ui/recharts-line-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "recharts-pie-chart",
    type: "registry:ui",
    description: "Deprecated: Recharts pie chart. Use pie-chart instead.",
    dependencies: ["recharts", "cn@^0.2.4"],
    registryDependencies: ["recharts-chart"],
    files: [
      {
        path: "ui/preskok-ui/recharts-pie-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "bar-list",
    type: "registry:ui",
    description: "A horizontal bar list component for displaying ranked data",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/bar-list.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== COLOR COMPONENTS =====
  {
    name: "color-area",
    type: "registry:ui",
    description: "A color area component for 2D color selection",
    dependencies: ["react-aria-components"],
    registryDependencies: ["color-thumb", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/color-area.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-field",
    type: "registry:ui",
    description: "A color input field with hex color validation",
    dependencies: ["react-aria-components"],
    registryDependencies: ["field", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/color-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-slider",
    type: "registry:ui",
    description:
      "A color slider component for single-dimension color adjustment",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["color-thumb", "field"],
    files: [
      {
        path: "ui/preskok-ui/color-slider.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-swatch",
    type: "registry:ui",
    description: "A color swatch component for displaying colors",
    dependencies: ["react-aria-components"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/color-swatch.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-swatch-picker",
    type: "registry:ui",
    description: "A color swatch picker for selecting from predefined colors",
    dependencies: ["react-aria-components"],
    registryDependencies: ["primitive"],
    files: [
      {
        path: "ui/preskok-ui/color-swatch-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-thumb",
    type: "registry:ui",
    description: "A color thumb component for color slider controls",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/color-thumb.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-wheel",
    type: "registry:ui",
    description: "A color wheel component for hue selection",
    dependencies: ["react-aria-components"],
    registryDependencies: ["color-thumb"],
    files: [
      {
        path: "ui/preskok-ui/color-wheel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "color-picker",
    type: "registry:ui",
    description: "A comprehensive color picker with multiple input methods",
    dependencies: [
      "lucide-react",
      "react-aria-components",
      "react-stately",
      "cn@^0.2.4",
    ],
    registryDependencies: [
      "button",
      "color-area",
      "color-field",
      "color-slider",
      "color-swatch",
      "field",
      "popover",
    ],
    files: [
      {
        path: "ui/preskok-ui/color-picker.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== FILE & MEDIA COMPONENTS =====
  {
    name: "drop-zone",
    type: "registry:ui",
    description: "A drop zone component for file uploads",
    dependencies: ["react-aria-components", "cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/drop-zone.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "file-trigger",
    type: "registry:ui",
    description: "A file input trigger component with button styling",
    dependencies: [
      "lucide-react",
      "react-aria-components",
      "tailwind-variants",
    ],
    registryDependencies: ["button", "loader"],
    files: [
      {
        path: "ui/preskok-ui/file-trigger.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "scroll-area",
    type: "registry:ui",
    description: "A scroll area component with custom scrollbars",
    dependencies: ["cn@^0.2.4"],
    files: [
      {
        path: "ui/preskok-ui/scroll-area.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "show-more",
    type: "registry:ui",
    description: "A show more/less component for collapsible content",
    dependencies: ["react-aria-components", "tailwind-variants"],
    registryDependencies: ["button"],
    files: [
      {
        path: "ui/preskok-ui/show-more.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== ADVANCED MENU COMPONENTS =====
  {
    name: "command",
    type: "registry:ui",
    description: "A command palette component for searchable command lists",
    dependencies: ["cmdk", "lucide-react"],
    registryDependencies: ["modal", "utils"],
    files: [
      {
        path: "ui/preskok-ui/command.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "command-menu",
    type: "registry:ui",
    description: "A command menu component with search and keyboard navigation",
    dependencies: ["lucide-react", "react-aria-components", "cn@^0.2.4"],
    registryDependencies: ["dropdown", "loader", "menu", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/command-menu.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== TABLE COMPONENT =====
  {
    name: "table",
    type: "registry:ui",
    description:
      "A comprehensive table component with sorting, resizing, and selection",
    dependencies: [
      "lucide-react",
      "react-aria-components@^1.23.0",
      "cn@^0.2.4",
    ],
    registryDependencies: ["checkbox", "primitive"],
    files: [
      {
        path: "ui/preskok-ui/table.tsx",
        type: "registry:ui",
      },
    ],
  },

  // ===== NUMBER FORMAT COMPONENTS (Updated) =====
  {
    name: "number-format",
    type: "registry:ui",
    description:
      "A number format component that allows you to format numbers in a variety of ways",
    dependencies: ["react-number-format"],
    registryDependencies: ["create-ctx", "locale-context"],
    files: [
      {
        path: "ui/preskok-ui/number-format/number-format.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/number-format/number-format-context.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/number-format/number-format-helpers.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/number-format/currency-helpers.ts",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "locale-context",
    type: "registry:ui",
    description: "Locale context provider for internationalization support",
    dependencies: ["react-number-format"],
    registryDependencies: ["create-ctx"],
    files: [
      {
        path: "ui/preskok-ui/locale-context/locale-context.tsx",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/locale-context/locale-helpers.ts",
        type: "registry:ui",
      },
      {
        path: "ui/preskok-ui/number-format/currency-helpers.ts",
        type: "registry:ui",
      },
    ],
  },
]
