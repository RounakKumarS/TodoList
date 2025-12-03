import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos";
import { Footer } from "./MyComponents/Footer";
import { AddTodo } from "./MyComponents/AddTodo";
import { About } from "./MyComponents/About";
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) initTodo = [];
  else initTodo = JSON.parse(localStorage.getItem("todos"));


  const [todos, setTodos] = useState(initTodo);


  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
    localStorage.setItem("todos", JSON.stringify(todos));
  };


  const addTodo = (title, desc) => {
    let sno = todos.length === 0 ? 0 : todos[todos.length - 1].sno + 1;
    const myTodo = { sno, title, desc };
    setTodos([...todos, myTodo]);
  };


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  return (
    <>
      <Router>
        <div style={{
          background: "#f3f4f6",
          minHeight: "100vh",
          padding: "20px"
        }}>
          <div style={{
            maxWidth: "600px",
            margin: "0 auto",
            background: "#ffffff",
            padding: "30px",
            borderRadius: "16px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)"
          }}>
            <Header title="My Todos List" searchBar={false} />


            <Routes>
              <Route path="/" element={
                <>
                  <AddTodo addTodo={addTodo} />
                  <Todos todos={todos} onDelete={onDelete} />
                </>
              } />


              <Route path="/about" element={<About />} />
            </Routes>


            <Footer />
          </div>
        </div>
      </Router>


      <style>{`
.todo-card {
transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.todo-card:hover {
transform: translateY(-4px);
box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
button:hover {
transform: scale(1.05);
background: #3c7ac2;
}
input:hover, textarea:hover {
border-color: #4a90e2;
}
`}</style>
    </>
  );
}


export default App;