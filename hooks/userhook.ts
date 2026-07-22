"use client"

import { useRouter } from "next/navigation"
import {useMutation, useQueryClient} from "@tanstack/react-query";
import { LoginCredentials, loginUserApi, RegisterCredentials, registerUserApi } from "@/services/userService";
import { useApp } from "@/provider/AppProvider";

export const useRegisterUser = () => {
    const router = useRouter();
    const queryClient = useQueryClient();
    
    const mutation = useMutation({
        mutationFn: ({name, email, username, password, image} : RegisterCredentials) => registerUserApi({name, email, username, password, image}),
    });
}

export const useLoginUser = () => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const {setAuth} = useApp();

    const mutation = useMutation({
        mutationFn: ({email, password} : LoginCredentials) => loginUserApi({email, password}),
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);
            setAuth(data?.user);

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