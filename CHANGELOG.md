# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- Two loans of the same name are returned one by one. Give each its own `id`
- No button while the to-do list does not answer, and removing the list clears what it had returned

## 1.1.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Loans card (`custom:borrow-card`)** with three layouts: list (`list`), lent and borrowed (`split`), due dates (`calendar`).
- **Loans Mini card (`custom:borrow-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **Overdue first in the header**: red when a loan is late, amber when one is due within 3 days.
- **Returned in one tap**, kept in a to-do list of Home Assistant: every screen sees it, and it survives a restart.
- **Visual editor** for both cards, light and dark themes, 22 languages.
- **A header that follows the loans**: the three most urgent ones wait by the front door, each with a label of the colour of its due date.
