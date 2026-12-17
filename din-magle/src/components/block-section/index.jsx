


export default function BlockSection({ children, backgroundColor, }) {

    let classes

    if (backgroundColor === "blue") {
        classes = `bg-blue-950`
    } else if (backgroundColor === "grey") {
        classes = `bg-[#f8f8fb]`
    } else {
        classes = `bg-white`
    }

    return (
        <section className={`${classes} max-w-11xl m-auto`}>
            <div className=" grid  gap-4 py-4 mx-80">
                {children}
            </div>
        </section>
    )
}