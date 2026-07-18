"use client"

import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export default function LoginForm() {
    return (
        <div className="px-5">
            <Card className="max-w-lg m-auto bg-mist-900 mt-15 border border-gray-600">
                <CardHeader className="mb-3">
                    <CardTitle className="text-white text-2xl">Login to your account</CardTitle>
                    <CardDescription className="text-mist-500 tracking-widest">
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>

                    <form>
                        <CardContent>
                            <div className="flex flex-col gap-6">
                                <div className="grid gap-2">
                                    <Label className="text-white text-lg font-mono" htmlFor="email">
                                        Email
                                    </Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        className="text-white py-5 bg-mist-900"
                                        placeholder="...@gmail.com"
                                        required
                                    />
                                </div>
                                
                                <div className="grid gap-2">
                                    <div className="flex items-center font-mono">
                                        <Label htmlFor="password" className="text-white text-lg">Password</Label>
                                        <a 
                                            href="#"
                                            className="ml-auto text-white inline-block text-sm underline-offset-4 hover:underline"
                                        >
                                            Forgot your password ?
                                        </a>
                                    </div>

                                    <Input 
                                        id="password"
                                        type="password"
                                        className="text-white py-5 bg-mist-900"
                                        placeholder="enter your password"
                                        required
                                    />
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex-col gap-2 bg-mist-800 font-mono mt-8">
                            <Button type="submit" className="w-full cursor-pointer py-5 hover:bg-mist-200 hover:text-black text-lg transition">
                                Login
                            </Button>

                            <Button variant="outline" className="w-full cursor-pointer py-5 mt-2 text-lg hover:bg-mist-900 border hover:text-white transition">
                                Reset
                            </Button>

                            <small className="text-white mt-3 text-sm">create a new account ? <a href="/register" className="hover:underline text-blue-400">register</a></small>
                        </CardFooter>
                    </form>
            </Card>
        </div>
    )
}