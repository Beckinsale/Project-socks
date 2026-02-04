import {ColorFilterProps} from '../../types/sock'

const ColorFilter: React.FC<ColorFilterProps> = ({
  isColor,
  setIsColor,
  colors,
}) => {
  if (!colors || colors.length === 0) {
    return <div>Нет доступных цветов</div>;
  }

  return (
    <div>
      <div>
        {colors.map((color) => (
          <button
            key={color.id}
            style={{
              backgroundColor: color.hex,
            }}
            onClick={() => setIsColor(color.hex)}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
};


export default ColorFilter;
