import Section3 from "./Section3";

export default function Section2({ name }) {
  return (
    <>
      <div>i am section 2</div>
      <div>i am also section 2 and my name is {name}</div>
      <Section3 name={name} />
    </>
  );
}
