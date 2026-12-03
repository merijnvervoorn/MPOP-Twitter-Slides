const slidesData = [
    {
        id: 1,
        layout: "title",
        title: "Exposure to Opposing Views on Social Media Can Increase Political Polarization",
        subtitle: "Bail et al. (2018), PNAS",
        presenter: "Merijn Vervoorn - Media, Public Opinion, and Politics",
        bullets: [
            "Field experiment, Twitter, what showing posts from opposing views does to political polarisation",
            "Chris Bail: Professor at Duke University, co-directs the Polarization Lab",
            "Passionate about Computational Social Science"
        ]
    },
    {
        id: 2,
        layout: "tweet",
        author: "Chris Bail",
        handle: "@christhoperbail",
        avatarBg: "bg-purple-600",
        avatarLetter: "CB",
        avatarImg: "https://imgs.search.brave.com/LbPBOBGygnQcUwQQoLji-eysdqW04TjQi1mujNj7ggw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YW5hbHlzaXNncm91/cC5jb20vZ2xvYmFs/YXNzZXRzL2V4cGVy/dHMtYW5kLWNvbnN1/bHRhbnRzL2FmZmls/aWF0ZWQtZXhwZXJ0/cy9iYWlsX2Nocmlz/LmpwZw",
        time: "8m ago",
        tweetText: "We constantly hear that echo chambers drive political polarization.",
        stats: { replies: 11, retweets: 58, likes: 245 },
        detailed: `
            <ul class="list-disc pl-5 space-y-2.5 text-white/95 text-lg leading-relaxed">
                <li>Earlier research did not know cause or effect</li>
                <li>Echo chambers cause vs. follow like-minded accounts</li>
                <li>Disrupt via 2 Twitter bots: Republican and Democratic</li>
                <li>Break self-selection by direct injection into timeline</li>
            </ul>
        `,
        comments: [
            { author: "Helizabeth Agen", handle: "@HelizabethAgen", avatarBg: "bg-pink-600", initials: "HA", avatarImg: "", text: "Without randomization, selection bias makes it impossible to separate platform effects from user preferences." }
        ]
    },
    {
        id: 3,
        layout: "tweet",
        author: "H. Ypotheses",
        handle: "@HenryYpotheses",
        avatarBg: "bg-emerald-600",
        avatarLetter: "HY",
        avatarImg: "https://imgs.search.brave.com/y65Cp4wTs5wyQ0KGxkMI5ApQ_t0MXfOOtIZn6RuHxIw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9uZXdz/LmFydG5ldC5jb20v/YXBwL25ld3MtdXBs/b2FkLzIwMjUvMDgv/SG9sYmVpbl9IYW5z/X1BvcnRyYWl0X0hl/bnJ5VklJSV8xNTQw/X09pbE9uUGFuZWxf/R2FsbGVyaWFOYXpp/b25hbGVfUGFsYXp6/b0JhcmJlcmluaV9S/b21lX0N1cnJlbnRs/eVdhZHN3b3J0aEF0/aGVuZXVtLTEtMjIw/eDIyMC5qcGc",
        time: "7m ago",
        tweetText: "Before research, they preregistered three hypotheses:",
        stats: { replies: 19, retweets: 74, likes: 298 },
        detailed: `
            <ul class="list-disc pl-5 space-y-2.5 text-white/95 text-lg leading-relaxed">
                H1: Seeing opposing views lowers polarization through intergroup contact
                <li>Instead of earlier real-life, online space with elites, without body language</li>
                <br>
                H2: Seeing opposing views triggers a backfire effect and increases polarization
                <li>Earlier correction of misinformation, now merely inspect</li>
                <br>
                H3: Backfire effects are stronger among conservatives than liberals
                <li>Conservatives less willing to change</li>
            </ul>
        `,
        comments: [
            { author: "Welrik Jestra", handle: "@welrikjestra", avatarBg: "bg-blue-600", initials: "WJ", avatarImg: "", text: "H1 and H2 pull in completely opposite directions, making this a clean critical test." }
        ]
    },
    {
        id: 4,
        layout: "slide",
        title: "Research Design",
        subtitle: "",
        columns: [
            {
                heading: "Sample and Survey",
                bullets: [
                    "1,652 Democrats and Republicans from a YouGov panel (October 2017)",
                    "Used Twitter at least 3 times per week",
                    "Survey 10 policy questions on a 7-point liberal-to-conservative scale",
                    "Twitter handles"
                ]
            },
            {
                heading: "Treatment and Quizzes",
                bullets: [
                    "Treatment group $ follow twitter bot for 1 month (blindly)",
                    "24 messages per day from opposing political elites",
                    "Up to $18 extra for weekly quizzes to verify they read the posts",
                    "+ cute animal photo posted twice a day and deleted before quiz"
                ]
            }
        ]
    },
    {
        id: 5,
        layout: "slide",
        title: "Results: Partisan Asymmetry",
        subtitle: "",
        bullets: [
            "Asymmetry",
            "Democrats: no statistically significant change (-0.02 overall, p = 0.45)",
            "Republicans overall: +0.12 points compared to control (n = 316, p = 0.008)",
            "Fully compliant Republicans: +0.60 points (n = 53, p < 0.01)"
        ],
        image: "figure3.png"
    },
    {
        id: 6,
        layout: "tweet",
        author: "Jensen Huang",
        handle: "@nvidia",
        avatarBg: "bg-teal-600",
        avatarLetter: "JH",
        avatarImg: "https://imgs.search.brave.com/FIa5im9Ge99TvvR4uqY4X-XgR3zTvnRmcNWMWRFyabw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50aGVkYWlseWJl/YXN0LmNvbS9yZXNp/emVyL3YyL1BDUEFE/SUJEWFpBRVJDN0hS/WjJOR1ZCWVk0Lmpw/Zz9hdXRoPWQ3ODgw/MDk0NWEwNTVmMTdh/NjcwOGNiNWUzZDIz/NmU1YmZmYjY1OThl/NTBiMTY1YWVlN2Q1/NTlmZWFhMTVjZjkm/d2lkdGg9ODAwJmhl/aWdodD02MDAmZm9j/YWw9Mzc3LDI4Mw",
        time: "4m ago",
        tweetText: "Social media is not a mirror of society. It is a prism that distorts political reality and amplifies the most extreme voices.",
        stats: { replies: 33, retweets: 184, likes: 670 },
        detailed: `
            <ul class="list-disc pl-5 space-y-2.5 text-white/95 text-lg leading-relaxed">
                <li>Follow-up interviews in Breaking the Social Media Prism</li>
                <li>Prism, amplifying extreme voices</li>
                <li>Elites are more extreme than moderate voters</li>
                <li>Republicans felt confronted</li>
            </ul>
        `,
        comments: [
            { author: "Blorent Feijnes", handle: "@BlorentFeijnes", avatarBg: "bg-indigo-600", initials: "BF", avatarImg: "", text: "Exposing moderates to out-party elites makes the opposing side look maximally hostile." }
        ]
    },
    {
        id: 7,
        layout: "slide",
        title: "Links to Previous Course Readings",
        subtitle: "",
        cards: [
            {
                heading: "Taber & Lodge (2006)",
                sub: "Motivated Skepticism",
                bullets: [
                    "People with high political sophistication reject opposing, but accept supportive claims",
                    "Holds on Twitter for Republicans"
                ]
            },
            {
                heading: "Bennett & Iyengar (2008)",
                sub: "New Era of Minimal Effects",
                bullets: [
                    "Pick media they already agree with, so news reinforces views instead of changing minds",
                    "Force opposing posts into a feed, it still fails to persuade and pushes people apart"
                ]
            },
            {
                heading: "Wojcieszak & Garrett (2018)",
                sub: "Social Identity and Polarization",
                bullets: [
                    "Opposing articles can sometimes lower hostility, but your group under attack makes defensive",
                    "Opposing politicians in feed triggers this defense"
                ]
            }
        ]
    },
    {
        id: 8,
        layout: "slide",
        title: "Limitations and Critical Evaluation",
        subtitle: "",
        columns: [
            {
                heading: "Authors' Limitations",
                bullets: [
                    "Not generalisable (twitter, US, 2017)",
                    "Independents",
                    "Cannot prove why backfire",
                    "But good for future research"
                ]
            },
            {
                heading: "Critical Evaluation",
                bullets: [
                    "During Trump, liberal ceiling, republicans react to anti-trump",
                    "Paying respondents",
                    "0.12 is marginal, and 0.60 relies on 53 respondents",
                ]
            }
        ]
    },
    {
        id: 9,
        layout: "tweet",
        author: "Merijn Vervoorn",
        handle: "@merijn.cc",
        avatarBg: "bg-sky-500",
        avatarLetter: "MV",
        avatarImg: "https://merijnvervoorn.com/static/image/optimized/introduction-800.webp",
        time: "Just now",
        tweetText: "Before moving to the class discussion, there is one big thing I have been avoiding. Time for a little break: who's that pokemon?",
        stats: { replies: 52, retweets: 140, likes: 615 },
        detailed: "",
        comments: [
            { author: "Seniya Ksidorenko", handle: "@SeniyaKsidorenko", avatarBg: "bg-purple-600", initials: "SK", avatarImg: "", text: "Ready for discussion!"}
        ]
    },
    {
        id: 10,
        layout: "discussion",
        questions: [
            "Knowing what Bail found, is X deliberately using cross-party outrage to drive engagement, or does it backfire when users simply leave?",
            "Twitter lacked facial expressions and tone of voice. Since TikTok brings those human cues back, does it help humanize the opposing views, or make Bail's prism worse?"
        ]
    }
];