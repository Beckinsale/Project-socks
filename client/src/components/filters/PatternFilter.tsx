import React from "react";
import { PatternFilterProps } from "../../types/sock";

const PatternFilter: React.FC<PatternFilterProps> = ({
  isPattern,
  setisPattern,
  patterns,
}) => {
  if (!patterns || patterns.length === 0) {
    return <div>Нет доступных узоров</div>;
  }

  return (
    <div>
      <h2>2. Выберите узор</h2>
      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        {patterns.map((item) => (
          <button
            key={item.id}
            style={{
              color: isPattern?.id === item.id ? "#7240dfff"  : "#29313eff",
              backgroundImage: `url(${item.filename})`,
            }}
            onClick={() => setisPattern(item)}
            title={item.name}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PatternFilter;
