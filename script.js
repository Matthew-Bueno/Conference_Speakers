const speakers = [
    {
        name: 'Dr. Sarah Chen',
        picture: '😀',
        title: 'Chief AI Researcher TechVisionLabs',
        biography: 'Dr. Chen is a leading expert in machine learning with over 15 years of experience. She has published more than 50 papers on neural networks and AI ethics.',
        topic: 'The Future of Ethical AI Development',
        expertise: 'Machine Learning & AI Ethics',
        website: 'sarahchen.tech',
        twitter: '@sarahchen_ai',
        linkedIn: 'linkedIn.com/in/sarahchen',
    },
    {
        name: 'Marcus Rodriguez',
        picture: '😀',
        title: 'Founder & CEO GreenTech Innovations',
        biography: 'Marcus is a serial entrepreneur passionate about sustainable technology. He has founded three successful startups focused on clean energysolutions.',
        topic: 'Building Sustainable Startups in a Digital Age',
        expertise: 'Entrepreneurs hip & Sustainability',
        website: 'greentech-innovations.com',
        twitter: '@marcusrod',
        linkedIn: 'linkedIn.com/in/marcusrodriguez',
    },
    {
        name: 'Dr. Amara Okafor',
        picture: '😀',
        title: 'Director of Cybersecurity SecureNet Solutions',
        biography: 'Dr. Okafor specializes in cybersecurity and threat intelligence. She advises governments and Fortune 500 companies on digital security strategies.',
        topic: 'Protecting Your Digital Assets: Modern Cybersecurity Strategies',
        expertise: 'Cybersecurity & Threat Intelligence',
        website: 'amaraokafor.com',
        twitter: '@amara_security',
        linkedIn: 'linkedIn.com/in/amaraokafor',
    },
    {
        name: 'JamesPatterson',
        picture: '😀',
        title: 'Head of speaker Design Design First Studio',
        biography: 'James has led design teams at major tech companies for over a decade. His work has won multiple design awards and shaped user experiences for millions.',
        topic: 'Human-Centered Design in the Age of AI',
        expertise: 'UX Design & speaker Strategy',
        website: 'jpatterson-design.com',
        twitter: '@jpatterson_ux',
        linkedIn: 'linkedIn.com/in/jamespatterson',
    },
    {
        name: 'Dr. Priya Sharma',
        picture: '😀',
        title: 'VP of Data Science Analytics Corp',
        biography: 'Dr. Sharma leads data science initiatives that drive business transformation. Shes known for making complex data accessible and actionable.',
        topic: 'Data-Driven Decision Making: From Insights to Impact',
        expertise: 'Data Science & Business Analytics',
        website: 'priyasharma-analytics.com',
        twitter: '@priya_data',
        linkedIn: 'linkedIn.com/in/priyasharma',
    },
    {
        name: 'Alex Thomps on',
        picture: '😀',
        title: 'Blockchain Architect CryptoChain Technologies',
        biography: 'Alex is a pioneer in blockchain technology and decentralized systems. Hes contributed to several major blockchain protocols and advises on Web3 strategies.',
        topic: 'Blockchain Beyond Cryptocurrency: Real-World Applications',
        expertise: 'Blockchain & Web3',
        website: 'alexthompson.io',
        twitter: '@alexthompson_bc',
        linkedIn: 'linkedIn.com/in/alexthompson',
    },
]

function displayspeakers(){

    const grid = document.getElementById('speakersGrid');
    let html = '';
    for(let i = 0; i<speakers.length; i++){
        const speaker = speakers[i];
        html+= `
        <div class='speaker-card'>
            <div class='speaker-picture'>${speaker.picture}</div>
            ${speaker.name}
            <div calss='speaker-title'>${speaker.title}</div>
            <div class='speaker-biography'>${speaker.biography}</div>
            <div class='speaker-topic'>${speaker.topic}</div>
            <div class='speaker-expertise'>${speaker.expertise}</div>
            <a href="#" class='speaker-website'>${speaker.website}</a>
            <a href="#" class='speaker-twitter'>${speaker.twitter}</a>
            <a href="#" class='speaker-linkedIn'>${speaker.linkedIn}</a>
        </div>

        `;

    }
    grid.innerHTML = html;
}
displayspeakers();