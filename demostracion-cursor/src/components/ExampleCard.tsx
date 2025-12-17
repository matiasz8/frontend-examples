import React from "react";

interface ExampleCardProps {
  title: string;
  type: "bad" | "good";
  children: React.ReactNode;
}

const ExampleCard: React.FC<ExampleCardProps> = ({ title, type, children }) => {
  const bgColor =
    type === "good"
      ? "bg-green-100 border-green-500"
      : "bg-red-100 border-red-500";
  const titleColor = type === "good" ? "text-green-800" : "text-red-800";

  return (
    <div
      className={`p-4 border-2 rounded-lg shadow-md ${bgColor} flex-1 min-w-[300px]`}
    >
      <h3 className={`text-xl font-bold mb-3 ${titleColor}`}>{title}</h3>
      <div className="bg-white p-3 rounded border border-gray-300">
        {children}
      </div>
    </div>
  );
};

export default ExampleCard;
