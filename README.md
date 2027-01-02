# ha-borrow-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-borrow-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-borrow-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-borrow-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-borrow-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-borrow-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-borrow-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-borrow-card)](https://github.com/juju35/ha-borrow-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-borrow-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/images/icon.svg" alt="Borrow Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-borrow-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Lovelace card to track tools, books and items lent to or borrowed from neighbours, with gentle return reminders.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-borrow-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Loans | `custom:borrow-card` | The illustrated header, then one of three layouts: `list`, `split`, `calendar` |
| Loans Mini | `custom:borrow-mini-card` | The header alone; a button unfolds the full card |

## Features

- **Overdue first in the header**: red when a loan is late, amber when one is due within 3 days
- **Returned in one tap**, kept in a to-do list of Home Assistant: every screen sees it, and it survives a restart
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- **A header that follows the loans**: the three most urgent ones wait by the front door, each with a label of the colour of its due date
- No external dependency: the scenes and the icons are drawn in SVG

### Loans

- **List (`list`)**: Every loan under way, with filters for what is lent and what is borrowed, and the returned ones folded below.
- **Lent and borrowed (`split`)**: Two columns: what left the house, and what has to go back.
- **Due dates (`calendar`)**: The same loans, the most urgent first.

### Loans Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| [To-do list](https://www.home-assistant.io/integrations/todo/) (any `todo` entity, such as [Local to-do](https://www.home-assistant.io/integrations/local_todo/)) | The loans marked as returned: an item of the same name, completed |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: the loans are written in the options. A to-do list is needed only for the **Return** button.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-borrow-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-borrow-card` — Category: **Dashboard** (Lovelace)
3. Open **Loans and Returns Card** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `borrow-card.js` (and `borrow-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-borrow-card/releases).
2. Copy the files into `/config/www/community/ha-borrow-card/`.
3. Add `/local/community/ha-borrow-card/borrow-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:borrow-card
```

### Full example

```yaml
type: custom:borrow-card
layout: list
todo_entity: todo.loans
items:
  - name: Torque wrench
    person: Alex
    direction: lent
    due: "2027-01-10"
  - name: Camping stove
    person: Sam
    direction: borrowed
    due: "2027-01-05"
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Loans & Returns` | Title of the card |
| `layout` | both | `list` | `list`, `split` or `calendar` |
| `todo_entity` | both | — | The to-do list that keeps what is returned. Without it, no **Return** button. For duplicate labels, assign a unique `id` to each entry. The card uses it as the to-do item name. Without one, the key depends on the entry’s position. |
| `show_returned` | both | `true` | The returned loans, folded under the list |
| `items` | both | — | **YAML only.** The loans (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a loan (`items`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Name of the item, also the name of its item in the to-do list |
| `person` | — | Who has it, or who it belongs to |
| `direction` | `lent` | `lent` or `borrowed` |
| `due` | — | Return date, `YYYY-MM-DD` |
| `photo` | — | Address of a picture, such as `/local/loans/wrench.jpg` |
| `returned` | `false` | Already returned, whatever the to-do list says |

## Screenshots

### Loans

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/list.png" alt="Loans, list, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/list-dark.png" alt="Loans, list, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/split.png" alt="Loans, lent and borrowed, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/split-dark.png" alt="Loans, lent and borrowed, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/calendar.png" alt="Loans, due dates, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/calendar-dark.png" alt="Loans, due dates, dark" width="380"> |

### Loans Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/mini.png" alt="Loans Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/screenshots/mini-dark.png" alt="Loans Mini, dark" width="380"> |

## How it works

Dates are counted in calendar days of your own time zone: a loan due today is never late. **Return** adds the item to the to-do list if it is not there, then completes it; reopen it in the list to get the loan back.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-borrow-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The card follows Home Assistant's language across 22 languages:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-borrow-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
