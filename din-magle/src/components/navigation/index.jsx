import Link from "next/link"

export default function Navigation() {

    // let classes;

    // if (flexon) {
    //     classes = `flex`
    // } else {
    //     classes = `flex-wrap`
    // }

    return (
        <nav className="flex items-center">
            <ul className="flex  gap-6">
                <Link href="/boliger-til-salg"><li className="">Boliger til salg</li></Link>
                <Link href="/medarbejdere"><li className="">Mæglere</li></Link>
                <Link href="/mine-favoritboliger"><li className="">Mine favoritter</li></Link>
                <Link href="/kontakt-os"><li className="">Kontakt os</li></Link>
            </ul>
        </nav>
    )
}