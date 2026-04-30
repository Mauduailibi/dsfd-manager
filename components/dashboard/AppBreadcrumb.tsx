"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

function formatSegment(segment: string) {
  if (segment === "dashboard") return "Dashboard";
  if (segment === "sessions") return "Sessions";
  if (segment === "new") return "New";
  if (segment === "edit") return "Edit";

  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function AppBreadcrumb() {
  const pathname = usePathname();

  const rawSegments = pathname.split("/").filter(Boolean);

  const segments = rawSegments.filter((segment, index) => {
    const nextSegment = rawSegments[index + 1];

    if (nextSegment === "edit") return false;

    return true;
  });

  const items = segments.map((segment, index) => {
    const originalIndex = rawSegments.indexOf(segment);
    const href = "/" + rawSegments.slice(0, originalIndex + 1).join("/");

    return {
      label: formatSegment(segment),
      href,
    };
  });

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <div key={`${item.href}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && <BreadcrumbSeparator />}

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                )}
              </BreadcrumbItem>
            </div>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}