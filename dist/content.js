// Home page copy. Paths in photos override the illustrated placeholders, e.g. arduino: "media/robot.webp".
const photos = {fdf:'media/fdf.png',twin:'media/pg6.webp'};
const intro = "I started with websites and kept asking what happens underneath. At 42 Wolfsburg, that curiosity took me from writing my own C library to keeping a multiplayer game in sync.";
const about = "There’s a point in a team project when everyone’s stuck and somebody finally asks the obvious question. I like being the person who asks it. I’m just as happy when a teammate spots something I’ve missed.";
const life = [
 ["volley","On the court","I’ve played volleyball for about ten years. My favourite part is turning a difficult save into a chance for a teammate to attack."],
 ["maker","At the makerspace","I like getting away from the screen to solder or try a 3D print. With a light tracker, I can see exactly what my code does just by moving a lamp."],
 ["people","With a new team","I’ll travel to another city to spend a weekend building something with people I’ve just met. That’s half the appeal of a hackathon for me."]
];
const updates = [
  [
    "Closer to the chip",
    "I plan to join the Embedded Piscine at 42 Berlin. I want to control a microcontroller directly in C and see how timers and interrupts change the way a device responds."
  ],
  [
    "Beyond C++98",
    "I learned C++98 at 42. For libftpp I’d like to revisit familiar library functions with modern C++ and see which parts I’d write differently today."
  ]
];
const journey = [
  [
    "2022–23",
    "My first shared codebase",
    "I moved from management into web development. On Wallet, I built part of the interface and helped organise the team’s work. I liked having a hand in both."
  ],
  [
    "2023–24",
    "From numbers to mountains",
    "At 42 Wolfsburg I started again with C. Writing my own string and memory functions seemed abstract until I needed them to turn a file full of numbers into a landscape I could rotate."
  ],
  [
    "2024–26",
    "Getting two sides to agree",
    "In Minishell, my parser and my teammate’s executor had to agree on what a command meant. Later, as tech lead on Tetra, I faced a similar question. How do we keep players and spectators looking at the same match?"
  ],
  [
    "2025–26",
    "Building for someone else",
    "At hackathons in Hannover and Berlin, I had to think like a farmer, a technician and a logistics planner. On the factory challenge, I helped turn a robot fault into a repair workflow we could explain to a jury. We placed third."
  ],
  [
    "Now",
    "From software to motion",
    "I finished the 42 core curriculum in July 2026 and spent four months working on a Python backend for speech translation. What keeps pulling me towards embedded work is the moment I move a light and see a motor respond to my code."
  ]
];
const milestones = [
  [
    "JavaScript · React · Redux",
    [
      "wallet",
      "ukraine"
    ]
  ],
  [
    "C · Memory management · MiniLibX",
    [
      "libft",
      "gnl",
      "fdf"
    ]
  ],
  [
    "Unix · TCP/IP · Socket.IO",
    [
      "shell",
      "irc",
      "tetra"
    ]
  ],
  [
    "Modbus · AI · Data quality",
    [
      "agri",
      "bcx",
      "twin"
    ]
  ],
  [
    "Python · C++ · Arduino · x86-64",
    [
      "coco",
      "arduino",
      "asm"
    ]
  ]
];
const reflections = {
  "shell": [
    "A first for me",
    "One merge, and it worked. Before we split up the work, we agreed on the C structs and what to call each field. We both checked how Bash handles tricky combinations of quotes, pipes and redirections. When we put our halves together, my parser handed his code exactly what it expected, in the right order."
  ],
  "asm": [
    "What I learned the hard way",
    "In C, I could read the condition right inside an if. In Assembly, je made me ask where the comparison had gone. Following the zero flag from cmp to je finally made the loop in my ft_strlen click."
  ],
  "fdf": [
    "What worked",
    "Once I could draw the map, I wanted to explore it. I added rotation around all three axes and a separate height control so I could exaggerate small differences in elevation without stretching the whole map."
  ]
};
const tracks={
 s:["Systems programming","#63adff"],a:["Algorithms & data structures","#ba9afa"],n:["Networking & communication","#56dab1"],
 e:["Embedded & robotics","#ffae6c"],b:["Backend & architecture","#60dcea"],u:["Frontend & UI","#ff99cb"],
 d:["DevOps & infrastructure","#ffd967"],i:["AI & data","#ff817f"],g:["Computer graphics","#eef4ff"]
};
const floors=["Early web","42 Wolfsburg","Personal projects","Hackathons","Work & startups"];
const featured=['arduino','fdf','tetra','irc','shell'];
const hacks=['agri','bcx','twin'];
// Ordered by first work, then planned items. Reorder here when dates are confirmed.
// id, title, floor, track keys, tools, format, contribution, outcome, public repo, status, short name
const projects=[
 ['web','First websites',0,'u','HTML CSS','Solo','I built responsive pages during my first web course.','Layouts that adapt from phone to desktop.','goit-markup-hw-08'],
 ['phone','Phonebook',0,'u','JavaScript React','Solo','I built forms and contact filtering with React.','A small contact manager for adding and finding people.','goit-react-hw-08-phonebook'],
 ['wallet','Wallet',0,'ub','JavaScript React Redux','Team','I worked on the React frontend and coordinated team tasks.','A shared view of personal income and expenses.','Wallet'],
 ['ukraine','Backend in Ukraine',4,'b','','Work','I gained my first backend experience in Ukraine.','My first professional work on the server side of a web application.',null,null,'Backend'],
 ['piscine','42 Piscine',1,'sa','C Shell','Solo','I learned C through daily exercises and peer review.','My first sustained practice with pointers and memory.','42-piscine'],
 ['libft','Libft',1,'sa','C','Solo','I wrote my own library of string, memory and list functions.','Reusable building blocks for later C projects.','libft'],
 ['printf','ft_printf',1,'s','C','Solo','I implemented formatted output using variable arguments.','A function that formats values as readable text.','ft_printf'],
 ['gnl','get_next_line',1,'sa','C','Solo','I managed buffered reads and kept unfinished lines between calls.','Read a file one line at a time.','get_next_line',null,'GNL'],
 ['born','Born2beroot',1,'sd','Linux Shell','Solo','I set up and administered a Linux virtual machine.','A server with user policies and monitoring.',null,null,'Born2beroot'],
 ['fdf','FdF',1,'ga','C MiniLibX','Solo','I built the viewer from scratch in C, including the map parser, line drawing and interactive camera controls.','A wireframe terrain viewer with two projections and rotation around all three axes.','FdF'],
 ['mini','Minitalk',1,'sn','C Unix','Solo','I encoded messages in Unix signals.','Two processes exchange text one bit at a time.','minitalk'],
 ['push','push_swap',1,'a','C','Solo','I used two stacks and a small set of moves to sort numbers.','Sorting with a strict limit on the operations available.','push_swap'],
 ['shell','Minishell',1,'s','C Unix','Team','I wrote the parser. It turns a line of text into commands, arguments and redirections for my teammate’s execution code.','Run commands, pass output between processes and redirect it to files in a custom Unix shell.','minishell'],
 ['philo','Philosophers',1,'sa','C Threads','Solo','I used threads, mutexes and a monitor to coordinate competing tasks.','A simulation of threads competing for shared resources.','philosophers',null,'Philo'],
 ['cube','cub3D',1,'g','C MiniLibX','Team','I supported the team by testing the game and fixing bugs.','A team-built 3D maze viewed from a player’s perspective.'],
 ['cpp','C++ modules 00–09',1,'sa','C++ STL','Solo','I completed ten modules on classes, memory, templates and algorithms.','A collection of exercises from object lifetimes to sorting.','cpp_modules',null,'C++ 00–09'],
 ['arduino','Arduino experiments',2,'ea','C++ Arduino Sensors Servos','Solo','I wired photoresistors to an Arduino and wrote the control logic for two servo motors.','A two-axis tracker that turns towards a moving light source.','arduino',null,'Arduino'],
 ['net','NetPractice',1,'n','TCP/IP','Solo','I configured routes and subnets to connect simulated hosts.','A set of small networks that can reach each other.','net_practice',null,'NetPractice'],
 ['docker','Inception',1,'dn','Docker Linux Nginx MariaDB','Solo','I configured the services and connected them through Docker Compose.','A self-hosted WordPress stack split across containers.','Inception'],
 ['irc','ft_irc',1,'nsb','C++ TCP/IP Sockets','Team','I worked on the server’s non-blocking event loop and IRC commands, then tested them with HexChat and pytest.','One C++ server handles multiple chat clients, channels and private messages.','ft_irc'],
 ['agri','AGRITECHNICA',3,'en','C++ Modbus','Team','I worked on Modbus communication between the sprayer simulation and the controller.','A simulator for testing how a field sprayer switches individual sections on and off.','agritechnika_bosch',null,'AGRITECHNICA'],
 ['tetra','Tetra · ft_transcendence',1,'bnu','JavaScript TypeScript Node.js Socket.IO React Docker','Team','As tech lead, I helped design the backend and co-built the game engine, matchmaking and spectator mode.','A multiplayer puzzle game where the server keeps every player and spectator in sync.','ft_transcendence',null,'Tetra'],
 ['bcx','Machine Whisperer',3,'i','','Team','I wrote the project documentation and helped pitch our prototype. We placed third.','An AI assistant that finds troubleshooting steps in machine manuals.','CodingWoolfs_BCX26',null,'BCX 26'],
 ['coco','COCO',4,'bi','Python','Team','I spent four months on the Python backend of a real-time speech translation prototype.','The prototype helps language learners find a missing word mid-conversation.'],
 ['twin','TrueTwin',3,'iu','','Team','I worked with team Pastiche on a logistics prototype at the Volkswagen × Databricks hackathon.','A dashboard that flags missing shipment data and shows who can fix it.'],
 ['asm','libasm',1,'s','Assembly NASM C','Solo','I started by implementing string length in x86-64 assembly.','Rewriting familiar library functions closer to the processor.','libasm','active'],
 ['embedded','Embedded Piscine',2,'es','C Microcontrollers','Planned','I plan to attend the Embedded Piscine at 42 Berlin.','My next focus is bare-metal C, registers, timers and interrupts.',null,'planned','Embedded']
].map(([id,name,floor,lines,tools,format,role,summary,repo,status,short],order)=>({id,name,floor,lines,tools:tools?tools.split(' '):[],format,role,summary,repo,status:status||'done',short:short||name,order}));
const eventInfo={agri:"Hannover · 2025",bcx:"BCX · 3rd place · Hannover 2026",twin:"VW × Databricks · 2nd place · Berlin 2026"};
// Add one or two real media files, or leave an empty slot for an illustration.
// Each item is [description, local path]. MP4 and WebM files play on demand.
const stories={
 fdf:[["The terrain viewer running on a sample height map.","media/fdf.png"]],
 twin:[["Shipment records at a glance.","media/pg6.webp"],["The prototype flags each error and assigns it to the person who can resolve it.","media/pg9.webp"]]
};
const notes={
 fdf:"I added independent height scaling, automatic rotation and a switch between isometric and orthographic views.",
 irc:"The server uses poll to check which sockets are ready, so an idle client doesn’t hold up the others.",
 tetra:"Players can enter quickplay, host a private room or watch a live match. Socket.IO carries inputs and server updates.",
 arduino:"I started with a single servo, then added a second axis so the tracker could follow changes in height as well as direction.",
 shell:"The first | is inside quotes, so it stays in the text. The second connects two commands. The word counter receives three words, including the literal |.",
 cpp:"I explored generic code in Array and iter, then compared how a sorting algorithm behaves with different containers in PmergeMe.",
 docker:"NGINX receives requests, WordPress runs the application and MariaDB stores the data. Each runs in a separate container.",
 push:"The program prints its moves. That makes it possible to measure how much work a sorting strategy needs.",
 asm:"I started with ft_strlen and followed the processor’s flags to understand when a conditional jump is taken."
};

