"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { MenuIcon, TvMinimalPlayIcon } from "lucide-react";
import { Button } from "./ui/button";
import AuthButton from "./AuthButton";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetFooter, SheetClose } from "./ui/sheet";
import DrawerAuthBotton from "./DrawerAuthButton";
import { useApp } from "@/provider/AppProvider";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {auth, setAuth} = useApp();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      router.refresh();
    }
  };

  const handleLogOut = () => {
      if(window.confirm("Do you really want to logout ? 🥲")){
        setAuth(null);
        localStorage.removeItem('token');
        router.refresh();
        window.alert("finished.....");
      }
  }

  return (
    <header className="border-b w-full bg-mist-800 border-b-gray-600">
      <div className="w-full flex h-18 text-green-500 items-center justify-between px-6">
        <Link
          href="/"
          onClick={handleLogoClick}
          className="text-3xl hover:text-white transition flex items-center gap-2 font-bold"
        >
            <TvMinimalPlayIcon size={26} />
            Anime HUB
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-8">
            <NavigationMenuItem className="text-lg hover:-translate-y-1.5 hover:text-white transition">
              <Link href="/" onClick={handleLogoClick}>Home</Link>
            </NavigationMenuItem>

            {auth &&
              <NavigationMenuItem className="text-lg hover:-translate-y-1.5 hover:text-white transition">
                <Link href="/">Profile</Link>
              </NavigationMenuItem>
            }

            <NavigationMenuItem className="text-lg hover:-translate-y-1.5 hover:text-white transition">
              <Link href="/">Browse</Link>
            </NavigationMenuItem>

            <NavigationMenuItem className="text-lg hover:-translate-y-1.5 hover:text-white transition">
              <Link href="/">Genres</Link>
            </NavigationMenuItem>

            <NavigationMenuItem className="text-lg hover:-translate-y-1.5 hover:text-white transition">
              <Link href="/">Characters</Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center">
            {!auth && <AuthButton />}

            {auth && 
              <Button onClick={handleLogOut} className="me-2 hidden lg:block cursor-pointer" variant="destructive">
                  Log out
              </Button>
            }

            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="default"
                  size="icon-lg"
                  className="px-6 cursor-pointer hover:text-green-500"
                >
                  <MenuIcon className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side="left" className="bg-mist-800 text-green-500 border-gray-600">
                <SheetHeader className="border-b border-b-gray-500">
                  <SheetTitle className="text-green-500 flex text-xl items-center gap-2">
                    <TvMinimalPlayIcon size={28} />
                    Anime HUB
                  </SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col gap-4 mt-6 px-4 text-lg">
                    <SheetClose asChild>
                      <Link href="/" className="hover:text-white hover:scale-103 transition px-2 py-1">
                        Home
                      </Link>
                    </SheetClose>

                    {auth && 
                      <SheetClose asChild>
                        <Link href="/profile" className="hover:text-white transition hover:scale-103 px-2 py-1">
                          Profile
                        </Link>
                      </SheetClose>
                    }

                    <SheetClose asChild>
                      <Link href="/browse" className="hover:text-white transition hover:scale-103 px-2 py-1">
                        Browse
                      </Link>
                    </SheetClose>

                    <SheetClose asChild>
                      <Link href="/genres" className="hover:text-white transition hover:scale-103 px-2 py-1">
                        Genres
                      </Link>
                    </SheetClose>

                    <SheetClose asChild>
                      <Link href="/characters" className="hover:text-white transition hover:scale-103 px-2 py-1">
                        Characters
                      </Link>
                    </SheetClose>
                  </nav>

                  {!auth ? 
                    <DrawerAuthBotton /> : 
                    <Button onClick={handleLogOut} className="cursor-pointer mx-5 py-5 border-2 font-bold text-lg border-red-900" variant="destructive">
                        Log out
                    </Button>
                  }
                  
              </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}