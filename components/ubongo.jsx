import React from "react";

function Ubongo() {
    const approaches = [
        {
            num: "01",
            title: "Reading",
            text: "Accessible materials that introduce the brain's anatomy and function in plain language.",
        },
        {
            num: "02",
            title: "Motivational interactions",
            text: "Conversations with mentors and role models that show students what a future in science can look like.",
        },
        {
            num: "03",
            title: "Forums",
            text: "Open discussions where curiosity is welcomed and questions are encouraged.",
        },
        {
            num: "04",
            title: "Quizzes",
            text: "Friendly competition that reinforces learning and makes neuroscience memorable.",
        },
        {
            num: "05",
            title: "In-classroom events",
            text: "Hands-on sessions that bring the brain to life inside rural schools.",
        },
    ];

    const goals = [
        {
            title: "Improve knowledge",
            text: "Build a shared understanding of the brain's anatomy, function and related conditions across rural communities and schools.",
        },
        {
            title: "Create interest",
            text: "Spark curiosity that turns into reading, questioning and a genuine desire to learn more.",
        },
        {
            title: "Nurture scientists",
            text: "Encourage students to see neuroscience as a path they can take, with role models who look like them.",
        },
    ];

    return (
        <section className="relative isolate overflow-hidden py-24 bg-[#FBF7F0] text-gray-900" id="ubongo">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.55]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(20,83,45,0.09) 0px, rgba(20,83,45,0.09) 1px, transparent 1px, transparent 22px)",
                    WebkitMaskImage:
                        "linear-gradient(to bottom, transparent, #000 40%, #000 65%, transparent)",
                    maskImage:
                        "linear-gradient(to bottom, transparent, #000 40%, #000 65%, transparent)",
                }}
            />

            <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className="pointer-events-none absolute z-0 -left-8 top-14 w-32 -rotate-12 opacity-40"
            >
                <path
                    d="M18 76c6-30 34-54 66-50 20 3 30 20 22 34-10 17-36 24-58 18"
                    fill="none"
                    stroke="#7FB069"
                    strokeWidth="7"
                    strokeLinecap="round"
                />
            </svg>

            <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="pointer-events-none absolute z-0 -right-6 bottom-28 w-28 rotate-12 opacity-40"
            >
                <path
                    d="M52 9c21 1 38 15 37 36-1 24-20 45-44 44C24 88 8 70 9 49 10 26 28 8 52 9Z"
                    fill="none"
                    stroke="#E2703A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                />
            </svg>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-16">
                    <div>
                        <p className="text-xs font-bold tracking-[2px] uppercase text-green-700 mb-4">
                            UBONGO INITIATIVE
                        </p>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                            Awareness on the
                            <br />
                            <span className="text-green-700">
                                Brain's Function.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-8 text-gray-600">
                        Bringing neuroscience closer to rural classrooms, one
                        conversation, one quiz, one reader at a time.
                    </p>
                </div>

                <figure className="w-full overflow-hidden rounded-2xl mb-20">
                    <img
                        src="/humanbrain.png"
                        alt="Children learning about the brain in a classroom"
                        loading="lazy"
                        className="block w-full h-auto object-cover"
                    />
                </figure>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-24">
                    <div>
                        <p className="text-xs font-bold tracking-[2px] uppercase text-green-700 mb-4">
                            THE CHALLENGE
                        </p>

                        <h3 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">
                            Awareness is low.
                            <br />
                            Role models are few.
                        </h3>
                    </div>

                    <div>
                        <p className="text-xl leading-8 text-gray-800 mb-6">
                            Awareness on the brain's function in rural areas and
                            amongst rural students is low, with many students
                            lacking role models in the neuroscience field. Few
                            make the transition to neuroscience courses in college.
                        </p>

                        <p className="text-base leading-8 text-gray-500">
                            Ubongo initiative seeks to create awareness of the
                            human brain's functioning, anatomy and related
                            conditions affecting it — and to nurture the next
                            generation of scientists.
                        </p>
                    </div>
                </div>

                <div className="mb-24">
                    <p className="text-xs font-bold tracking-[2px] uppercase text-green-700 mb-4">
                        OUR APPROACH
                    </p>

                    <h3 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-6">
                        Learning that starts a spark.
                    </h3>

                    <p className="text-base leading-8 text-gray-500 max-w-3xl">
                        Leveraging a mix of reading, motivational interactions,
                        forums, quizzes and in-classroom events, we aspire to
                        improve the knowledge within our ecosystem, creating
                        interest and nurturing the next generation of scientists.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                        {approaches.map((item) => (
                            <article
                                key={item.num}
                                className="group p-8 border border-gray-200 rounded-2xl bg-[#FBF7F0] hover:border-green-700 hover:shadow-lg transition-all duration-300"
                            >
                                <span className="inline-block text-sm font-bold text-green-700 mb-8">
                                    {item.num}
                                </span>

                                <h4 className="text-xl font-bold mb-4">
                                    {item.title}
                                </h4>

                                <p className="text-sm leading-7 text-gray-500">
                                    {item.text}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mb-24">
                    <p className="text-xs font-bold tracking-[2px] uppercase text-green-700 mb-4">
                        WHAT WE AIM FOR
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
                        {goals.map((goal, index) => (
                            <div
                                key={index}
                                className="border-t-2 border-green-700 pt-6"
                            >
                                <h4 className="text-xl font-bold mb-4">
                                    {goal.title}
                                </h4>

                                <p className="text-sm leading-7 text-gray-500">
                                    {goal.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <article className="p-10 rounded-2xl bg-gray-100">
                        <span className="inline-block text-xs font-bold tracking-[1.5px] uppercase mb-6">
                            PROGRAMME
                        </span>

                        <h3 className="text-3xl font-bold mb-5">
                            13th October to May
                        </h3>

                        <p className="text-base leading-8 text-gray-600">
                            The main Ubongo programme runs from October through
                            May, reaching rural students with reading, forums,
                            quizzes and in-classroom events.
                        </p>
                    </article>

                    <article className="p-10 rounded-2xl bg-green-700 text-white">
                        <span className="inline-block text-xs font-bold tracking-[1.5px] uppercase mb-6">
                            FLAGSHIP EVENT
                        </span>

                        <h3 className="text-3xl font-bold mb-5">
                            17th October 2027
                        </h3>

                        <p className="text-base leading-8 text-white/80">
                            A dedicated day of awareness, talks, quizzes and
                            hands-on activities bringing neuroscience to life.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default Ubongo;