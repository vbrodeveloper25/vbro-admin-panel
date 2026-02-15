# VBRO Admin Panel — Design System

## Tokens (globals.css)

- **Surfaces:** `--vbro-bg`, `--vbro-bg-elevated`, `--vbro-bg-muted`, `--vbro-border`, `--vbro-border-muted`
- **Text:** `--vbro-fg`, `--vbro-fg-muted`, `--vbro-fg-subtle`
- **Primary:** `--vbro-primary`, `--vbro-primary-hover`, `--vbro-primary-muted`
- **Semantic:** success, error, warning, info (bg + fg)
- **Radius:** `--vbro-radius-sm`, `--vbro-radius`, `--vbro-radius-lg`, `--vbro-radius-xl`
- **Motion:** `--vbro-duration`, `--vbro-ease`

Use via Tailwind: `bg-vbro-bg`, `text-vbro-fg`, `rounded-vbro-lg`, etc.

## Components

| Component    | Usage |
|-------------|--------|
| **Button**  | `variant`: primary, secondary, ghost, danger, outline. `size`: sm, md, lg. `fullWidth`. |
| **Input**   | `label`, `hint`, `error`. Use for text, email, password. |
| **Label**   | Optional `required` asterisk. |
| **Card**    | `padding`: none, sm, md, lg. Subcomponents: CardHeader, CardTitle, CardDescription, CardContent, CardFooter. |
| **Alert**   | `variant`: success, error, warning, info. |
| **Badge**   | `variant`: default, success, warning, error, info. |
| **IconButton** | `size`: sm, md, lg. `variant`: ghost, secondary, outline. |
| **PageHeader** | `title`, optional `description`, optional `actions`. |
| **Link**    | Styled Next.js Link for in-app navigation. |

## Example

```tsx
import { Button, Input, Card, PageHeader } from "@/components/ui";

<PageHeader title="Users" description="Manage users" actions={<Button>Add user</Button>} />
<Card padding="md">...</Card>
<Input label="Email" placeholder="you@example.com" />
<Button variant="primary" size="lg">Save</Button>
```
