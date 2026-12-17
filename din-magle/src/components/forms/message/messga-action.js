"use server"

import z from "zod";
import serverFetch from "../../../library/server-fetch";
import { messageSchema } from "../../../library/schemas";

export default async function messageAction(prevState, formData) {

    const { name, email, subject, message } = Object.fromEntries(formData);

    const validated = messageSchema.safeParse({ name, email, subject, message });

    if (!validated.success) {
        return {
            name,
            email,
            subject,
            message,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    try {
        const register = await serverFetch({
            endpoint: "/messages",
            method: "POST",
            body: validated.data
        })
        // console.log("register action", register);

    }
    catch (error) {
        return {
            name: validated.data.name,
            email: validated.data.email,
            subject: validated.data.subject,
            message: validated.data.message,
            error: "something went wrong"
        }
    }

    return {
        name: "",
        email: "",
        subject: "",
        message: "",
        succes: "tak for din tilmelding ..."
    }
}