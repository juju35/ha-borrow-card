<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-borrow-card/main/images/icon.svg" alt="Loans and Returns Card" width="128" height="128">
</p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-borrow-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<h1 align="center">Loans and Returns Card</h1>

<p align="center">
  Lovelace card for loans in Home Assistant: items lent and borrowed, with a photo, a name and a return reminder.
</p>

<p align="center">
  <a href="https://github.com/juju35/ha-borrow-card/releases"><img src="https://img.shields.io/github/v/release/juju35/ha-borrow-card?style=flat-square" alt="Release"></a>
  <a href="https://github.com/juju35/ha-borrow-card/blob/main/LICENSE"><img src="https://img.shields.io/github/license/juju35/ha-borrow-card?style=flat-square" alt="License"></a>
  <a href="https://github.com/juju35/ha-borrow-card/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-borrow-card/validate.yml?branch=main&label=validate&style=flat-square" alt="Validate"></a>
  <a href="https://github.com/juju35/ha-borrow-card/actions/workflows/hacs.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-borrow-card/hacs.yml?branch=main&label=Marketplace&style=flat-square" alt="Marketplace"></a>
  <a href="https://buymeacoffee.com/julienstep9"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=flat-square&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee"></a>
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-borrow-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>
</p>

| Card | Type | What it shows |
|---|---|---|
| Loans and Returns | `custom:borrow-card` | Full loans card with 3 layouts (`list`, `split`, `calendar`), direction filters, photos and return reminders |
| Loans and Returns Mini | `custom:borrow-mini-card` | Compact 90 px illustrated header with status pill and detail button to open the full card |

## Features

### List (`layout: list`)
- Filter active items (`All`, `Lent`, `Borrowed`), mark items returned and unfold returned history.

### Lent vs Borrowed (`layout: split`)
- Two-column comparison separating lent items from borrowed items.

### Due dates (`layout: calendar`)
- Chronological order highlighting items due soon or overdue.

### Mini card (`custom:borrow-mini-card`)
- Compact 90 px illustrated banner stopping on the ground bar, with a top-right detail button (`mdi:arrow-expand` / `mdi:arrow-collapse`).

## Prerequisites

- Home Assistant `2024.8.0` or newer.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-borrow-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:
1. Open **Settings → Marketplace** in Home Assistant.
2. Open the top-right menu → **Custom repositories**.
3. Add `https://github.com/juju35/ha-borrow-card` as **Dashboard** (`plugin`).
4. Search for **Loans and Returns Card**, click **Install** and restart Home Assistant.

### Manual

1. Download `borrow-card.js` (and `borrow-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-borrow-card/releases).
2. Copy the files into `/config/www/community/ha-borrow-card/`.
3. Add `/local/community/ha-borrow-card/borrow-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both `custom:borrow-card` and `custom:borrow-mini-card` include a full visual editor. The `items` list is configured in YAML only.

### YAML example

```yaml
type: custom:borrow-card
layout: list
items:
  - name: Torque wrench
    person: Alex
    direction: lent
    due: "2027-01-10"
```

### Options

| Option | Type | Default | Editor | Description |
|---|---|---|---|---|
| `title` | string | Auto | both | Custom header title |
| `layout` | string | `list` | both | Card layout: `list`, `split` or `calendar` |
| `illustration` | boolean | `true` | both | Show the 90 px illustrated header |
| `illustration_theme` | string | `auto` | both | `auto` (follows HA theme), `day` or `night` |
| `show_returned` | boolean | `true` | both | Show foldable returned items |
| `zoom` | boolean | `true` | mini | Show the detail button on `custom:borrow-mini-card` |
| `items` | list | — | YAML only | Loan items (`name`, `person`, `direction`, `due`, `photo`, `returned`) |

## Screenshots

| Light | Dark |
|---|---|
| <img src="screenshots/list.png" alt="List layout (light)" width="380"> | <img src="screenshots/list-dark.png" alt="List layout (dark)" width="380"> |
| <img src="screenshots/split.png" alt="Split layout (light)" width="380"> | <img src="screenshots/split-dark.png" alt="Split layout (dark)" width="380"> |
| <img src="screenshots/calendar.png" alt="Calendar layout (light)" width="380"> | <img src="screenshots/calendar-dark.png" alt="Calendar layout (dark)" width="380"> |
| <img src="screenshots/mini.png" alt="Mini card (light)" width="380"> | <img src="screenshots/mini-dark.png" alt="Mini card (dark)" width="380"> |

## How it works

Each item tracks direction (`lent` or `borrowed`), borrower/lender name, optional photo and due date, flagging overdue and soon-due items across 3 layouts.

## Development

```bash
npm install
npm run check
npm test
```

### Releasing

1. Update the version in `package.json`, run `npm install` and add `## X.Y.Z - YYYY-MM-DD` to `CHANGELOG.md`.
2. Merge the bump PR into `main` and run **Release** manually.

## Translations

The card follows Home Assistant's language across 22 languages:

| Language | Code |
|---|---|
| French | `fr` |
| English | `en` |
| German | `de` |
| Spanish | `es` |
| Italian | `it` |
| Dutch | `nl` |
| Portuguese | `pt` |
| Polish | `pl` |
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

## License

[MIT](https://github.com/juju35/ha-borrow-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
