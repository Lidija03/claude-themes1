import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Midnight: Deep navy with glowing violet. Calm for late nights.
const { theme, problems } = makeColors({
  "label": "Midnight",
  "only": "dark",
  "roles": {
    "accent": "#8b6cff",
    "danger": "#ff6b8b",
    "success": "#5fd3a0",
    "warning": "#f0b860",
    "pro": "#7ad7ff"
  },
  "dark": {
    "gray": {
      "anchors": {
        "surface-0": "#0e1330",
        "surface-1": "#131a3d",
        "surface-2": "#171f48",
        "surface-3": "#1c2552",
        "text-primary": "#dfe3ff",
        "text-secondary": "#b6bce6",
        "text-muted": "#8a92c9"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"shape":"radial","stops":["#1d2160","#121741","#0b0f28"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "sans"
      ],
      "color": "#dfe3ff"
    },
    "Heading": {
      "fontFamily": [
        "sans"
      ],
      "fontWeight": "semibold",
      "color": "#dfe3ff"
    },
    "UserMessage": {
      "color": "#ffffff",
      "backgroundColor": "#5b3fd6",
      "radius": 14,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#dfe3ff",
      "backgroundColor": "#151b42",
      "borderColor": "#252d63",
      "borderWidth": 1,
      "radius": 12,
      "padding": 14
    },
    "ToolUse": {
      "color": "#b6bce6",
      "backgroundColor": "#131a3d",
      "borderColor": "#252d63",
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
