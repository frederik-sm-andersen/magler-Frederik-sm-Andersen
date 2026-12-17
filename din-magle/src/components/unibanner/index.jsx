

export default function UniBanner({ uniBannerText, backgroundImage, }) {


    let style;

    if (backgroundImage === "img") {
        style = { backgroundImage: ` url(/uni-banner.png)` };
    } else {
        style = { backgroundImage: `bg-white` }
    }

    return (
        <section style={style} className={` max-w-dvw h-48 flex justify-center items-center bg-[#375d7a] bg-blend-multiply `}>
            <h1 className="text-center text-6xl text-white">{uniBannerText}</h1>
        </section>
    )
}

