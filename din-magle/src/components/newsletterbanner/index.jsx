import NewsLetter from "../forms/newsletter";


export default function NewsletterBanner({ newsletterBannerText, backgroundImage, backgroundColor }) {


    let style;

    if (backgroundImage === "home page") {
        style = { backgroundImage: `url(/home-news-banner.png)` };
    } else {
        style = { backgroundColor: `bg-white` };
    }

    return (
        <section style={style} className={` max-w-dvw h-48 gap-7  flex justify-center items-center bg-[#375d7a] bg-blend-multiply `}>
            <h3 className="text-center text-2xl text-white">{newsletterBannerText}</h3>
            <NewsLetter />
        </section>
    )
}