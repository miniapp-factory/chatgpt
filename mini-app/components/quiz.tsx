"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

const questions = [
  {
    question: "What is your favorite activity?",
    options: [
      { text: "Playing with yarn", animal: "cat" },
      { text: "Chasing a ball", animal: "dog" },
      { text: "Hunting small prey", animal: "fox" },
      { text: "Nibbling on seeds", animal: "hamster" },
      { text: "Galloping in fields", animal: "horse" },
    ],
  },
  {
    question: "Which environment do you prefer?",
    options: [
      { text: "A cozy home", animal: "cat" },
      { text: "A big backyard", animal: "dog" },
      { text: "A forest clearing", animal: "fox" },
      { text: "A small cage", animal: "hamster" },
      { text: "An open pasture", animal: "horse" },
    ],
  },
  {
    question: "What is your energy level?",
    options: [
      { text: "Low and relaxed", animal: "cat" },
      { text: "High and playful", animal: "dog" },
      { text: "Stealthy and curious", animal: "fox" },
      { text: "Busy and active", animal: "hamster" },
      { text: "Strong and spirited", animal: "horse" },
    ],
  },
  {
    question: "How do you like to communicate?",
    options: [
      { text: "Silent and subtle", animal: "cat" },
      { text: "Loud and friendly", animal: "dog" },
      { text: "Whispering and clever", animal: "fox" },
      { text: "Quick and efficient", animal: "hamster" },
      { text: "Bold and proud", animal: "horse" },
    ],
  },
  {
    question: "What is your favorite treat?",
    options: [
      { text: "Fish and milk", animal: "cat" },
      { text: "Bones and biscuits", animal: "dog" },
      { text: "Berries and nuts", animal: "fox" },
      { text: "Seeds and grains", animal: "hamster" },
      { text: "Fresh grass and hay", animal: "horse" },
    ],
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);

  const shuffledOptions = useMemo(() => {
    const opts = [...questions[current].options];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [current]);

  const handleAnswer = (animal: string) => {
    const newScores = { ...scores, [animal]: (scores[animal] || 0) + 1 };
    setScores(newScores);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const max = Object.entries(newScores).reduce(
        (a, b) => (b[1] > a[1] ? b : a),
        ["", 0]
      );
      setResult(max[0]);
    }
  };

  const retake = () => {
    setCurrent(0);
    setScores({});
    setResult(null);
  };

  if (result) {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <h2 className="text-xl font-semibold">You are a {result}!</h2>
        </CardHeader>
        <CardContent>
          <img src={`/${result}.png`} alt={result} className="w-full h-auto" />
        </CardContent>
        <CardFooter className="flex justify-between">
          <Share text={`I scored ${result} in the Animal Quiz! ${url}`} />
          <Button variant="outline" onClick={retake}>
            Retake Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <h2 className="text-xl font-semibold">{questions[current].question}</h2>
      </CardHeader>
      <CardContent>
        {shuffledOptions.map((opt, idx) => (
          <Button key={idx} className="w-full mb-2" onClick={() => handleAnswer(opt.animal)}>
            {opt.text}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
