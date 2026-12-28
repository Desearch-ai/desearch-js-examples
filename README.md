# Desearch JavaScript examples

Use the [Search API example](search.js) to find web pages and print matching passages. The [X Search example](basicTwitterSearch.js) finds posts by keyword and language.

## Setup

Use the Node.js version in [`.nvmrc`](.nvmrc). From the root of this repository, install the locked dependencies.

```sh
npm ci
```

Set `DESEARCH_API_KEY` in your shell. Keep your key out of the source files. In Bash or Zsh, enter it at the hidden prompt.

```sh
printf 'Desearch API key: ' && read -rs DESEARCH_API_KEY && export DESEARCH_API_KEY && printf '\n'
```

## Search API

Each command sends a live request and prints JSON. Change the `query` in the linked file to try your own search.

| Command | Example |
| --- | --- |
| `npm run search` | [Find pages about solar eclipses](search.js) and print titles, URLs and matching passages. |
| `npm run webLinksSearch` | [Get just the URLs](webLinksSearch.js) by turning off highlights and selecting each result's URL. |
| `npm run basicWebSearch` | [Limit results to NASA](basicWebSearch.js) with `include_domains`. |

## X Search

| Command | Example |
| --- | --- |
| `npm run basicTwitterSearch` | [Find top posts in English](basicTwitterSearch.js) about space exploration. |
| `npm run twitterLinksSearch` | [List URLs of recent posts](twitterLinksSearch.js) about astronomy. |
| `npm run twitterByUrls` | [Look up posts by URL](twitterByUrls.js). |
| `npm run twitterById` | [Look up a post by ID](twitterById.js). |

The lookup examples use a [public NASA post](https://x.com/NASA/status/2136484613333627248). To try another post, replace the URL or the quoted ID in the corresponding file.

## License

MIT

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.
