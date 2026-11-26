const slidesData = [
    {
        id: 1,
        author: "Merijn Vervoorn",
        handle: "@merijn.cc",
        avatarBg: "bg-sky-600",
        avatarLetter: "MV",
        avatarImg: "/assets/merijn_vervoorn.webp",
        time: "9m ago",
        headline: "Exposure to Opposing Views on Social Media Can Increase Political Polarization",
        tweetText: "Bail et al. (2018), PNAS. Bridging Computational Social Science and Political Science to test whether bursting echo chambers actually moderates voters.",
        stats: { replies: 14, retweets: 89, likes: 342 },
        detailed: `
            <div class="text-white/95 text-base space-y-3.5 leading-relaxed">
                <p><strong>Authors (10):</strong> Christopher A. Bail, Lisa P. Argyle, Taylor W. Brown, John P. Bumpus, Haohan Chen, M. B. Fallin Hunzaker, Jaemin Lee, Marcus Mann, Friedolin Merhout, and Alexander Volfovsky (<em>PNAS</em> 115(37): 9216-9221).</p>
                <p><strong>Why This Paper Matters Here:</strong> A landmark study in Computational Social Science (my bachelor's field at UvA, where Chris Bail even guest-lectured) that directly challenges core assumptions in Political Science about democratic deliberation and media exposure.</p>
                <p><strong>The Core Question:</strong> If we force people outside their online echo chambers, do they become more moderate or even more polarized?</p>
            </div>
        `,
        comments: [
            { author: "Helisabeth Ager", handle: "@helisabethager", avatarBg: "bg-indigo-600", initials: "HA", avatarImg: "", text: "Combining survey panels with custom automated Twitter bots was a major methodological leap in 2018." },
            { author: "Mechael Miffert", handle: "@mechaelmiffert", avatarBg: "bg-amber-600", initials: "MM", avatarImg: "", text: "Tests normative democratic theory using causal field-experimental evidence rather than observational trace data." }
        ],
        devilsAdvocate: "Does studying forced exposure via paid bots tell us how organic cross-cutting exposure works in everyday political life?"
    },
    {
        id: 2,
        author: "Chris Bail",
        handle: "@christhoperbail",
        avatarBg: "bg-purple-600",
        avatarLetter: "CB",
        avatarImg: "/assets/bail_chris.webp",
        time: "8m ago",
        headline: "The Puzzle: Echo Chambers, Homophily & Endogeneity",
        tweetText: "Partisan identity predicts policy views nearly 3x better than age or education. Are echo chambers causing this divide, or just reflecting offline sorting?",
        stats: { replies: 11, retweets: 58, likes: 245 },
        detailed: `
            <div class="text-white/95 text-base space-y-3.5 leading-relaxed">
                <p><strong>Network Homophily ("Birds of a Feather"):</strong> Users naturally follow co-partisans and filter out political disagreement, creating insulated online echo chambers.</p>
                <p><strong>The Endogeneity Problem:</strong> Observational Twitter studies cannot untangle causality. Do echo chambers <em>cause</em> polarization, or do already-polarized citizens simply curate homogenous feeds?</p>
                <p><strong>Experimental Solution:</strong> Randomly assign an exogenous shock to users' actual daily timelines to isolate causal effects.</p>
            </div>
        `,
        comments: [
            { author: "Lanon Moubet", handle: "@lanonmoubet", avatarBg: "bg-pink-600", initials: "LM", avatarImg: "", text: "Without randomization, selection bias makes it impossible to separate platform effects from user preferences." }
        ],
        devilsAdvocate: "If citizens sort into ideological camps offline first, how much causal blame can we realistically place on social media feeds?"
    },
    {
        id: 3,
        author: "H. Ypotheses",
        handle: "@HenryYpotheses",
        avatarBg: "bg-emerald-600",
        avatarLetter: "HY",
        avatarImg: "/assets/h_ypotheses.webp",
        time: "7m ago",
        headline: "Three Competing Preregistered Hypotheses",
        tweetText: "Before fielding the bots, Bail et al. preregistered three competing theoretical predictions: Contact Theory vs. Backfire vs. Partisan Asymmetry.",
        stats: { replies: 19, retweets: 74, likes: 298 },
        detailed: `
            <div class="text-white/95 text-base space-y-3 leading-relaxed">
                <ul class="list-disc pl-5 space-y-2.5">
                    <li><strong>H1 (Intergroup Contact Theory):</strong> Cross-cutting exposure reduces polarization by humanizing the out-group and encouraging compromise.</li>
                    <li><strong>H2 (Backfire Effect):</strong> Counterattitudinal messages trigger motivated reasoning and counterarguing, increasing polarization.</li>
                    <li><strong>H3 (Asymmetric Polarization):</strong> Backfire effects will be stronger among Republicans/conservatives than Democrats/liberals due to psychological differences in valuing tradition and certainty.</li>
                </ul>
            </div>
        `,
        comments: [
            { author: "Welrik Jestra", handle: "@welrikjestra", avatarBg: "bg-blue-600", initials: "WJ", avatarImg: "", text: "H1 and H2 pull in completely opposite directions, making this a clean critical test." }
        ],
        devilsAdvocate: "Is grounding H3 in psychological traits like 'need for certainty' convincing, or does it overlook contextual media ecosystems in 2017?"
    },
    {
        id: 4,
        author: "Exmeralda Fielder (Def. not a bot)",
        handle: "@Bot6654",
        avatarBg: "bg-pink-600",
        avatarLetter: "EF",
        avatarImg: "/assets/exmeralda_fielder.webp",
        time: "6m ago",
        headline: "Research Design: The Bot Field Experiment & CSS Controls",
        tweetText: "N = 1,652 U.S. partisans (YouGov panel, Twitter >= 3x/week). Offered $11 to follow a bot retweeting 24 opposing elite messages/day for 1 month.",
        stats: { replies: 27, retweets: 134, likes: 540 },
        detailed: `
            <div class="text-white/95 text-base space-y-3 leading-relaxed">
                <p><strong>"Ostensibly Unrelated" Setup:</strong> Pre-survey (10 policy items, 7-point scale) &rarr; 1-week buffer &rarr; $11 offer to follow a neutral-looking bot (starting with nature photos before retweeting 24 opposing elite tweets/day).</p>
                <p><strong>Attention Verification:</strong> Up to $18 extra for weekly quizzes, including identifying a <strong>cute animal photo</strong> tweeted twice daily and deleted right before the quiz to verify eyeballs scrolled past the bot.</p>
                <p><strong>Appendix CSS Controls:</strong> Asked users to disable Twitter's timeline algorithm, set bots to follow <em>zero</em> accounts so "Who to Follow" would not confound treatment, and pruned connected respondents to prevent spillover.</p>
            </div>
        `,
        comments: [
            { author: "Arkin Epak", handle: "@ArkinEpak", avatarBg: "bg-amber-600", initials: "AE", avatarImg: "", text: "Setting the bots to follow zero accounts to avoid algorithmic recommender contamination is a great design detail." }
        ],
        devilsAdvocate: "If participants knew they would be quizzed on the bot's tweets for up to $18, didn't that turn casual scrolling into forced homework?"
    },
    {
        id: 5,
        author: "Boe Jiden",
        handle: "@46thPresident",
        avatarBg: "bg-amber-600",
        avatarLetter: "BJ",
        avatarImg: "/assets/boe_jiden.webp",
        time: "5m ago",
        headline: "Findings: Substantial Asymmetric Backfire Among Republicans",
        tweetText: "Democrats exposed to conservative bots showed no significant shift. Republicans exposed to liberal bots shifted sharply right (+0.60 at full compliance).",
        stats: { replies: 46, retweets: 265, likes: 912 },
        detailed: `
            <div class="text-white/95 text-base space-y-3 leading-relaxed">
                <p><strong>Democrats (Liberal &rarr; Conservative Bot):</strong> Slight liberal shift (-0.02 ITT; -0.14 full compliance), statistically indistinguishable from zero (p = 0.45).</p>
                <p><strong>Republicans (Conservative &rarr; Liberal Bot):</strong> Substantial rightward shift, growing from +0.12 (ITT, p = 0.008) to <strong>+0.60 points</strong> among fully compliant users (p &lt; 0.01, ~0.59 SDs).</p>
                <p><strong>Historical Scale (Appendix):</strong> Converted to Pew's 20-point scale, that 1-month shift exceeds the average ideological movement in the U.S. electorate between 1994 and 2014.</p>
            </div>
        `,
        comments: [
            { author: "Fean Say", handle: "@FeanSay", avatarBg: "bg-purple-600", initials: "FS", avatarImg: "", text: "Use the toggle above to step from ITT to Full Compliance and watch the Republican confidence interval move away from zero." }
        ],
        devilsAdvocate: "Why did Democrats show almost zero movement while Republicans shifted by more than half a standard deviation?"
    },
    {
        id: 6,
        author: "Jensen Huang",
        handle: "@nvidia",
        avatarBg: "bg-teal-600",
        avatarLetter: "JH",
        avatarImg: "/assets/jensen_huang.webp",
        time: "4m ago",
        headline: "Why Did It Backfire? Breaking the Social Media Prism",
        tweetText: "Social media is not a window into the other side; it is a prism that distorts political reality and amplifies the loudest extremes.",
        stats: { replies: 33, retweets: 184, likes: 670 },
        detailed: `
            <div class="text-white/95 text-base space-y-3.5 leading-relaxed">
                <p><strong>Identity Threat Over Persuasion:</strong> In Bail's follow-up book (<em>Breaking the Social Media Prism</em>), online politics is driven by status-seeking and partisan identity performance rather than calm deliberation.</p>
                <p><strong>The Illusion of Extremism:</strong> The bots retweeted political <em>elites</em> (elected officials, pundits, media organizations), who are far more polarized than everyday voters.</p>
                <p><strong>Defensive Retrenchment:</strong> Everyday Republicans felt attacked by liberal elites in their personal feed and doubled down on conservative identity.</p>
            </div>
        `,
        comments: [
            { author: "Blorent Feijnes", handle: "@BlorentFeijnes", avatarBg: "bg-indigo-600", initials: "BF", avatarImg: "", text: "Exposing moderates to out-party elites makes the opposing side look maximally hostile." }
        ],
        devilsAdvocate: "If the problem is elite extremity, would a bot retweeting moderate, everyday out-party citizens actually produce Intergroup Contact?"
    },
    {
        id: 7,
        author: "S. Nicolaas",
        handle: "@GijsNaber",
        avatarBg: "bg-indigo-600",
        avatarLetter: "SN",
        avatarImg: "/assets/s_nicolaas.webp",
        time: "3m ago",
        headline: "Connecting Bail et al. (2018) to Previous Course Readings",
        tweetText: "Retweeting previous weeks' authors: Bail et al. complicates classic echo-chamber theories and connects selective exposure to affective polarization.",
        stats: { replies: 18, retweets: 62, likes: 230 },
        detailed: `
            <div class="text-white/95 text-base space-y-3 leading-relaxed">
                <ul class="list-disc pl-5 space-y-2.5">
                    <li><strong>Sunstein (<em>Republic.com</em>) &amp; Pariser (<em>The Filter Bubble</em>):</strong> Warned that ideological isolation undermines democracy. Bail shows that simply breaking the bubble can backfire.</li>
                    <li><strong>Nyhan &amp; Reifler (Backfire Effects):</strong> Extends factual correction backfire into sustained social network exposure.</li>
                    <li><strong>Iyengar &amp; Westwood (Affective Polarization):</strong> Shows how partisan social identity turns cross-cutting information into an identity threat.</li>
                </ul>
                <p class="text-xs muted-text italic pt-1">(Ready to swap in specific weekly syllabus readings before presentation day.)</p>
            </div>
        `,
        comments: [
            { author: "Žika Nagar", handle: "@zikanagar", avatarBg: "bg-emerald-600", initials: "ZN", avatarImg: "", text: "This bridges early filter-bubble debates with modern algorithmic amplification literature." }
        ],
        devilsAdvocate: "If popping filter bubbles increases polarization, does normative democratic theory need to rethink 'exposure to diverse views' as an unqualified good?"
    },
    {
        id: 8,
        author: "L. Imitations",
        handle: "@leonardimitations",
        avatarBg: "bg-rose-600",
        avatarLetter: "LI",
        avatarImg: "/assets/l_imitations.webp",
        time: "2m ago",
        headline: "Limitations & Critical Evaluation: Authors vs. Our Critique",
        tweetText: "What Bail et al. admit vs. four deeper methodological and theoretical flaws we should flag in seminar.",
        stats: { replies: 29, retweets: 94, likes: 388 },
        detailed: `
            <div class="grid grid-cols-1 xl:grid-cols-2 gap-3 text-sm text-white/95 leading-relaxed">
                <div class="p-3.5 rounded-xl border surface-border surface-card">
                    <h4 class="font-extrabold text-amber-400 mb-2">1. Authors' Stated Limitations</h4>
                    <ul class="list-disc pl-4 space-y-2">
                        <li><strong>Generalizability:</strong> U.S.-only frequent Twitter users; Independents excluded.</li>
                        <li><strong>Paid Attention:</strong> Cash incentives ($29 max) forced exposure; organic users mute or scroll.</li>
                        <li><strong>Black-Box Mechanism:</strong> Cannot separate issue disagreement from anti-elite or demographic bias (Appendix 7.5: 35.3% of liberal bot tweets were by women vs. 26.3% conservative).</li>
                    </ul>
                </div>
                <div class="p-3.5 rounded-xl border surface-border surface-card">
                    <h4 class="font-extrabold text-rose-400 mb-2">2. Our Master's Critique</h4>
                    <ul class="list-disc pl-4 space-y-2">
                        <li><strong>Broken Contact Theory:</strong> Allport's contact requires equal-status cooperation, not 24 hostile elite retweets/day.</li>
                        <li><strong>Quiz-Cramming Reactance:</strong> Users could visit the bot's profile to study for weekly quizzes, inducing psychological reactance.</li>
                        <li><strong>Oct-Nov 2017 Context &amp; N:</strong> Trump-era tax/DACA battles (Dem ceiling effect) + small full-compliance cells (n=66 Dems, n=53 Reps).</li>
                        <li><strong>Missing Affect:</strong> Main paper reports policy ideology only, omitting affective polarization.</li>
                    </ul>
                </div>
            </div>
        `,
        comments: [
            { author: "Kanneke Juijpers", handle: "@KannekeJuijpers", avatarBg: "bg-sky-600", initials: "KJ", avatarImg: "", text: "Letting respondents browse the bot's timeline to look up quiz answers creates unnatural, concentrated exposure to opposing propaganda." }
        ],
        devilsAdvocate: "Given that full compliance had only 53 Republicans and 66 Democrats, how confident should we be in the +0.60 headline effect size?"
    },
    {
        id: 9,
        author: "Merijn Vervoorn",
        handle: "@merijn.cc",
        avatarBg: "bg-sky-500",
        avatarLetter: "MV",
        avatarImg: "/assets/merijn_vervoorn.webp",
        time: "Just now",
        headline: "Open Discussion: From 2017 Twitter to X & Short-Form Video",
        tweetText: "First, a quick game before we open the floor: Who's that platform owner?",
        stats: { replies: 52, retweets: 140, likes: 615 },
        detailed: '',
        comments: [
            { author: "Seniya Ksidorenko", handle: "@SeniyaKsidorenko", avatarBg: "bg-purple-600", initials: "SK", avatarImg: "", text: "Floor is open! Jump in on either the X platform shift or short-form algorithmic video." }
        ],
        devilsAdvocate: "Is cross-cutting exposure inherently polarizing on social media, or is it the engagement-maximizing architecture of platforms that turns disagreement into tribal warfare?"
    }
];