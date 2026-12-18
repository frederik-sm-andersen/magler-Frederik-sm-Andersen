

export default function HomeHeroBanner({ backgroundImage }) {

    let style;

    if (backgroundImage === "img") {
        style = { backgroundImage: ` url(/herobanner.jpg)` };
    } else {
        style = { backgroundImage: `bg-white` }
    }

    return (
        <section style={style} className={` max-w-dvw h-212.5 flex flex-col justify-center items-center bg-[#555555] bg-blend-multiply `}>
            <h2 className="text-5xl text-white pb-10">Søg efter din drømmebolig</h2>

            <div className="p-6 bg-white w-4xl">
                <p className="pb-5"><span className="border-b-4 border-[#162a41]">Søg</span> blandt 158 boliger til salg i 74 butikker </p>
                <p className="pb-2">Hvad skal din næste bolig indeholde</p>
                <label className="grid grid-cols-[5fr_1fr] gap-2" htmlFor="">
                    <input className="border border-[#d3dee8] w-full p-2" type="search" placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende" />
                    <button className="bg-[#162a41] text-white">søg</button>
                </label>
            </div>
        </section>
    )
}