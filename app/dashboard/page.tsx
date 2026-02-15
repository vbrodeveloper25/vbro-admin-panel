"use client";

import { useAppSelector } from "@/store/hooks";
import { PageHeader, Card } from "@/components/ui";

export default function DashboardPage() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        title="Dashboard"
        description={`Welcome back${user?.email ? `, ${user.email}` : ""}.`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Bookings", value: "—" },
          { label: "Users", value: "—" },
          { label: "Partners", value: "—" },
        ].map((card) => (
          <Card key={card.label} padding="md">
            <p className="text-sm font-medium text-vbro-fg-muted dark:text-vbro-fg-subtle">
              {card.label}
            </p>
            <p className="mt-1 text-2xl font-semibold text-vbro-fg dark:text-vbro-fg">
              {card.value}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
