import React from "react";
import {PatternFilterProps} from '../../types/sock'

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
