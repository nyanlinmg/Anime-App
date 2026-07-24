
import Link from "next/link";
import { Button } from "./ui/button";
import { SheetClose } from "./ui/sheet";

export default function DrawerAuthBotton() {
    return (
        <div className="flex flex-col gap-3 px-5 mt-3 border-b border-b-gray-500 pb-6">
            <SheetClose asChild >
                <Link href="/login">
                    <Button variant="default" className="px-5 w-full cursor-pointer bg-gray-600 text-white hover:text-green-500 py-5 ">
                        <p className="text-xl">Log in</p>
                    </Button>
                </Link>
            </SheetClose>

            <SheetClose asChild>
                <Link href="/register">
                    <Button variant="default" className="px-5 w-full text-white hover:text-green-500 py-6 cursor-pointer">
                        <p className="text-xl">Sign up</p>
                    </Button>
                </Link>
            </SheetClose>
        </div>
    )
}