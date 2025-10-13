import React from 'react';
import Card from "./components/card/card.jsx";
import "./App.css";
import pic from "./assets/odam.png";
function App() {
  const [count, setCount] = React.useState(0);
  let users = [
    {
      id: 1,
      name: "Ali Akmal",
      img: pic,
      position: "Frontend Developer",
    },
    {
      id: 2,
      name: "Malika Qobilova",
      img: pic,
      position: "Backend Developer",
    },
    {
      id: 3,
      name: "Diyorbek Norboyev",
      img: pic,
      position: "UI/UX Designer",
    },
    {
      id: 4,
      name: "Shahlo Islomova",
      img: pic,
      position: "Project Manager",
    },
    {
      id: 5,
      name: "Kamol Abdurahmonov",
      img: pic,
      position: "Full Stack Developer",
    },
    {
      id: 6,
      name: "Xurshid Fayzulloyev",
      img: pic,
      position: "QA Engineer",
    },
    {
      id: 7,
      name: "Madina Jalilova",
      img: pic,
      position: "DevOps Engineer",
    },
    {
      id: 8,
      name: "Sardor Boboyev",
      img: pic,
      position: "Data Scientist",
    },
    {
      id: 9,
      name: "Otabek Soliyev",
      img: pic,
      position: "Product Owner",
    },
    {
      id: 10,
      name: "Gulnora Matmurodova",
      img: pic,
      position: "Marketing Specialist",
    },
  ];
  return (
    <>
      <div>
        Users
      </div>
      <div className="cards">{users.map((user) => {
        return (
          <Card key={user.id} image={user.img} ism={user.name} work={user.position} />
        );
      })}</div>
    </>
  );
}

export default App;