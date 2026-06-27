export default function StatCard({

    title,

    value,

    icon,

    color,

    subtitle

}) {

    return (

        <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-slate-200">

            <div className="flex justify-between gap-4">

                <div className="min-w-0">

                    <p className="text-gray-500 text-sm">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-3">

                        {typeof value === "object" && value !== null ? JSON.stringify(value) : value}

                    </h2>

                    <p className="text-sm text-gray-500 mt-3">

                        {typeof subtitle === "object" && subtitle !== null ? JSON.stringify(subtitle) : subtitle}

                    </p>

                </div>

                <div

                    className={`w-16 h-16 flex-shrink-0 rounded-2xl ${color} flex items-center justify-center text-white`}

                >

                    {icon}

                </div>

            </div>

        </div>

    );

}