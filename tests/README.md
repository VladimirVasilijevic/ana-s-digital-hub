# Reliability checks

Requires Node.js 24, matching the deployment configuration.

```sh
npm run test:reliability
```

The public-loader tests run offline, inject query failures, and verify that errors
are distinct from empty lists and missing records. They also verify that public
error messages hide internal database diagnostics.

No database connection, migration, or additional test runtime is required.
