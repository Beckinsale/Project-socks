import React from "react";

interface Pattern {
  id: number;
  name: string;
  path: string;
}

interface PatternFilterProps {
  pattern: string;
  setPattern: (pattern: string) => void;
  patterns: Pattern[];
}

const PatternFilter: React.FC<PatternFilterProps> = ({
  setPattern,
  patterns,
}) => {
  if (!patterns || patterns.length === 0) {
    return <div>Нет доступных узоров</div>;
  }

  return (
    <div>
      {patterns.map((item) => (
        <button
          key={item.id}
          style={{
            backgroundImage: `url(${item.path})`,
          }}
          onClick={() => setPattern(item.id.toString())}
          title={item.name}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
};

export default PatternFilter;
