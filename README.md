# ntrello

A command-line interface for managing Trello boards and cards.

## Configuration

Create a `.env` file in the project root with the following variables:

```env
TRELLO_API_ADDRESS=https://api.ntrello.com
TRELLO_API_KEY=your_api_key_here
TRELLO_TOKEN=your_token_here
```

To get your credentials:
1. **API Key** — go to https://ntrello.com/power-ups/admin and create (or select) a Power-Up to find your API key.
2. **Token** — visit `https://ntrello.com/1/authorize?expiration=never&scope=read,write&response_type=token&key=YOUR_API_KEY` (replace `YOUR_API_KEY`) and approve access.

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

## Development

```bash
npm run dev     # run with ts-node (no build required)
npm test        # run tests
npm run build   # compile to dist/
```

## License

MIT
