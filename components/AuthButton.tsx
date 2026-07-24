"use client"

import Link from "next/link";
import { Button } from "./ui/button";
import {
    MenuIcon
} from "lucide-react";

export default function AuthButton() {
    return (
        <div className="hidden lg:flex">
            <Link href="/login">
                <Button variant="link" size="lg"className="px-5 cursor-pointer text-md text-white hover:text-green-500 py-2 me-3 hover:scale-110 transition">
                    Log in
                </Button>
            </Link>

            <Link href="/register">
                <Button variant="default" size="lg"className="px-5 cursor-pointer text-md text-white hover:text-green-500 me-3 py-2 hover:scale-110 transition">
                Sign up
                </Button>
            </Link>
        </div>
    )
}