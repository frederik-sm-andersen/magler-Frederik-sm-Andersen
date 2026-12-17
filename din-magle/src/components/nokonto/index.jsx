import Link from "next/link"

export default function NoKonto() {
    return (
        <div className="justify-center flex pb-15">
            <p>Har du ikke en konto? </p>
            <Link href="/usercreation"><p className="text-[#2a73d6] pl-1"> Opret bruger.</p></Link>
        </div>
    )
}