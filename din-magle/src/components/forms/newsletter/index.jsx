"use client";

import { useActionState, useEffect } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import newsletterAction from "./newsletter-action";

export default function NewsLetter() {
    const [formState, formAction, pending] = useActionState(newsletterAction, { email: "" });

    useEffect(function () {
        // console.log(formState);
    }, [formState])
    return (
        <form className="flex gap-6 border p-4 border-[#d3dee8] bg-white" action={formAction}>
            <div>
                <label htmlFor="">
                    <input type="text" name="email" placeholder="Indtast din email adresse" defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error?.email[0]}</span>}
                </label>
            </div>
            <button
                type="submit"
                disabled={pending}
            >
                <FaArrowRightLong />
            </button>
            {formState.message && <span>{formState.message}</span>}
        </form>
    )
}