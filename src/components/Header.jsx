function Header({name , family, title}) {
  
  return (
    <>
      <h1>this is my Header and my name is {name}</h1>
      <p>my family is {family}</p>
      <p>this is the title {title}</p>
      {/* <p>car model: {benz.model}</p>
      <p>car price: {benz.price}</p>
      <p>car year: {benz.year}</p> */}
    </>
  );
}

export default Header;
