"use client";

import { useActionState, useEffect } from "react";
import userCreationAction from "./usercreationaction";


const intitalState = {
    userName: "",
    email: "",
    password: "",
    passwordConfirm: "",
    error: undefined
};

export default function UserCreationFrom() {
    const [formState, formAction, pending] = useActionState(userCreationAction, intitalState);

    useEffect(function () {
        // console.log(formState);
    }, [formState])

    return (
        <form action={formAction}>
            <div>
                <label htmlFor="">
                    <p className="py-2">Fulde navn</p>
                    <input className="border border-[#d3dee8] w-3xl p-2" type="text" name="name" placeholder="Fulde navn" defaultValue={formState.userName} />
                    {formState.error?.userName && <span>{formState.error?.userName[0]}</span>}
                </label>
            </div>

            <div>
                <label htmlFor="">
                    <p className="py-2">Email adresse</p>
                    <input className="border border-[#d3dee8] w-3xl p-2" type="text" name="email" placeholder="Email adresse" defaultValue={formState.email} />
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

            <div>
                <label htmlFor="">
                    <p className="py-2">Bekræft password</p>
                    <input className="border border-[#d3dee8] w-3xl p-2" type="password" name="passwordConfirm" placeholder="Bekræft password" defaultValue={formState.passwordConfirm} />
                    {formState.error?.passwordConfirm && <span>{formState.error?.passwordConfirm[0]}</span>}
                </label>
            </div>

            <button
                type="submit"
                disabled={pending}
                className="bg-[#162a41] text-center py-3 w-3xl text-white my-4 "
            >
                Opret bruger
            </button>
            {formState.message && <span>{formState.message}</span>}
        </form>
    )
}