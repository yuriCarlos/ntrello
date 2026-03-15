---
name: trello
description: Use the ntrello CLI to manage Trello boards, lists, and cards from the command line. Trigger when the user asks to view, update, or interact with Trello boards or cards.
argument-hint: [what you want to do in Trello]
---

You have access to the `ntrello` CLI. Use it to fulfill any Trello-related request from the user.

All commands follow the pattern:
```
ntrello <command> <subcommand> [arguments]
```

---

## Boards

**List all boards**
```bash
ntrello boards list
```
Output: `<id>  <name>  (<shortLink>)`

**List all lists in a board**
```bash
ntrello boards lists <boardId>
```
Output: `<id>  <name>`

**List all cards in a board**
```bash
ntrello boards cards <boardId>
```
Output: `<id>  <name>  [list: <listId>]`

**List all labels in a board**
```bash
ntrello boards labels <boardId>
```
Output: `<id>  <name>  [<color>]`

---

## Cards

**Get full details of a card**
```bash
ntrello cards get <cardId>
```
Output includes: ID, Name, List, Board, Description, Labels.

**Add a label to a card**
```bash
ntrello cards add-label <cardId> <labelId>
```

**Update a card's description**
```bash
ntrello cards update-desc <cardId> "<description>"
```

**List attachments on a card**
```bash
ntrello cards attachments <cardId>
```
Output: `<id>  <name>  [<mimeType>]  <url>`

**Download an attachment**
```bash
ntrello cards download-attachment <cardId> <attachmentId> [destDir]
```
`destDir` defaults to the current working directory.

---

## How to approach a user request

1. If the user refers to a board, list, or card by name (not ID), first run `ntrello boards list` to find the right board, then drill down with `ntrello boards lists <boardId>` or `ntrello boards cards <boardId>` to resolve the name to an ID.
2. Chain commands as needed — there is no single command that does everything. Navigate the hierarchy: board → list → card.
3. When showing results to the user, present them in a readable way — do not just dump raw output. Summarize, format as a table, or highlight the relevant parts.
4. If an operation requires a confirmation (e.g., updating a card description), show the user what you are about to do and ask before executing a mutating command.
