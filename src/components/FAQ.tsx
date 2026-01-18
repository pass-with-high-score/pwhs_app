import styles from "./FAQ.module.css";

// FAQ data for SEO - targets common search queries
const faqData = [
    {
        question: "What is PWHS?",
        answer: "PWHS (Pass With High Score) is a team of developers from Vietnam building open source mobile apps and developer tools. We create Android and iOS applications using Kotlin, Swift, and TypeScript.",
    },
    {
        question: "What technologies does PWHS use?",
        answer: "We primarily use Kotlin for Android development, Swift for iOS, and TypeScript with React/Next.js for web applications. All our projects are open source and available on GitHub.",
    },
    {
        question: "Are PWHS projects free to use?",
        answer: "Yes, all PWHS projects are open source and free to use. You can find our complete project catalog on our GitHub organization page.",
    },
    {
        question: "How can I contribute to PWHS projects?",
        answer: "You can contribute by visiting our GitHub repositories, submitting issues, creating pull requests, or contacting us via email. We welcome contributions from developers worldwide.",
    },
    {
        question: "Where is PWHS based?",
        answer: "PWHS is based in Vietnam. Our team works remotely and collaborates on open source projects that benefit developers and users globally.",
    },
];

// JSON-LD for FAQ structured data (for rich results)
export const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer,
        },
    })),
};

export default function FAQ() {
    return (
        <section id="faq" className={styles.faq}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <h2 className={styles.title}>
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Common questions about PWHS and our projects
                    </p>
                </header>

                <div className={styles.list}>
                    {faqData.map((item, index) => (
                        <article key={index} className={`${styles.item} glass-card`}>
                            <h3 className={styles.question}>{item.question}</h3>
                            <p className={styles.answer}>{item.answer}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
