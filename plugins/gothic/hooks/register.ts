import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gothic: Black, blood red and silver. Dramatic and moody.
const { theme, problems } = makeColors({
  "label": "Gothic",
  "only": "dark",
  "roles": {
    "accent": "#9e1b32",
    "danger": "#c4283f",
    "success": "#6f8f5a",
    "warning": "#b08a3e",
    "pro": "#8a6fa8"
  },
  "dark": {
    "gray": {
      "anchors": {
        "surface-0": "#0c0a0b",
        "surface-1": "#130f11",
        "surface-2": "#171214",
        "surface-3": "#1d171a",
        "text-primary": "#d9d4d6",
        "text-secondary": "#b5adb1",
        "text-muted": "#8d8287"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"shape":"radial","stops":["#1c0d12","#120b0e","#0c0a0b"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "serif"
      ],
      "color": "#d9d4d6"
    },
    "Heading": {
      "fontFamily": [
        "serif"
      ],
      "fontWeight": "semibold",
      "color": "#c9c9d1",
      "letterSpacing": 1.5
    },
    "UserMessage": {
      "color": "#f5e9ec",
      "backgroundColor": "#3a0d18",
      "radius": 4,
      "paddingX": 14,
      "paddingY": 10,
      "borderColor": "#9e1b32",
      "borderWidth": 1
    },
    "AssistantMessage": {
      "color": "#d9d4d6",
      "backgroundColor": "#171214",
      "borderColor": "#2d2226",
      "borderWidth": 1,
      "radius": 4,
      "padding": 14
    },
    "ToolUse": {
      "color": "#b5adb1",
      "backgroundColor": "#130f11",
      "borderColor": "#2d2226",
      "borderWidth": 1,
      "radius": 4,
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
