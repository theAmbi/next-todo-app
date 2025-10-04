// app/_components/Navbar.tsx
"use client";

import { usePathname } from "next/navigation";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'

export default function Navbar() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    if (!isHome) return null;

    return (
        <header className="w-full h-16 bg-slate-50 flex items-center list-none">
            <div className="flex px-10 md:container mx-auto justify-between items-center">
                <div className="logo tracking-tighter font-semibold lowercase text-3xl">LOGO</div>

                <NavigationMenu className="hidden md:block">
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuLink href="/">Home</NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink href="/about">About</NavigationMenuLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>

                <NavigationMenu>
                    <NavigationMenuItem>
                        <NavigationMenuLink href="/login">
                            <Button variant="outline" size="sm">Login</Button>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink href="/signup">
                            <Button size="sm">Sign up</Button>
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenu>
            </div>
        </header>
    );
}
