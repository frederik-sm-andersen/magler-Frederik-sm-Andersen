import Link from "next/link"

export default function SocialKontakt() {
    return (
        <div className="flex gap-3 mb-10 text-white">
            <Link href="/"><p className="bg-[#dd4b39] p-3 text-center text-[18px] w-62">Google</p></Link>
            <Link href="/"><p className="bg-[#3b5999] p-3 text-center text-[18px] w-62">Facebook</p></Link>
            <Link href="/"><p className="bg-[#162a41] p-3 text-center text-[18px] w-62">Twitter</p></Link>
        </div>
    )
}