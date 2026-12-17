"use server";

import z from "zod";
import serverFetch from "../../../library/server-fetch";
import { loginFormSchema } from "../../../library/schemas";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function logindAction(prevState, formData) {

    const cookieStore = await cookies();

    console.log(formData);
    const { email, password } = Object.fromEntries(formData);

    const validated = loginFormSchema.safeParse({ email, password });

    // console.log("validated", validated);


    if (!validated.success) {
        return {
            email,
            password,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    const response = await serverFetch({
        endpoint: "/auth/login",
        method: "POST",
        body: {
            email: validated.data.email,
            password: validated.data.password,
        }

    })

    console.log("response", response);


    cookieStore.set("token", response.user.accessToken, {
        maxAge: 3600,
        sameSite: "strict",
        httpOnly: true,
    })

    cookieStore.set("userid", response.user.id, {
        maxAge: 3600,
        sameSite: "strict",
        httpOnly: true,
    })

    redirect("/");
}