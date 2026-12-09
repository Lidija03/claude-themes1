import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Retro Terminal: Green glow on black, like an old computer.
const { theme, problems } = makeColors({
  "label": "Retro Terminal",
  "only": "dark",
  "roles": {
    "accent": "#39ff6a",
    "danger": "#ff5a4a",
    "success": "#7dff9a",
    "warning": "#e6d84a",
    "pro": "#4ad6e6"
  },
  "dark": {
    "gray": {
      "anchors": {
        "surface-0": "#050805",
        "surface-1": "#081008",
        "surface-2": "#0b140b",
        "surface-3": "#0f1a0f",
        "text-primary": "#39ff6a",
        "text-secondary": "#2fd659",
        "text-muted": "#22a845"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"color":"#050805"},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "mono"
      ],
      "color": "#39ff6a"
    },
    "Heading": {
      "fontFamily": [
        "mono"
      ],
      "fontWeight": "semibold",
      "color": "#39ff6a"
    },
    "UserMessage": {
      "color": "#7dff9a",
      "backgroundColor": "#0f2a14",
      "radius": 2,
      "paddingX": 14,
      "paddingY": 10,
      "borderColor": "#39ff6a",
      "borderWidth": 1
    },
    "AssistantMessage": {
      "color": "#39ff6a",
      "backgroundColor": "#081008",
      "borderColor": "#1b3b1f",
      "borderWidth": 1,
      "radius": 2,
      "padding": 14
    },
    "ToolUse": {
      "color": "#2fd659",
      "backgroundColor": "#081008",
      "borderColor": "#1b3b1f",
      "borderWidth": 1,
      "radius": 2,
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
