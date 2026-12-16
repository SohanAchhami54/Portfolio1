// Types for static image imports (.png, .jpg, ...). Next also generates next-env.d.ts with this
// reference, but that file is gitignored and only appears after `next dev` or `next build`.
// Keeping the reference here lets `make typecheck` and editors work in a fresh clone.
/// <reference types="next/image-types/global" />
