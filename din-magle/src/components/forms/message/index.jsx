"use client";

import { useActionState, useEffect } from "react";
import messageAction from "./messga-action";
import { input } from "zod";

const intitalState = {
    name: "",
    email: "",
    subject: "",
    message: "",
    error: undefined
};

export default function Message({ kontaktHeader, letter }) {
    const [formState, formAction, pending] = useActionState(messageAction, intitalState);

    useEffect(function () {
        console.log(formState);
    }, [formState])

    return (
        <form className="border p-4 border-[#d3dee8]" action={formAction}>
            <h3>{kontaktHeader && kontaktHeader}</h3>
            <div className="grid grid-cols-2 gap-2">
                <div className="py-1">
                    <label>
                        <p className="py-2">Navn</p>
                        <input className="border border-[#d3dee8] w-full p-2" type="text" name="name" placeholder="Indtast navn" defaultValue={formState.name} />
                        {formState.error?.name && <span>{formState.error?.name[0]}</span>}
                    </label>
                </div>

                <div className="py-1">
                    <label>
                        <p className="py-2">Email</p>
                        <input className="border border-[#d3dee8] w-full p-2" type="text" name="email" placeholder="Indtast Email" defaultValue={formState.email} />
                        {formState.error?.email && <span>{formState.error?.email[0]}</span>}
                    </label>
                </div>
            </div>

            <div className="py-1">
                <label>
                    <p className="py-2">Emne</p>
                    <input className="border border-[#d3dee8] w-full p-2" type="text" name="subject" placeholder="Hvad drejer din henvendelse sig om?" defaultValue={formState.subject} />
                    {formState.error?.subject && <span>{formState.error?.subject[0]}</span>}
                </label>
            </div>

            <div className="py-1">
                <label>
                    <p className="py-2">Besked</p>
                    <input className="border border-[#d3dee8] w-full p-2" type="text" name="message" placeholder="Skriv din besked her..." defaultValue={formState.message} />
                    {formState.error?.message && <span>{formState.error?.message[0]}</span>}
                </label>
            </div>


            {letter &&
                <div>
                    <label className="flex gap-2" htmlFor="">
                        <input type="checkbox" />
                        <span>Ja tak, jeg vil gerne modtage Din Mæglers nyhedsbrev.</span>
                    </label>
                </div>
            }

            <button
                type="submit"
                disabled={pending}
                className="bg-[#162a41] text-center p-2 px-6  text-white my-4 "
            >
                Send besked
            </button>

        </form>
    )
}