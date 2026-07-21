"use client"

import { apiClient } from "@/lib/apiClient";
import { UserType } from "@/types/global"

export interface LoginCredentials {
    email: string,
    password: string
}

export const loginUserApi = async ({email, password} : LoginCredentials ) : Promise<{user: UserType; token: string}> => {
    return apiClient('/api/auth/login', {
        method: 'POST',
        body: {email, password}
    })
}