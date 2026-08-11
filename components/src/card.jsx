function Card({ image }) {
  let age = 20;
  let name = "YG";
  return (
    <div className="card">
      <img className="card-avatar" src={image} alt={name} />
      <h1 className="card-title">Hi, I'm {name}</h1>
      <p className="card-subtitle">{age} years old</p>
      <p className="card-bio">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, aperiam?
      </p>
    </div>
  );
}

export default Card;