// Hand-picked media. A third entry on a video slide supplies its poster.
const mediaAlt = {};
if (includeMedia) {
 const gallery = name => 'media/gallery/' + name;
 Object.assign(photos, {
  bcx: gallery('workshop.webp'), twin: gallery('pastiche.webp'),
  arduino: gallery('tracker.webp'), volley: gallery('court.webp'),
  maker: gallery('tracker.webp'), camp: gallery('camp.webp')
 });
 Object.assign(mediaAlt, {
  bcx: 'The Machine Whisperer team gathered around a worktable at BCX.',
  twin: 'Team Pastiche on stage with the second-place certificate.',
  arduino: 'The two-axis light tracker on the workbench.',
  volley: 'A jump serve on an indoor volleyball court.',
  maker: 'The sensors, breadboard and wiring of the light tracker.',
  camp: 'A camping chair, a dog and a sunny patch of forest.'
 });
 life[2] = ['camp','Out in the woods','A camping chair, a patch of sun and a dog who’s very sure my hand belongs on their head.'];
 stories.fdf = [['The terrain viewer running on a sample height map.',gallery('fdf.mp4'),photos.fdf]];
 stories.arduino = [
  ['Move the light and the tracker turns to follow it. Two servos let it look up and down as well as left and right.',gallery('tracker.mp4'),gallery('tracker.webp')],
  ['Turn the dial to change the LED brightness. The LCD shows the percentage as it changes.',gallery('lcd.mp4'),gallery('lcd.webp')]
 ];
 stories.bcx = [
  ['A technician sees a fault on a robot arm and can start the assistant right from the alert.',gallery('prototype.webp')],
  ['Our proposed workflow takes a technician from an error code and a photo to a repair plan and a report.',gallery('workflow.webp')],
  ['How the team connected a React and TypeScript interface to Amazon Bedrock AgentCore and MongoDB Atlas.',gallery('architecture.webp')],
  ['The BCX awards in Hannover. Our team took third place.',gallery('winners.webp')]
 ];
 stories.twin = [
  ['One delivery, three records. The order, the transport update and the delivery note have to agree.',gallery('shipment.webp')],
  ...stories.twin,
  ['Team Pastiche placed second in the Data Quality Cockpit challenge at the Volkswagen × Databricks hackathon.',gallery('pastiche.webp')]
 ];
}
