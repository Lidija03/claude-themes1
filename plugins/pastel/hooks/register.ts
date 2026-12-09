import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Pastel: Soft pinks, lavender and mint. Sweet and gentle.
const { theme, problems } = makeColors({
  "label": "Pastel",
  "only": "light",
  "roles": {
    "accent": "#e0679c",
    "danger": "#d0475f",
    "success": "#4f9f7f",
    "warning": "#c78a2c",
    "pro": "#9a72c9"
  },
  "light": {
    "gray": {
      "anchors": {
        "surface-0": "#fbe3ee",
        "surface-1": "#fdeef5",
        "surface-2": "#fff7fb",
        "surface-3": "#fff7fb",
        "text-primary": "#4a3555",
        "text-secondary": "#6b5577",
        "text-muted": "#86708f"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"angle":160,"stops":["#fff5fa","#f3ecff","#e9fbf3"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "sans"
      ],
      "color": "#4a3555"
    },
    "Heading": {
      "fontFamily": [
        "sans"
      ],
      "fontWeight": "semibold",
      "color": "#4a3555"
    },
    "UserMessage": {
      "color": "#ffffff",
      "backgroundColor": "#f49ac1",
      "radius": 18,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#4a3555",
      "backgroundColor": "#fff7fb",
      "borderColor": "#f3d3e4",
      "borderWidth": 1,
      "radius": 12,
      "padding": 14
    },
    "ToolUse": {
      "color": "#6b5577",
      "backgroundColor": "#fdeef5",
      "borderColor": "#f3d3e4",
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
