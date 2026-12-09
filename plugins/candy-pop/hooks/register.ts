import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Candy Pop: Bright, loud and fun. Bubblegum and lemon.
const { theme, problems } = makeColors({
  "label": "Candy Pop",
  "only": "light",
  "roles": {
    "accent": "#e8188a",
    "danger": "#d6223b",
    "success": "#1f9e5a",
    "warning": "#c78400",
    "pro": "#0094a8"
  },
  "light": {
    "gray": {
      "anchors": {
        "surface-0": "#ffe9f6",
        "surface-1": "#fff3d1",
        "surface-2": "#fffbe0",
        "surface-3": "#fffbe0",
        "text-primary": "#2b1a4a",
        "text-secondary": "#4a3070",
        "text-muted": "#6e4a96"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"angle":135,"stops":["#fff3a8","#ffd1ec","#c8f4ff"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "sans"
      ],
      "color": "#2b1a4a"
    },
    "Heading": {
      "fontFamily": [
        "sans"
      ],
      "fontWeight": "semibold",
      "color": "#2b1a4a"
    },
    "UserMessage": {
      "color": "#ffffff",
      "backgroundColor": "#ff2e9a",
      "radius": 22,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#2b1a4a",
      "backgroundColor": "#fffbe0",
      "borderColor": "#ffc2e6",
      "borderWidth": 1,
      "radius": 12,
      "padding": 14
    },
    "ToolUse": {
      "color": "#4a3070",
      "backgroundColor": "#fff3d1",
      "borderColor": "#ffc2e6",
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
