"use client";

export default function LogindInput({ name, placeholder, defaultValue, formState, }) {
    return (
        <div>
            <label htmlFor="">
                <span>{`${name}`}</span>
                <input type="text" name={name} placeholder={placeholder} defaultValue={defaultValue} />
                {formState.error?.name && <span>{formState.error?.name[0]}</span>}
            </label>
        </div>
    )
}

{/* <LogindInput name={email} placeholder={"Email"} defaultValue={"email"} formState={formState} /> */ }