"use client"

import { Button } from "./ui/button";
import {
    MenuIcon
} from "lucide-react";

export default function AuthButton() {
    return (
        <div className="hidden lg:flex">
            <Button variant="link" size="lg"className="px-5 text-md text-white hover:text-green-500 py-2 me-3 hover:scale-110 transition">
                Log in
            </Button>

            <Button variant="default" size="lg"className="px-5 text-md text-white hover:text-green-500 me-3 py-2 hover:scale-110 transition">
                Sign up
            </Button>
        </div>
    )
}