"use server";

import z from "zod";
import serverFetch from "../../../library/server-fetch";
import { userCreationSchema } from "../../../library/schemas";

export default async function userCreationAction(prevState, formData) {

    const { name, email, password, passwordConfirm } = Object.fromEntries(formData);

    const validated = userCreationSchema.safeParse({ name, email, password, passwordConfirm });

    // console.log(z.flattenError(validated.error));



    if (!validated.success) {
        return {
            name,
            email,
            password,
            passwordConfirm,
            error: z.flattenError(validated.error).fieldErrors
        };
    }
    // console.log(validated);

    try {
        const register = await serverFetch({
            endpoint: "/auth/register",
            method: "POST",
            body: validated.data
        })
        // console.log("register action", register);

    }
    catch (error) {
        return {
            name: validated.data.userName,
            email: validated.data.email,
            password: validated.data.password,
            passwordConfirm: validated.data.passwordConfirm,
            message: "something went wrong"
        }
    }

    return {
        userName: "",
        email: "",
        password: "",
        passwordConfirm: "",
        message: "du er bliveret opret  ..."
    }
}