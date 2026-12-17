import z from "zod";

export const newsletterFormSchema = z.object({
    email: z.email("det er ikke en gyldig email")
});

export const loginFormSchema = z.object({
    email: z.string().min(6, "Dit brugernavn skal være mindst 6 tegn"),
    password: z.string().min(6, "Dit adgangskode skal være mindst 6 tegn"),
})

export const messageSchema = z.object({
    name: z.string().min(6, "Dit navn skal være mindst 6 tegn"),
    email: z.email("det er ikke en gyldig email"),
    subject: z.string().min(6, "Dit emne er ikke langt nok"),
    message: z.string().min(20, "Din besked er ikke lang nok")
})

export const userCreationSchema = z.object({
    name: z.string().min(6, "Dit brugernavn skal være mindst 6 tegn"),
    email: z.email("det er ikke en gyldig email"),
    password: z.string().min(6, "Dit adgangskode skal være mindst 6 tegn"),
    passwordConfirm: z.string()
})
    .refine((data) => data.password === data.passwordConfirm, {
        error: "password doesn't match",
        path: ["confirm"]
    })


