# Public-content reliability changes

Database migrations and the atomic bundle-save change were withdrawn. Bundle
saving uses the existing database operations. No database migration is required
for these code changes.

## Configuration

The local `.env` file is retained, but removed from version control. New checkouts
must copy `.env.example` to `.env` and fill in their public Supabase configuration.
Never commit private credentials or expose them in `VITE_*` variables.

Vercel production and preview configuration was checked: both contain all six
public variables from the template. Its development environment has no variables
configured; local development uses the existing `.env` file.

No published history needs to be rewritten. A normal commit can remove the
tracked `.env` while leaving its historical public values alone.

## Validation

See `tests/README.md` for offline public-loader error-handling tests. Also run:

```sh
npx tsc --noEmit
npm run build
```

No deployment is performed by these commands.
