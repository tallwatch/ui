"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";

const QUESTIONS = [
  {
    question: "What does 2 of 6 regions mean?",
    answer: "Two of the six regions could not reach the site.",
  },
  {
    question: "Why did nobody get an alert?",
    answer: "The outage ended before the alert delay was over.",
  },
  {
    question: "Can I check a page behind a login?",
    answer: "Yes. Add a header with a token to the monitor's request.",
  },
];

export default function Questions() {
  return (
    <div className="w-full max-w-xl">
      <Accordion defaultValue={[QUESTIONS[0].question]}>
        {QUESTIONS.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
