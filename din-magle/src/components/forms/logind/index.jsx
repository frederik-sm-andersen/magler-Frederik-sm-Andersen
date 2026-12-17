"use client";

import { useActionState, useEffect } from "react";
import logindAction from "./logindaction";

const intitalState = {
    email: "",
    password: "",
    error: undefined
};

export default function LogindFrom() {
    const [formState, formAction, pending] = useActionState(logindAction, intitalState);

    useEffect(function () {
        console.log(formState);
    }, [formState])

    return (
        <form action={formAction}>
            <div>
                <label htmlFor="">
                    <p className="py-2">Email</p>
                    <input className="border border-[#d3dee8] w-3xl p-2" type="text" name="email" placeholder="Email" defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error?.email[0]}</span>}
                </label>
            </div>

            <div>
                <label htmlFor="">
                    <p className="py-2">Password</p>
                    <input className="border border-[#d3dee8] w-3xl p-2" type="password" name="password" placeholder="Password" defaultValue={formState.password} />
                    {formState.error?.password && <span>{formState.error?.password[0]}</span>}
                </label>
            </div>

            <button
                type="submit"
                disabled={pending}
                className="bg-[#162a41] text-center py-3 w-3xl text-white my-4"
            >
                Log ind
            </button>
            {formState.message && <span>{formState.message}</span>}
        </form>
    )
}