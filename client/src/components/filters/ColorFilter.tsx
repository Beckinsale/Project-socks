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
      <h2>
        1. Выберите цвет
      </h2>
      <div>
        {colors.map((color) => (
          <button
            key={color.id}
            style={{
              width: '55px',
              height: '55px',
              border: isColor?.id === color.id ? '4px solid #667eea' : '4px solid #e5e7eb',
              borderRadius: '50%',
              cursor: 'pointer',
              backgroundColor: color.code,
            }}
            onClick={() => setIsColor(color)}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
};


export default ColorFilter;
