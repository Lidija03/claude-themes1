import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Forest: Mossy greens and bark browns. Cozy cabin energy.
const { theme, problems } = makeColors({
  "label": "Forest",
  "only": "dark",
  "roles": {
    "accent": "#7fae5c",
    "danger": "#d9694f",
    "success": "#8fc46a",
    "warning": "#d8b37a",
    "pro": "#a98fc9"
  },
  "dark": {
    "gray": {
      "anchors": {
        "surface-0": "#1a251c",
        "surface-1": "#1f2c21",
        "surface-2": "#243327",
        "surface-3": "#293a2c",
        "text-primary": "#e7ead9",
        "text-secondary": "#c7cfb8",
        "text-muted": "#9fb194"
      }
    }
  }
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: {"gradient":{"angle":180,"stops":["#22332a","#1a251c","#16201a"]}},
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    "Text": {
      "fontFamily": [
        "serif"
      ],
      "color": "#e7ead9"
    },
    "Heading": {
      "fontFamily": [
        "serif"
      ],
      "fontWeight": "semibold",
      "color": "#e7ead9"
    },
    "UserMessage": {
      "color": "#f2f4e6",
      "backgroundColor": "#3f5a2e",
      "radius": 10,
      "paddingX": 14,
      "paddingY": 10
    },
    "AssistantMessage": {
      "color": "#e7ead9",
      "backgroundColor": "#243327",
      "borderColor": "#35493a",
      "borderWidth": 1,
      "radius": 10,
      "padding": 14
    },
    "ToolUse": {
      "color": "#c7cfb8",
      "backgroundColor": "#1f2c21",
      "borderColor": "#35493a",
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
