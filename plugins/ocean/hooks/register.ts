import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ocean: Teal and sea blue. Fresh like a beach morning.
const { theme, problems } = makeColors({
  "label": "Ocean",
  "only": "light",
  "roles": {
    "accent": "#0f8fa3",
    "danger": "#c8414b",
    "success": "#2f9467",
    "warning": "#b98216",
    "pro": "#1e6fd9"
  },
  "light": {
    "gray": {
      "anchors": {
        "surface-0": "#d6f1f5",
        "surface-1": "#e4f6f9",
        "surface-2": "#f2fbfc",
        "surface-3": "#f2fbfc",
        "text-primary": "#0d3b4c",
        "text-secondary": "#235566",
        "text-muted": "#3f7080"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"angle":180,"stops":["#eef9fb","#cdeef3","#a9dfe8"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "sans"
      ],
      "color": "#0d3b4c"
    },
    "Heading": {
      "fontFamily": [
        "sans"
      ],
      "fontWeight": "semibold",
      "color": "#0d3b4c"
    },
    "UserMessage": {
      "color": "#ffffff",
      "backgroundColor": "#0f9fb5",
      "radius": 14,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#0d3b4c",
      "backgroundColor": "#f2fbfc",
      "borderColor": "#b9e3ea",
      "borderWidth": 1,
      "radius": 12,
      "padding": 14
    },
    "ToolUse": {
      "color": "#235566",
      "backgroundColor": "#e4f6f9",
      "borderColor": "#b9e3ea",
      "borderWidth": 1,
      "radius": 8,
      "paddingX": 8
    }
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })
}
