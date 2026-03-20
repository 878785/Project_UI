import React, { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is this platform about?",
      answer: "This platform helps teams improve productivity and collaboration."
    },
    {
      question: "Can I upgrade my plan later?",
      answer: "Yes, you can upgrade or downgrade your plan anytime."
    },
    {
      question: "Is there customer support available?",
      answer: "Yes, we provide 24/7 customer support for all plans."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 14-day money-back guarantee."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900 text-white py-16 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
      </div>

      {/* FAQ Container */}
      <div className="max-w-3xl mx-auto space-y-4">

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-5 cursor-pointer transition duration-300"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <span className="text-yellow-400 text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </div>

            {openIndex === index && (
              <p className="mt-3 text-gray-300 text-sm">
                {faq.answer}
              </p>
            )}
          </div>
        ))}

      </div>

    </div>
  );
}

export default FAQ;