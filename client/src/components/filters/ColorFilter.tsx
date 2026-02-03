interface Color {
  id: number;
  hex: string;
  name: string;
}

interface ColorFilterProps {
  isColor: string;
  setIsColor: (color: string) => void;
  colors: Color[];
}

const ColorFilter: React.FC<ColorFilterProps> = ({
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
