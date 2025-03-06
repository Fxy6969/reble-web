import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavItemProps {
    label: string;
    href: string;
    size: number;
    className?: string;
}

export function NavItem({ label, href, size, className }: NavItemProps) {
    return (
        <Link
            href={href}
            className={cn(
                "flex cursor-pointer items-center font-medium transition-colors hover:text-muted-foreground text-xs",
                className,
            )}
        >
            {label}
        </Link>
    );
}
