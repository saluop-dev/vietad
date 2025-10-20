import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "Why do I need custom signs instead of standard signs?",
    answer:
      "Custom signs allow you to perfectly match your brand, message, and specific requirements. They ensure your signage stands out and effectively communicates your unique value proposition."
  },
  {
    question: "How to make a custom sign?",
    answer:
      "Simply use our online design tool to create your sign, choose your materials and size, and place your order. You can upload your own design or start from one of our professional templates."
  },
  {
    question: "What materials do you use to make custom signs?",
    answer:
      "We offer a variety of high-quality materials including aluminum, acrylic, vinyl, corrugated plastic, and more. Each material is selected for durability and professional appearance."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  function toggleFAQ(index) {
    setActiveIndex(activeIndex === index ? null : index);
  }

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to common questions about our custom signs</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span>{activeIndex === index ? "−" : "+"}</span>
              </button>
              <div className="faq-answer">{faq.answer}</div>
            </div>
          ))}
        </div>

        <div className="faq-support">
          <p>Still have a question?</p>
          <button className="faq-button">Contact Support</button>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
