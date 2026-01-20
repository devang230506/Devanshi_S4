/**
 * Central Data Store for Multi-College Architecture
 * Contains data for 7 colleges, each with multiple fields.
 */

const CAMPUS_DATA = {
    "1": {
        name: "SDJ International College",
        id: "1",
        fields: {
            "BCA": {
                name: "BCA",
                departments: [
                    { name: "Computer Science", head: "Dr. A. Sharma", description: "Focus on software dev.", icon: "fa-laptop-code", courses: ["Java", "Python", "Web Dev"] },
                    { name: "IT Management", head: "Prof. B. Patel", description: "Managing IT infra.", icon: "fa-network-wired", courses: ["Networking", "Cyber Security"] }
                ],
                faculty: [
                    { name: "Dr. Amit Shah", designation: "Professor", department: "Computer Science", email: "amit@sdj.edu", image: "https://randomuser.me/api/portraits/men/1.jpg" },
                    { name: "Prof. Neha Gupta", designation: "Assistant Professor", department: "IT Management", email: "neha@sdj.edu", image: "https://randomuser.me/api/portraits/women/2.jpg" }
                ],
                events: [
                    { title: "Tech Fest 2026", type: "Symposium", date: "2026-03-15", time: "10:00 AM", location: "Auditorium", description: "Annual tech gathering." },
                    { title: "Coding Bootcamp", type: "Workshop", date: "2026-02-20", time: "09:00 AM", location: "Lab 2", description: "Learn React in a day." }
                ],
                resources: [
                    { title: "Java Programming Guide", subject: "Java", category: "E-Book", size: "2.5 MB", link: "#" },
                    { title: "DBMS Notes", subject: "Database", category: "Notes", size: "1.2 MB", link: "#" }
                ]
            },
            "BBA": {
                name: "BBA",
                departments: [
                    { name: "Business Admin", head: "Dr. C. Mehta", description: "Core business principles.", icon: "fa-briefcase", courses: ["Marketing", "HR", "Finance"] }
                ],
                faculty: [
                    { name: "Dr. Rajeev Kumar", designation: "HOD", department: "Business Admin", email: "rajeev@sdj.edu", image: "https://randomuser.me/api/portraits/men/3.jpg" }
                ],
                events: [
                    { title: "Biz Quiz", type: "Competition", date: "2026-04-10", time: "11:00 AM", location: "Seminar Hall", description: "Business quiz for students." }
                ],
                resources: [
                    { title: "Marketing 101", subject: "Marketing", category: "E-Book", size: "3.0 MB", link: "#" }
                ]
            }
        }
    },
    "2": {
        name: "Bhagwan Mahavir College of Computer Application",
        id: "2",
        fields: {
            "BCA": {
                name: "BCA",
                departments: [
                    { name: "Application Dev", head: "Dr. X. Ray", description: "Building modern apps.", icon: "fa-mobile-alt", courses: ["Android", "iOS", "Flutter"] }
                ],
                faculty: [
                    { name: "Prof. S. Singh", designation: "Lecturer", department: "Application Dev", email: "singh@bmc.edu", image: "https://randomuser.me/api/portraits/men/4.jpg" }
                ],
                events: [
                    { title: "Appathon", type: "Hackathon", date: "2026-05-05", time: "24 Hours", location: "Main Hall", description: "Build an app in 24 hours." }
                ],
                resources: [
                    { title: "Android Basics", subject: "Mobile Dev", category: "Video", size: "100 MB", link: "#" }
                ]
            },
            "MCA": {
                name: "MCA",
                departments: [
                    { name: "Advanced Computing", head: "Dr. Y. Z. Lee", description: "Masters level research.", icon: "fa-server", courses: ["AI", "ML", "Big Data"] }
                ],
                faculty: [
                    { name: "Dr. Alan Turing (Guest)", designation: "Visiting Professor", department: "Advanced Computing", email: "alan@bmc.edu", image: "https://randomuser.me/api/portraits/men/5.jpg" }
                ],
                events: [
                    { title: "AI Summit", type: "Conference", date: "2026-06-12", time: "09:00 AM", location: "Virtual", description: "Future of AI." }
                ],
                resources: [
                    { title: "Machine Learning Thesis", subject: "AI", category: "Paper", size: "500 KB", link: "#" }
                ]
            }
        }
    },
    "3": {
        name: "CK Pithawalla College of Engineering and Technology",
        id: "3",
        fields: {
            "Civil Engineering": {
                name: "Civil Engineering",
                departments: [
                    { name: "Structural Eng", head: "Dr. P. Desai", description: "Building robust structures.", icon: "fa-drafting-compass", courses: ["Mechanics", "Design"] }
                ],
                faculty: [
                    { name: "Er. M. Patel", designation: "Associate Professor", department: "Structural Eng", email: "patel@ck.edu", image: "https://randomuser.me/api/portraits/men/6.jpg" }
                ],
                events: [
                    { title: "Bridge Design Challenge", type: "Competition", date: "2026-02-15", time: "10:00 AM", location: "Grounds", description: "Build the strongest bridge." }
                ],
                resources: [
                    { title: "Strength of Materials", subject: "Civil", category: "E-Book", size: "5.0 MB", link: "#" }
                ]
            },
            "Computer Engineering": {
                name: "Computer Engineering",
                departments: [
                    { name: "Software Eng", head: "Dr. K. Nair", description: "Engineering reliable software.", icon: "fa-code", courses: ["SDLC", "Agile"] }
                ],
                faculty: [
                    { name: "Prof. J. Doe", designation: "Assistant Professor", department: "Software Eng", email: "jane@ck.edu", image: "https://randomuser.me/api/portraits/women/7.jpg" }
                ],
                events: [
                    { title: "Code Warriors", type: "Contest", date: "2026-03-20", time: "02:00 PM", location: "Lab 3", description: "Competitive coding." }
                ],
                resources: [
                    { title: "Agile Manifesto", subject: "Software Eng", category: "Article", size: "200 KB", link: "#" }
                ]
            }
        }
    },
    "4": {
        name: "SPB College of Commerce",
        id: "4",
        fields: {
            "BCOM": {
                name: "BCOM",
                departments: [
                    { name: "Accountancy", head: "Dr. S. Shah", description: "Financial tracking.", icon: "fa-calculator", courses: ["Taxation", "Auditing"] }
                ],
                faculty: [
                    { name: "CA. R. Mehta", designation: "Lecturer", department: "Accountancy", email: "mehta@spb.edu", image: "https://randomuser.me/api/portraits/men/8.jpg" }
                ],
                events: [
                    { title: "Tax Seminar", type: "Seminar", date: "2026-01-25", time: "11:00 AM", location: "Hall A", description: "Understanding new tax regime." }
                ],
                resources: [
                    { title: "Accounting Standards", subject: "Accounts", category: "Notes", size: "1.0 MB", link: "#" }
                ]
            }
        }
    },
    "5": {
        name: "Sir PT Sarvajanik College of Science",
        id: "5",
        fields: {
            "Chemistry": {
                name: "Chemistry",
                departments: [
                    { name: "Organic Chemistry", head: "Dr. H. Bhabha", description: "Study of carbon compounds.", icon: "fa-flask", courses: ["Polymers", "Drugs"] }
                ],
                faculty: [
                    { name: "Dr. Marie C.", designation: "Professor", department: "Organic Chemistry", email: "marie@pt.edu", image: "https://randomuser.me/api/portraits/women/9.jpg" }
                ],
                events: [
                    { title: "Science Fair", type: "Exhibition", date: "2026-02-28", time: "09:00 AM", location: "Campus Garden", description: "Projects on sustainability." }
                ],
                resources: [
                    { title: "Periodic Table Specs", subject: "Chemistry", category: "Chart", size: "1 MB", link: "#" }
                ]
            },
            "Physics": {
                name: "Physics",
                departments: [
                    { name: "Theoretical Physics", head: "Dr. S. Hawking", description: "Understanding the universe.", icon: "fa-atom", courses: ["Quantum Mechanics", "Relativity"] }
                ],
                faculty: [
                    { name: "Dr. Albert E.", designation: "Professor", department: "Theoretical Physics", email: "albert@pt.edu", image: "https://randomuser.me/api/portraits/men/10.jpg" }
                ],
                events: [],
                resources: []
            }
        }
    },
    "6": {
        name: "SMC Commerce College",
        id: "6",
        fields: {
            "BCOM": {
                name: "BCOM",
                departments: [
                    { name: "Economics", head: "Dr. A. Sen", description: "Market dynamics.", icon: "fa-chart-line", courses: ["Micro", "Macro"] }
                ],
                faculty: [
                    { name: "Prof. Manmohan", designation: "Lecturer", department: "Economics", email: "man@smc.edu", image: "https://randomuser.me/api/portraits/men/11.jpg" }
                ],
                events: [
                    { title: "Budget Analysis", type: "Discussion", date: "2026-02-02", time: "10:00 AM", location: "Conf Room", description: "Analyzing the Union Budget." }
                ],
                resources: [
                    { title: "Eco 101", subject: "Economics", category: "E-Book", size: "4 MB", link: "#" }
                ]
            }
        }
    },
    "7": {
        name: "sascma eng med college",
        id: "7",
        fields: {
            "BCA": {
                name: "BCA",
                departments: [
                    { name: "Web Tech", head: "Dr. Tim B.", description: "World Wide Web.", icon: "fa-globe", courses: ["HTML5", "CSS3", "JS"] }
                ],
                faculty: [
                    { name: "Prof. Brendan E.", designation: "Professor", department: "Web Tech", email: "brendan@sascma.edu", image: "https://randomuser.me/api/portraits/men/12.jpg" }
                ],
                events: [
                    { title: "JS Conf", type: "Conference", date: "2026-06-01", time: "09:00 AM", location: "Hall 1", description: "All about JavaScript." }
                ],
                resources: [
                    { title: "Eloquent JS", subject: "JS", category: "E-Book", size: "3 MB", link: "#" }
                ]
            },
            "BCOM": {
                name: "BCOM",
                departments: [
                    { name: "Commerce Stats", head: "Dr. P. C. M.", description: "Data for business.", icon: "fa-chart-pie", courses: ["Probability", "Regression"] }
                ],
                faculty: [
                    { name: "Dr. Fisher", designation: "Lecturer", department: "Commerce Stats", email: "fisher@sascma.edu", image: "https://randomuser.me/api/portraits/men/13.jpg" }
                ],
                events: [
                    { title: "Data Day", type: "Workshop", date: "2026-07-11", time: "10:00 AM", location: "Lab 1", description: "Excel for Business." }
                ],
                resources: [
                    { title: "Stats Formulae", subject: "Statistics", category: "Cheat Sheet", size: "500 KB", link: "#" }
                ]
            },
            "Engineering": {
                name: "Engineering",
                departments: [{ name: "Mechanical", head: "Dr. Watt", description: "Machines and heat.", icon: "fa-cogs", courses: ["Thermodynamics", "Robotics"] }],
                faculty: [{ name: "Prof. Diesel", designation: "HOD", department: "Mechanical", email: "diesel@sascma.edu", image: "https://randomuser.me/api/portraits/men/14.jpg" }],
                events: [{ title: "RoboRace", type: "Contest", date: "2026-08-20", time: "03:00 PM", location: "Playground", description: "Race your bots." }],
                resources: [{ title: "Thermodynamics Laws", subject: "Mechanical", category: "Poster", size: "2 MB", link: "#" }]
            }
        }
    }
};
