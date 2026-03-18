import React, { useState } from "react";

type Choice = "Kéo" | "Búa" | "Bao";
type Result = "Thắng" | "Thua" | "Hòa";

const choices: Choice[] = ["Kéo", "Búa", "Bao"];

const OanTuTi: React.FC = () => {
  const [history, setHistory] = useState<string[]>([]);
  const [lastResult, setLastResult] = useState<string>("");

  const getComputerChoice = (): Choice => {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const getResult = (player: Choice, computer: Choice): Result => {
    if (player === computer) return "Hòa";

    if (
      (player === "Kéo" && computer === "Bao") ||
      (player === "Bao" && computer === "Búa") ||
      (player === "Búa" && computer === "Kéo")
    ) {
      return "Thắng";
    }

    return "Thua";
  };

  const handlePlay = (playerChoice: Choice) => {
    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    const record = `Bạn: ${playerChoice} | Máy: ${computerChoice} | Kết quả: ${result}`;

    setLastResult(record);
    setHistory((prev) => [...prev, record]);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Trò chơi Oẳn Tù Tì</h1>

      <div style={{ marginBottom: 20 }}>
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handlePlay(choice)}
            style={{ marginRight: 10 }}
          >
            {choice}
          </button>
        ))}
      </div>

      {lastResult && (
        <div style={{ marginBottom: 20 }}>
          <strong>Kết quả ván gần nhất:</strong>
          <p>{lastResult}</p>
        </div>
      )}

      <div>
        <h3>Lịch sử các ván đấu</h3>
        {history.length === 0 ? (
          <p>Chưa có ván nào.</p>
        ) : (
          <ul>
            {history.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default OanTuTi;