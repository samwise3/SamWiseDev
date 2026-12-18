import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer"; 
import Card from "../components/common/Card";
import '../styles/styles.css';  


const projects = [
    {
        title: "Just Wing It",
        description: "A travel reservation management system that keeps all of your travel plans in one centralized location.",
        longDescription: "Confirmation numbers, airlines, and dates all live in one place, so there's no need to dig through your email or log in to each provider to find them." +
            " Departure and arrival times are shown in each airport's local time zone, and each user signs in to see only their own trips." +
            " It was built with Next.js and TypeScript, uses Clerk for authentication, stores data in Turso (SQLite) through Drizzle ORM, and is deployed on Netlify.",
        src: 'https://just-wing-it.netlify.app/',
        github: 'https://github.com/samwise3/just-wing-it',
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk", "Turso", "Drizzle ORM", "Netlify", "Claude Code"]
    },
    {
        title: "Finance Tracker and Budgeting Application",
        description: "An application meant to serve as a transaction tracker and budgeting tool.",
        longDescription: "This project was created using React for the frontend, supabase for data storage, netlify for deployment, and claude code for development" +
            "It has Oauth implemented with Clerk and utilizes Plaid to connect their financial accounts (but this currently only has sandbox capabilities." +
            "It tracks overall budgeting goals, investment & expenditure tracking, and clean UI designs. It utilizes file uploads with dynamic mapping to improve usability.",
        src: 'https://walletwise.live/',
        tags: ["React", "API Integration", "Clerk Oauth", "Plaid", "Netlify", "Supabase", "Claude Code"]

    },
    {
        title: 'Regex Escape Room',
        description: 'A fun and interactive way to learn about regular expressions through a virtual escape room.',
        longDescription: 'This project uses React, TypeScript, and Netlify. It features multiple puzzles to give users practice with regex expression for data forensics.' +
        ' Each  puzzle requires users to apply the correct regex search query to successfully determine the scope of the data breach. It was developed with React and uses Netlify for CI/CD.' +
        ' To populate the puzzles and relevant mocked data, I utilize artificial intelligence to generate imitation data sets',
        src: 'https://digitalforensicsregex.netlify.app/\#',
        imgsrc:'',
        alt: 'Regex Escape Room',
        tags: ["React", "Regular Expressions", "Netlify"]
    },
    {
        title: "Hackathon Project: API-Integrated Energy Grid Dashboard",
        description: "A hackathon project that theoretically displays real-time energy consumption metrics based on real-time energy grid distribution data.",
        longDescription: "This project was developed using mocked API response data which was fed to our front-end React application. The dashboard displays metrics across various office locations," + 
        " to identify high-consuming areas and suggest optimizations. The project uses the variability of energy resources throughout the day to show energy consumption trends over time and location.",
        src: '',
        imgsrc: '/images/hackathon-screenshot.png',
        alt: 'Hackathon Project',
        tags: ["React", "API Integration", "Data Visualization"]

    }
    
]


function Projects() {

    return (
        <div className="page-container">
            <Header/>
            <main className="page-main">
                <div className="page-heading">
                    <p className="page-eyebrow">Work</p>
                    <h1>Projects</h1>
                    <p>Things I&rsquo;ve built, from hackathons to teaching tools.</p>
                </div>
                <div className="cards-list">
                    {projects.map((project) => (
                        <Card
                            key={project.title}
                            title={project.title}
                            description={project.description}
                            src={project.src}
                            imgsrc={project.imgsrc}
                            alt={project.alt}
                            tags={project.tags}
                            longDescription={project.longDescription}
                            meta={project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                            )}
                        />
                    ))}
                </div>
            </main>
            <Footer/>
        </div>
    )
}

export default Projects;
