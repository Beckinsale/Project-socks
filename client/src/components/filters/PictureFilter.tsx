import { PictureFilterProps } from '../../types/sock';

const PictureFilter: React.FC<PictureFilterProps> = ({
  isPicture,
  setisPicture,
  pictures,
}) => {
  if (!pictures || pictures.length === 0) {
    return <div>Нет доступных картинок</div>;
  }

  return (
    <div>
      <h2>3. Выберите картинку</h2>
      <div
        style={{
          display: 'flex',
          gap: '10px',
        }}
      >
        {pictures.map((item) => (
          <button
            key={item.id}
            style={{
              color: isPicture?.id === item.id ? '#7240dfff' : '#29313eff',
              backgroundImage: `url(${item.filename})`,
            }}
            onClick={() => setisPicture(item)}
            title={item.name}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PictureFilter;
