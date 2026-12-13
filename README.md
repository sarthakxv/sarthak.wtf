# one site that rule them all

[Sarthak Verma](https://sarthakxv.com)'s address on internet

## Development

CI uses Node.js 24 and pnpm 10. Run `pnpm install --frozen-lockfile` and
`pnpm dev` to start the site at [localhost:3000](http://localhost:3000).

Run `pnpm check` for lint, TypeScript and tests, or run `pnpm lint`,
`pnpm typecheck` and `pnpm test` individually. Lint warnings fail the check.
The test runner picks up files named `scripts/test-*.mjs`.

Pull requests run `pnpm check` followed by `pnpm build` for a production build.
