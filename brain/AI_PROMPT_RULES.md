# AI Prompt Rules

## Non-Negotiable Architecture Rules
- Preserve the copied After Service and Halaal mobile architecture.
- Mobile-first MVP comes before desktop polish.
- Database updates use `bun run db:migrate` locally and `bun run db:push` only for production schema push.
- Do not manually create migration files.
- Use ports `4090`, `4091`, `4092`, and `4093`.
- Keep Brain updated with every meaningful progress step.

## Global Personal Coding Rules
- Canonical global rules live in `/Users/M1PRO/.me/coding-standards/global.md`.
- Use Next.js rules from `/Users/M1PRO/.me/coding-standards/nextjs.md` for web/dashboard/API routes.
- Use Expo rules from `/Users/M1PRO/.me/coding-standards/expo.md` for mobile.
