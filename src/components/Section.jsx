const Section = ({ category, images }) => {
  return (
    <section>
      <h2>{category}</h2>
      <div className="movies">
        {images.map((image, index) => (
          <img key={index} src={image} alt="" className="image" />
        ))}
      </div>
    </section>
  );
};
export default Section;
