const blogPosts = [
    {
        id: 19,
        category: "Blog",
        date: "Dec 17, 2026",
        dateSort: new Date("2026-12-17"),
        title: "A Camera Stand Tube and a Shop Tool Holder",
        description: "Turning a tube for my camera stand and making a holder for the shop's lathe tools.",
        image: "images/blog/camera-stand-tube-lathe-cutting.webp",
        contentFile: "blog/post-19.html"
    },
    {
        id: 18,
        category: "Project",
        date: "Dec 4, 2026",
        dateSort: new Date("2026-12-04"),
        title: "Working on the Compact Carabiner",
        description: "Continuing work on the compact, carbide-tipped utility carabiner and refining the part for manufacturing.",
        image: "images/blog/carabiner-metal-prototype-in-vise.webp",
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
        image: "images/blog/rov-cfd-workstation.webp",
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
        image: "images/blog/turners-cube-hybrid-mill.webp",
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
        image: "images/blog/rear-shock-revised-stand-side-cad.webp",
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
        image: "images/blog/bike-tool-pouch-mount-cad.webp",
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
        image: "images/blog/sumo-bot-chassis-prototype.webp",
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
        image: "images/blog/camera-rig-lens-and-light.webp",
        imagePosition: "50% 44%",
        contentFile: "blog/post-9.html"
    },
    {
        id: 8,
        category: "Project",
        date: "Mar 19, 2026",
        dateSort: new Date("2026-03-19"),
        title: "LED Lightbox Project: Remaking the PCB and Reassembly",
        description: "Discovering the Hall effect sensor issue, remaking the PCB with the pull-up resistor fix, and reassembling the project.",
        image: "images/blog/lightbox-laser-etch-tests.webp",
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
        image: "images/blog/lightbox-assembled-electronics-tray.webp",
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
        image: "images/blog/lightbox-tray-layout.webp",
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
        image: "images/blog/lightbox-hall-sensor-board-cad.webp",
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
        description: "Integrating a Hall effect sensor to replace the mechanical button with a contactless activation method.",
        image: "images/blog/lightbox-hall-sensor-code.webp",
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
        image: "images/blog/lightbox-led-control-code.webp",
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
        image: "images/blog/lightbox-prototype-board-soldering.webp",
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
        image: "images/blog/lightbox-pcb-milling-machine.webp",
        imagePosition: "50% 52%",
        contentFile: "blog/post-1.html"
    }
];

// Sort posts by date (newest first) - this ensures the newest post is always at the top
blogPosts.sort((a, b) => b.dateSort - a.dateSort);

// Each slug names one editable HTML article in static/blog/projects.
const blogProjects = [
    { slug: 'compact-carabiner', title: 'Carabiner', posts: [17, 18], cover: 'carabiner-metal-prototype-in-vise.webp', description: 'Prototyping a carbide-tipped carabiner and figuring out which cuts the waterjet could make.' },
    { slug: 'ski-bike', title: 'Ski Bike', posts: [17], cover: 'weekly-ski-bike-render.webp', date: 'Dec 10, 2026', dateSort: new Date('2026-12-10'), imageFit: 'contain', imageBackground: '#ffffff', imagePosition: '50% 50%', description: 'Designing a bike that rides on skis, from the frame geometry to the shocks and sensors.' },
    { slug: 'sunk-rov', unlisted: true, title: 'Sunk Robotics ROV', posts: [16], cover: 'rov-cfd-workstation.webp', description: 'Exploring how water flows around the ROV and working on its acrylic window and camera mount.' },
    { slug: 'aluminum-rings', title: 'Aluminum Rings', posts: [14, 15], cover: 'aluminum-ring-first-prototype.webp', description: 'Learning to use the lathe by turning two practice rings from aluminum.' },
    { slug: 'turners-cube', title: "Machining a Turner's Cube", posts: [15], cover: 'turners-cube-finished-in-vise.webp', description: 'Taking a shop drawing to the hybrid mill and programming the circular cuts for a Turner’s cube.' },
    { slug: 'screw-and-bolt', title: 'Screw and Bolt', posts: [15], cover: 'bolt-hex-stock-and-reference.webp', description: 'Planning a matching screw and bolt for the next machining project, starting with hex stock.' },
    { slug: 'rear-shock-stand', title: 'Rear Shock Display Stand', posts: [13, 14], cover: 'rear-shock-final-detail.webp', description: 'Trying Fusion Assistant, modeling a stand for a broken bike shock, and testing the fit of the first print.' },
    { slug: 'tool-pouch', unlisted: true, title: 'Bike Tool Pouch Mount', posts: [13, 14], cover: 'bike-tool-pouch-strap-slots.webp', description: 'Reworking the dimensions and Velcro straps so a tool pouch can move between bikes.' },
    { slug: 'led-lightbox', title: 'LED Lightbox', posts: [1, 2, 3, 4, 5, 6, 7, 8, 9], cover: 'lightbox-finished-edge-logo.webp', description: 'Building the lightbox from its first breadboard circuit through PCB revisions, sensor debugging, and final assembly.' },
    { slug: 'camera-cage', title: 'Camera Cage and Handle', posts: [9], cover: 'camera-rig-lens-and-light.webp', description: 'Designing a camera cage and handle, revising the fit, and planning the waterjet cuts.' },
    { slug: 'sumo-bot', title: 'Sumo Bot', posts: [12], startMonth: '2026-04', cover: 'sumo-bot-chassis-prototype.webp', description: 'Building and testing an autonomous sumo bot, from drivetrain traction to detecting the edge of the ring.' },
].map(project => {
    const sources = blogPosts.filter(post => project.posts.includes(post.id));
    const first = sources[sources.length - 1];
    const dateSort = project.dateSort || (project.startMonth ? new Date(project.startMonth) : first.dateSort);
    const date = project.date || (project.startMonth
        ? dateSort.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
        : first.date);
    const image = project.cover ? `images/blog/${project.cover}` : 'images/placeholder.webp';
    return {
        ...(image === sources[0].image ? sources[0] : {}),
        ...project, image, category: 'Project', date, dateSort,
        contentFile: `blog/projects/${project.slug}.html`
    };
}).sort((a, b) => b.dateSort - a.dateSort);