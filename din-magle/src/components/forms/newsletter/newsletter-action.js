"use server";

import z from "zod";
import serverFetch from "../../../library/server-fetch";
import { newsletterFormSchema } from "../../../library/schemas";

export default async function newsletterAction(prevState, formData) {

    const email = Object.fromEntries(formData);

    const validated = newsletterFormSchema.safeParse(email);

    if (!validated.success) {
        return {
            email,
            error: z.flattenError(validated.error).fieldError
        };
    }

    try {
        const subscriber = await serverFetch({
            endpoint: "/subscribers",
            method: "POST",
            body: validated.data
        })
    }
    catch (error) {
        return {
            email: validated.data.email,
            message: "something went wrong"
        }
    }

    return {
        email: "",
        message: "tak for din tilmelding ..."
    }
}