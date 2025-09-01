const syllabus = {
    physics: [
        "Unit and Measurement", "Kinematics", "NLM", "Friction", "Circular Motion", 
        "Work Power Energy", "Center of Mass", "Rotation", "Machenical Properties of solid", 
        "Heat Transfer and Calorimetry", "Thermodynamics", "SHM", "Mehcenical Properties of Fluid", 
        "Wave", "Gravitaiton", "Electrostatics", "Current Electricity", 
        "Capacitor", "Moving Charge and Magnetism", "EMI", "AC", 
        "EMW", "Mordern Physics", "Semiconductor","Wave Optics", 
        "Ray Optics",
    ],
    chemistry: {
        "Physical Chemistry": [
            "Some Basic Concept of Chemistory", "Structure of Atom", "Thermodynamics","Chemical Equilibrium","Ionic Equilibrium","Redox",
            "Solutions","ElectroChemistry","Chemical Kinatics"
        ],
        "Organic Chemistry": [
            "IUPAC", "GOC", "Isomerism","Hydrocarbon","Haloalkanes and Haloarenes","Alkohals,Phenols and Ethers","Aldehydes Ketones and Carboxylic Acid",
            "Amines","Biomolecules","Purification"
        ],
        "Inorganic Chemistry": [
            "Periodic Table","Chemical Bondings" ,"Coordination Compounds","p Block Elements", "d and f Block Elements" , "Salt Analysis"
        ]
    },
    maths: [
        "Basic Maths", "Set Theory", "Relation and Function", "Trignometry", "Quadratic Equations","Complex Number","PnC","Sequence and Series","Binomial Theoreum",
        "Straight Lines","Circle", "Determinents","Metrices","Inverse Trignometry","Limits Continuity and Differentiability","Differentation","AOD","Indifinite Intigration",
        "Definite Integration","Area Under Curve","Differential Equation","Vector","3D","Probability"
    ]
};

const syllabusDetails = {
    "Physics and Measurement": ["Theory","Notes", "Modules", "PYQ", "MIQ"],
    "Kinematics": ["Theory","Notes", "Modules", "PYQ", "MIQ"],
    // Add all chapters here as before
};

function loadChapters() {
    const subject = document.getElementById('subjectSelect').value;
    const chapterList = document.getElementById('chapterList');
    chapterList.innerHTML = ''; // Clear any previous content

    if (subject) {
        if (subject === "chemistry") {
            loadChemistryChapters();
        } else {
            loadSubjectChapters(subject);
        }
    }
}

// Load chapters for Physics and Maths
function loadSubjectChapters(subject) {
    const chapters = syllabus[subject];
    chapters.forEach(chapter => {
        const chapterItem = createChapterItem(chapter);
        document.getElementById('chapterList').appendChild(chapterItem);
    });
}

// Load Chemistry chapters, categorized into Physical, Organic, and Inorganic
function loadChemistryChapters() {
    const chemistryList = syllabus.chemistry;
    for (let section in chemistryList) {
        const sectionDiv = document.createElement('div');
        sectionDiv.classList.add('subsection');
        sectionDiv.textContent = section;
        sectionDiv.onclick = () => toggleSectionContent(section);
        
        const sectionContent = document.createElement('div');
        sectionContent.classList.add('subsection-content');
        sectionContent.id = `${section}-content`;
        
        chemistryList[section].forEach(chapter => {
            const chapterItem = createChapterItem(chapter);
            sectionContent.appendChild(chapterItem);
        });
        
        sectionDiv.appendChild(sectionContent);
        document.getElementById('chapterList').appendChild(sectionDiv);
    }
}

// Toggle visibility of the chemistry subsection
function toggleSectionContent(section) {
    const content = document.getElementById(`${section}-content`);
    content.classList.toggle('show');
}

// Create chapter items with checkboxes
function createChapterItem(chapter) {
    const chapterItem = document.createElement('div');
    chapterItem.classList.add('chapter-item');
    
    const chapterTitle = document.createElement('h3');
    chapterTitle.textContent = chapter;
    chapterItem.appendChild(chapterTitle);
    
    const options = syllabusDetails[chapter] || ["Theory","Notes", "Modules","PYQ", "MIQ"];
    const checkboxContainer = document.createElement('div');
    checkboxContainer.classList.add('checkbox-options');
    
    options.forEach(option => {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `${chapter}-${option}`;
        checkbox.checked = loadProgress(chapter, option);
        const label = document.createElement('label');
        label.setAttribute('for', checkbox.id);
        label.textContent = option;
        checkboxContainer.appendChild(checkbox);
        checkboxContainer.appendChild(label);
        
        // Add event listener to save progress when checked
        checkbox.addEventListener('change', () => saveProgress(chapter, option, checkbox.checked));
    });

    chapterItem.appendChild(checkboxContainer);
    return chapterItem;
}

// Save progress to localStorage
function saveProgress(chapter, option, isChecked) {
    const progress = JSON.parse(localStorage.getItem('progress')) || {};
    if (!progress[chapter]) progress[chapter] = {};
    progress[chapter][option] = isChecked;
    localStorage.setItem('progress', JSON.stringify(progress));
}

// Load progress from localStorage
function loadProgress(chapter, option) {
    const progress = JSON.parse(localStorage.getItem('progress')) || {};
    return progress[chapter] && progress[chapter][option] || false;
}
