import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sunset: Warm coral, orange and gold. Golden hour all day.
const { theme, problems } = makeColors({
  "label": "Sunset",
  "only": "light",
  "roles": {
    "accent": "#e8553a",
    "danger": "#c9302c",
    "success": "#5c8f3a",
    "warning": "#c98a00",
    "pro": "#b5508f"
  },
  "light": {
    "gray": {
      "anchors": {
        "surface-0": "#ffe1c7",
        "surface-1": "#ffebd9",
        "surface-2": "#fff6ee",
        "surface-3": "#fff6ee",
        "text-primary": "#4a2014",
        "text-secondary": "#6e3a26",
        "text-muted": "#8a4f35"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"angle":180,"stops":["#ffe9d6","#ffd3b8","#ffc2a8"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "sans"
      ],
      "color": "#4a2014"
    },
    "Heading": {
      "fontFamily": [
        "sans"
      ],
      "fontWeight": "semibold",
      "color": "#4a2014"
    },
    "UserMessage": {
      "color": "#ffffff",
      "backgroundColor": "#ff6b4a",
      "radius": 16,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#4a2014",
      "backgroundColor": "#fff6ee",
      "borderColor": "#ffd0aa",
      "borderWidth": 1,
      "radius": 12,
      "padding": 14
    },
    "ToolUse": {
      "color": "#6e3a26",
      "backgroundColor": "#ffebd9",
      "borderColor": "#ffd0aa",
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
