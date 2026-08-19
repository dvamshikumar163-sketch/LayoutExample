import { useParams } from "react-router-dom";

const labData = {

    EEE: {
        "1-1": [
            "Chemistry Lab",
            "Problem Solving and Programming using Python Lab",
            "Robotics and Drones Lab",
            "Basic Electrical Engineering Lab"
        ],

        "1-2": [
            "Electromagnetic Theory and Quantum Mechanics Lab",
            "English Lab",
            "Engineering Graphics",
            "Digital Fabrication Workshop"
        ],

        "2-1": [
            "Data Structures using C Lab",
            "Electronic Devices Lab",
            "Network Analysis and Synthesis Lab"
        ],

        "2-2": [
            "Electrical Machines-I Lab",
            "Control Systems Lab",
            "Digital Electronics Lab",
            "Data Structures using C Lab"
        ],

        "3-1": [
            "Electrical Machines-II Lab",
            "Power Electronics Lab",
            "Microcontrollers and Applications Lab"
        ],

        "3-2": [
            "Power Systems Lab",
            "Electrical Drives Lab",
            "PE-2 Lab"
        ],

        "4-1": [
            "Electrical Simulation Lab"
        ],

        "4-2": [
            "Technical Seminar",
            "Project Part-II"
        ]
    },
    MECH: {
    "1-1": [
        "Chemistry Lab",
        "Problem Solving and Programming Lab",
        "Robotics & Drones Lab",
        "Basic Electrical Engineering Lab"
    ],

    "1-2": [
        "Mechanics and Materials Science Lab",
        "English Lab",
        "CAD and Drafting",
        "Digital Fabrication Lab"
    ],

    "2-1": [
        "Material Science and Metallurgy Lab",
        "Strength of Materials Lab",
        "Data Structures using Python Lab",
        "Heat Transfer Lab"
    ],

    "2-2": [
        "Computer Aided Machine Drawing",
        "Fluid Mechanics and Hydraulic Machines Lab",
        "Manufacturing Processes Lab",
        "Applied Thermodynamics Lab"
    ],

    "3-1": [
        "Dynamics and Vibrations Lab",
        "Metal Cutting and Machine Tool Engineering Lab",
        "CAD/CAM Lab",
        "Employability Skills Lab"
    ],

    "3-2": [
        "Metrology and Instrumentation Lab",
        "Thermal Engineering Lab",
        "Finite Element Analysis Lab"
    ],

    "4-1": [],

    "4-2": [
        "Technical Seminar"
    ]},
    CIVIL: {
    "1-1": [
        "Chemistry Lab",
        "Problem Solving and Programming using Python Lab",
        "Robotics and Drones Lab",
        "Basic Electrical Engineering Lab"
    ],

    "1-2": [
        "Mechanics and Materials Science Lab",
        "English Lab",
        "Engineering Graphics",
        "Digital Fabrication Workshop"
    ],

    "2-1": [
        "Computer Aided Drafting Lab",
        "Fluid Mechanics Lab"
    ],

    "2-2": [
        "Hydraulic Engineering Lab",
        "Surveying & Geomatics Lab",
        "Solid Mechanics Lab"
    ],

    "3-1": [
        "Transportation Engineering Lab",
        "Engineering Geology Lab"
    ],

    "3-2": [
        "Environmental Engineering Lab",
        "Geotechnical Engineering Lab"
    ],

    "4-1": [
        "Concrete Technology Lab",
        "Computer Applications Lab"
    ]},
    CSE: {
    "1-1": [
        "Optics and Semiconductor Physics Lab",
        "English Lab",
        "Problem Solving and Programming Lab",
        "CAD and Drafting",
        "Digital Fabrication Lab"
    ],

    "1-2": [
        "Chemistry Lab",
        "Object-Oriented Programming Lab",
        "Robotics & Drones Lab",
        "Basic Electrical Engineering Lab"
    ],

    "2-1": [
        "Data Structures and Algorithms Lab",
        "Basic Electronics and Sensors Lab",
        "Latex Lab"
    ],

    "2-2": [
        "Web Technologies Lab",
        "Database Systems Lab"
    ],

    "3-1": [
        "Computer Networks Lab",
        "Operating Systems Lab",
        "Case Tools Lab"
    ],

    "3-2": [
        "Compiler Design Lab",
        "Artificial Intelligence & Machine Learning Lab"
    ],

    "4-1": [
        "Information and Network Security Lab",
        "Natural Language Processing Lab"
    ],

    "4-2": []},
    ECE: {
        "1-1": [
            "Chemistry Lab",
            "Problem Solving and Programming using Python Lab",
            "Robotics and Drones Lab",
            "Basic Electrical Engineering Lab"
        ],

        "1-2": [
            "Electromagnetic Theory and Quantum Mechanics Lab",
            "English Lab"
        ],

        "2-1": [
            "Data Structures using C Lab",
            "Electronic Devices Lab",
            "Network Analysis and Synthesis Lab"
        ],

        "2-2": [
            "Analog Circuits Lab",
            "Digital System Design Lab",
            "Modelling and Simulation Lab",
            "Employability Skills"
        ],

        "3-1": [
            "Analog and Digital Communication Lab",
            "Digital Signal Processing Lab",
            "Linear and Digital Integrated Circuits Lab"
        ],

        "3-2": [
            "Microcontrollers Lab",
            "Microwave Engineering and Mobile Communication Lab",
            "Electronic Design and Automation Lab"
        ],

        "4-1": [
            "Computer Networks Lab",
            "IoT Lab"
        ],

        "4-2": []
    }
};

function Labs() {
    const { branch } = useParams();

    const semesters = labData[branch] || {};

    return (
        <div className="bg-slate-400 w-screen overflow-hidden h-screen">
            <h1 className="text-blach-500 font-semibold">{branch} Labs</h1>

            {Object.entries(semesters).map(([semester, labs]) => (
                <div key={semester}>
                    <h2>{semester}</h2>

                    {labs.map((lab, index) => (
                        <p classNam="font-semibold px-2 py-2" key={index}>
                            {index + 1}. {lab}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Labs;