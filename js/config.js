/**
 * ROMANTIC PROPOSAL WEBSITE — CONFIGURATION
 * Phase 1: Foundation Configuration
 *
 * Customize these values to personalize the website for Jean Rose
 */

const CONFIG = {
    // Personal Information
    relationship: {
        herName: "SweetHeart (Jean Rose Manzano)",
        myName: "MY NAME",
        anniversaryDate: "YYYY-MM-DD", // Optional: your anniversary
        firstMeetingDate: "YYYY-MM-DD" // Optional: when you first met
    },

    // Website Content
    content: {
        siteTitle: "For SweetHeart (Jean Rose Manzano)",
        siteDescription: "A love story made just for you"
    },

    // Memories/Photos Array
    // Add your photos to the images/ folder, then add entries here
    memories: [
        {
            image: "images/Jean1 (1).jpg",
            caption: "My favorite smile.",
            date: "A beautiful day"
        },
        {
            image: "images/Jean1 (2).jpg",
            caption: "My favorite person.",
            date: "One of my favorite memories"
        },
        {
            image: "images/Jean1 (3).jpg",
            caption: "The moment I knew.",
            date: "A day I'll never forget"
        },
        {
            image: "images/Jean1 (3).jpg",
            caption: "Us, just being us.",
            date: "Perfect in every way"
        }
    ],

    // Story Cards Content (Phase 4)
    storyCards: [
        {
            title: "The first time we talked.",
            text: "I remember feeling nervous... and then you smiled, and everything felt right."
        },
        {
            title: "The moments that made me fall for you.",
            text: "It wasn't one big moment. It was a thousand little ones, stacked together into something beautiful."
        },
        {
            title: "The little things that became my favorite memories.",
            text: "Your laugh. The way you hum when you're happy. How you steal my hoodies. Every ordinary moment made extraordinary by you."
        },
        {
            title: "Every laugh.",
            text: "The kind that hurts your stomach. The quiet ones. The ones at 2 AM. I'd collect them all if I could."
        },
        {
            title: "Every late-night conversation.",
            text: "The ones where we talked about nothing and everything. Where time disappeared and only we existed."
        },
        {
            title: "Every moment I got to call you mine.",
            text: "The best title I'll ever hold. The only one that matters."
        }
    ],

    // Why You Reasons (Phase 5)
    whyYouReasons: [
        "Your smile.",
        "Your laugh.",
        "The way you make ordinary days feel special.",
        "The way you understand me.",
        "The way you make me feel at home.",
        "Your kindness.",
        "Your strength.",
        "The way you love.",
        "Just because you're you. ❤️"
    ],

    // Heart Interactions (Phase 6)
    heartMessages: [
        "You make me smile.",
        "You make me happy.",
        "You make life better.",
        "You make me want to become better.",
        "You make me want a future.",
        "A future with you."
    ],

    // Love Letter (Phase 7)
    loveLetter: `SweetHeart (Jean Rose),

from the moment you walked into my life, everything changed.

I never knew love could feel like this — quiet and loud all at once. Gentle enough to heal every wound, strong enough to survive every storm.

You are my first thought in the morning and my last thought at night. You are the reason I believe in forever.

There's a version of my life without you, and I don't want to imagine it. Because every good thing, every moment of joy, every reason to smile — they all have your fingerprints on them.

I love you not just for who you are, but for who I become when I'm with you. Better. Braver. Complete.

Today. Tomorrow. And every day after that.`,

    // Promises (Phase 8)
    promises: [
        "I promise to listen.",
        "I promise to support you.",
        "I promise to make you laugh.",
        "I promise to stay when things get difficult.",
        "I promise to celebrate your victories.",
        "I promise to hold your hand through the hard days.",
        "I promise to keep falling in love with you.",
        "I promise to choose you."
    ],

    // Proposal Text (Phase 9)
    proposal: {
        intro: "There's just one thing left to ask…",
        loveDeclaration: "I LOVE YOU.",
        moreThan: "More than yesterday.",
        lessThan: "Less than tomorrow.",
        name: "SWEETHEART (JEAN ROSE MANZANO)…",
        question: "WILL YOU MARRY ME? 💍",
        subtext: "Will you spend the rest of your life creating memories with me?"
    },

    // Easter Egg (Phase 14)
    easterEgg: {
        requiredClicks: 5,
        messages: [
            "Psst… SweetHeart (Jean Rose)…",
            "I love you more than I probably tell you.",
            "Okay, now go back to the proposal. ❤️"
        ]
    },

    // Music (Phase 13)
    music: {
        enabled: false, // Set to true and add music/our-song.mp3 to enable
        src: "music/our-song.mp3",
        volume: 0.4,
        loop: true,
        autoplay: false // Browsers block autoplay with sound
    },

    // Animation Settings
    animation: {
        particleCount: 30,
        heartCount: 15,
        typingSpeed: 50, // ms per character
        transitionDelay: 800 // ms between sections
    },

    // Responsive Breakpoints
    breakpoints: {
        mobile: 480,
        tablet: 768,
        desktop: 1024,
        wide: 1440
    }
};

// Export for module usage (also available globally as CONFIG)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}