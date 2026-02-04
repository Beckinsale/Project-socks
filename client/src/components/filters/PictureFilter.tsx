import {PictureFilterProps} from '../../types/sock'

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
      {pictures.map((item) => (
        <button
          key={item.id}
          style={{
            backgroundImage: `url(${item.path})`,
          }}
          onClick={() => setPicture(item.id.toString())}
          title={item.name}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
};

export default PictureFilter;
