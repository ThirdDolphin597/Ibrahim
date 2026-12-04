const blogPosts = [
    {
        id: 18,
        category: "Project",
        date: "Dec 4, 2026",
        dateSort: new Date("2026-12-04"),
        title: "Working on the Compact Carabiner",
        description: "Continuing work on the compact, carbide-tipped utility carabiner and refining the part for manufacturing.",
        image: "images/blog/post18-carabiner-1203.jpg",
        contentFile: "blog/post-18.html"
    },
    {
        id: 17,
        category: "Project",
        date: "Nov 20, 2026",
        dateSort: new Date("2026-11-20"),
        title: "Building a Ski Bike and a Compact Carabiner",
        description: "Starting a ski bike as a science fair project and designing a compact, waterjet-cut utility carabiner.",
        image: "images/placeholder.webp",
        contentFile: "blog/post-17.html"
    },
    {
        id: 16,
        category: "Project",
        date: "Oct 15, 2026",
        dateSort: new Date("2026-10-15"),
        title: "The Next Sunk Robotics ROV and a Few Side Quests",
        description: "Planning how to optimize Tim's ROV design, learning hydrodynamics and CFD, and helping laser-cut a temporary acrylic window and finish a camera mount.",
        image: "images/blog/post16-cfd.webp",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-16.html"
    },
    {
        id: 15,
        category: "Project",
        date: "Oct 1, 2026",
        dateSort: new Date("2026-10-01"),
        title: "More Time in the Machine Shop",
        description: "Spending more time in the machine shop, making two aluminum rings, and programming circular cuts for a Turner's cube.",
        image: "images/blog/post15-hybrid-mill.jpg",
        imagePosition: "50% 48%",
        contentFile: "blog/post-15.html"
    },
    {
        id: 14,
        category: "Project",
        date: "Sep 17, 2026",
        dateSort: new Date("2026-09-17"),
        title: "Updating the Rear Shock Stand and Tool Pouch Mount",
        description: "Deciding whether to cut or reprint the rear shock stand and updating the bike tool pouch mount with new dimensions and Velcro straps.",
        image: "images/blog/newstand1.png",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-14.html"
    },
    {
        id: 13,
        category: "Project",
        date: "Sep 10, 2026",
        dateSort: new Date("2026-09-10"),
        title: "Biking Projects: Rear Shock Stand and Tool Pouch Mount",
        description: "Trying Fusion Assistant and working on two small bike projects: a display stand for a broken rear shock and a transferable tool pouch mount.",
        image: "images/blog/glovebox1.png",
        imageFit: "contain",
        imageBackground: "#b2b2b2",
        contentFile: "blog/post-13.html"
    },
    {
        id: 12,
        category: "Recap",
        date: "June 17, 2026",
        dateSort: new Date("2026-06-17"),
        title: "Mid-Year 2026 Recap: A Year of Robotics, PCBs, and Innovation",
        description: "A comprehensive summary of my first half of 2026—from LED lightbox design and manufacturing to building a competitive sumo bot robot with autonomous edge detection.",
        image: "images/blog/sumobotproto.jpg",
        imagePosition: "50% 42%",
        contentFile: "blog/post-12.html"
    },
    {
        id: 9,
        category: "Project",
        date: "Apr 9, 2026",
        dateSort: new Date("2026-04-09"),
        title: "Finishing the Lightbox and Designing a Camera Cage",
        description: "Brief description of what this post is about.",
        image: "images/blog/rig2.jpg",
        imagePosition: "50% 44%",
        contentFile: "blog/post-9.html"
    },
    {
        id: 8,
        category: "Project",
        date: "Mar 19, 2026",
        dateSort: new Date("2026-03-19"),
        title: "LED Lightbox Project: Remaking the PCB and Reassembly",
        description: "Discovering the hall effect sensor issue, remaking the PCB with the pull-up resistor fix, and reassembling the project.",
        image: "images/blog/edgetest.jpg",
        imagePosition: "50% 48%",
        contentFile: "blog/post-8.html"
    },
    {
        id: 7,
        category: "Project",
        date: "Mar 12, 2026",
        dateSort: new Date("2026-03-12"),
        title: "LED Lightbox Project: Milling, Soldering, and Assembly",
        description: "Milling the final PCB, soldering components, 3D printing the enclosure, and fitting everything together.",
        image: "images/blog/trayassembly.jpg",
        imagePosition: "50% 38%",
        contentFile: "blog/post-7.html"
    },
    {
        id: 6,
        category: "Project",
        date: "Mar 5, 2026",
        dateSort: new Date("2026-03-05"),
        title: "LED Lightbox Project: Finalizing the 3D Model",
        description: "Finalizing the enclosure design, perfecting the internal layout, and preparing the model for 3D printing.",
        image: "images/blog/Lightbox3.png",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-6.html"
    },
    {
        id: 5,
        category: "Project",
        date: "Feb 5, 2026",
        dateSort: new Date("2026-02-05"),
        title: "LED Lightbox: Creating the Box and Finalizing the PCB",
        description: "Finalizing the physical design, testing the complete system, and preparing for final installation.",
        image: "images/blog/newpcb.png",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-5.html"
    },
    {
        id: 4,
        category: "Project",
        date: "Jan 29, 2026",
        dateSort: new Date("2026-01-29"),
        title: "LED Lightbox Project: Final Code & Hall Effect Sensor Integration",
        description: "Integrating a hall effect sensor to replace the mechanical button with a contactless activation method.",
        image: "images/blog/examplecode.png",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-4.html"
    },
    {
        id: 3,
        category: "Project",
        date: "Jan 22, 2026",
        dateSort: new Date("2026-01-22"),
        title: "LED Lightbox Project: Cleaning Up the Code",
        description: "Recent developments and improvements made to the project.",
        image: "images/blog/code.png",
        imageFit: "contain",
        imageBackground: "#ffffff",
        contentFile: "blog/post-3.html"
    },
    {
        id: 2,
        category: "Project",
        date: "Jan 15, 2026",
        dateSort: new Date("2026-01-15"),
        title: "LED Lightbox Project: Remaking the PCB",
        description: "Challenges faced and solutions implemented while remaking the PCB for the LED lightbox project.",
        image: "images/blog/solder.jpg",
        imagePosition: "50% 55%",
        contentFile: "blog/post-2.html"
    },
    {
        id: 1,
        category: "Project",
        date: "Jan 8, 2026",
        dateSort: new Date("2026-01-08"),
        title: "LED Lightbox Project: PCB Design and Milling",
        description: "A journey through designing and milling a custom PCB for an embedded electronics project, including prototyping on breadboard, schematic design, and the manufacturing process.",
        image: "images/blog/milll.jpg",
        imagePosition: "50% 52%",
        contentFile: "blog/post-1.html"
    }
];

// Sort posts by date (newest first) - this ensures the newest post is always at the top
blogPosts.sort((a, b) => b.dateSort - a.dateSort);