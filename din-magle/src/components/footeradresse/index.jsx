

export default function FooterAdresse({ icons, method, address }) {
    return (
        <div className="flex items-center p-4">
            <div className="bg-blue-950 rounded-4xl text-white flex items-center p-3">{icons}</div>
            <address>
                <p>{method}</p>
                <p>{address}</p>
            </address>
        </div>
    )
}