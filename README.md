# ntrello

A command-line interface for managing Trello boards and cards.

## Configuration

Create a `.env` file in the project root with the following variables:

```env
TRELLO_API_ADDRESS=https://api.trello.com
TRELLO_API_KEY=your_api_key_here
TRELLO_TOKEN=your_token_here
```

To get your credentials:
1. **API Key** — go to `https://trello.com/power-ups/admin`, create a new Power-Up for your workspace, and copy the API key from its settings.
2. **Token** — visit `https://trello.com/1/authorize?expiration=never&scope=read,write&response_type=token&key=YOUR_API_KEY` (replace `YOUR_API_KEY` with the key from step 1) and approve access.

## Installation

```bash
npm install
npm run build
npm link        # makes the `ntrello` command available globally
```

## Usage

```
ntrello <command> <subcommand> [arguments]
```

Run `ntrello --help` or `ntrello <command> --help` at any time for documentation.

---

### Boards

#### List all boards
```bash
ntrello boards list
```
Output: `<id>  <name>  (<shortLink>)`

#### List lists in a board
```bash
ntrello boards lists <boardId>
```
Output: `<id>  <name>`

#### List cards in a board
```bash
ntrello boards cards <boardId>
```
Output: `<id>  <name>  [list: <listId>]`

#### List labels in a board
```bash
ntrello boards labels <boardId>
```
Output: `<id>  <name>  [<color>]`

---

### Cards

#### Get card details
```bash
ntrello cards get <cardId>
```
Output:
```
ID:    <id>
Name:  <name>
List:  <listId>
Board: <boardId>
Desc:  <description>
Labels: <name> (<color>), ...
```

#### Add a label to a card
```bash
ntrello cards add-label <cardId> <labelId>
```

#### Update card description
```bash
ntrello cards update-desc <cardId> "<description>"
```

#### List attachments on a card
```bash
ntrello cards attachments <cardId>
```
Output: `<id>  <name>  [<mimeType>]  <url>`

#### Download an attachment
```bash
ntrello cards download-attachment <cardId> <attachmentId> [destDir]
```
`destDir` defaults to the current working directory.

---

## Claude Skill

This project ships a Claude Code skill under [skills/trello/](skills/trello/) that lets Claude use the `ntrello` CLI on your behalf — navigating boards, finding cards, updating descriptions, and more.

### Linking the skill to Claude

Run this once after cloning the repo (replace the path if you cloned elsewhere):

```bash
ln -s "$(pwd)/skills/trello" ~/.claude/skills/trello
```

That's it. The skill will be available in all future Claude Code sessions as `/trello`.

> **To remove the skill:** `rm ~/.claude/skills/trello`

---

## Development

```bash
npm run dev     # run with ts-node (no build required)
npm test        # run tests
npm run build   # compile to dist/
```

## License

MIT
