import { ENDPOINTS } from "./endpoints";
import type { ApiResponse } from "./models/http";

export async function Register(
    email: string,
    password: string,
    name: string,
    primaryLanguage: string,
    learningLanguage: string
): Promise<ApiResponse<string>> {
    const response = await fetch(
        ENDPOINTS.register(),
        {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password,
                name,
                primaryLanguage,
                learningLanguage
            })
        }
    );

    return await response.json();
}

export async function Login(
    email: string,
    password: string
): Promise<ApiResponse<string>> {
    const response = await fetch(
        ENDPOINTS.login(),
        {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    return await response.json();
}

export async function Logout(): Promise<void> {
    const response = await fetch(
        ENDPOINTS.logout(),
        {
            method: "POST",
            credentials: "include"
        }
    );

    if (!response.ok) {
        throw new Error("Failed to logout");
    }
}

export function googleAuth(
    mode: "login" | "register",
    profile?: {
        name: string;
        primaryLanguage: string;
        learningLanguage: string;
    }
) {
    window.location.href = ENDPOINTS.googleAuth(mode, profile);
}