"use client"

import { useRouter } from "next/navigation"
import {useMutation, useQueryClient} from "@tanstack/react-query";
import { LoginCredentials, loginUserApi } from "@/services/userService";

export const useLoginUser = () => {
    const router = useRouter();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({email, password} : LoginCredentials) => loginUserApi({email, password}),
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);

            setTimeout(() => {
                router.push('/');
            }, 1000)
        },
        onError: (error: Error) => {
            console.log(error.message);
        }

    });

    return mutation;
}