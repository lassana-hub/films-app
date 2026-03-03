const Title = (props) => {
  return (
    <div className="title">
      <img className={props.className} src={props.src} alt="" />
    </div>
  );
};

export default Title;
