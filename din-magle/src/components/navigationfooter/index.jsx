import Link from "next/link"

export default function NavigationFooter() {

    // let classes;

    // if (flexon) {
    //     classes = `flex`
    // } else {
    //     classes = `flex-wrap`
    // }

    return (
        <nav className="">
            <ul className="">
                <Link href="/boliger-til-salg"><li className="py-1">Boliger til salg</li></Link>
                <Link href="/medarbejdere"><li className="py-1">Mæglere</li></Link>
                <Link href="/kontakt-os"><li className="py-1">Kontakt os</li></Link>
                <div className="flex">
                    <Link href="/login"><li className="py-1">Log ind</li></Link>
                    <p>/</p>
                    <Link href="/usercreation"><li className="py-1">bliv bruger</li></Link>
                </div>
            </ul>
        </nav>
    )
}