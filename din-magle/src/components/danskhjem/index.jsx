import Image from "next/image";

export default function DanskHjem() {

    return (
        <article>
            <div>
                <Image className="z-40" src={"/family-moving.png"} width={435} height={460} />
                <div className="z-30 w-[447px] h-[472px]">
                    <div >
                        <p>38+</p>
                        <p>års mægler-<span>erfaring</span></p>
                    </div>
                </div>
            </div>
        </article>
    )
}