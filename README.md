# AI Knowledge Engineering Lab

An English-first learning and engineering hub for AI knowledge systems. The site uses Docusaurus for its authored content and GTranslate for on-page language translation.

## Requirements

- Node.js 20 or later
- npm 10 or later

## Install and run locally

```bash
npm install
npm start
```

## Build

```bash
npm run build
npm run serve
```

## Language strategy

- English is the only authored content language and the only Docusaurus locale.
- GTranslate provides visitor-facing machine translation, including Simplified Chinese.
- Do not create a second set of translated Markdown files or an `i18n/zh-CN` directory.
- The GTranslate widget loads from its hosted CDN, so the language switcher requires an internet connection.

## Configure before publishing

Update the following values in `docusaurus.config.ts`:

- `url`
- `baseUrl`
- `organizationName`
- `projectName`
- GitHub `editUrl` and repository link

## GTranslate settings

The widget is initialized in `src/theme/Root.tsx`. Change the `languages` array there to adjust the available visitor languages. English remains the source language.
