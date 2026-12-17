

export default function KontaktMethod({ icons, method, address, underLine }) {

    let classes

    if (underLine === "line") {
        classes = `border-b-1 border-[#d3dee8]`
    } else {
        classes = ``
    }

    return (
        <div className={`${classes} p-4 text-center flex flex-col items-center`}>
            <div className="bg-blue-950 h-10 w-10 rounded-4xl flex items-center justify-center  p-1">
                <div className="text-white">{icons}</div>
            </div>

            <p>{method}</p>
            <p>{address}</p>

        </div>
    )
}