import React from 'react';

export const About = () => {
  return (
    <div className="container">
      <h2>About This Project</h2>

      <p>Todos List is a simple and efficient task-management application built using React.</p>

      <ul>
        <li>Add new tasks with a title and description</li>
        <li>Delete tasks instantly</li>
        <li>Data is saved permanently using localStorage</li>
        <li>React Router enables navigation between pages</li>
        <li>Clean UI with reusable components</li>
        <li>Fully responsive for all screen sizes</li>
      </ul>

      <h3>Tech Stack:</h3>
      <ul>
        <li>React.js</li>
        <li>React Router v6</li>
        <li>JavaScript (ES6)</li>
        <li>CSS</li>
        <li>LocalStorage API</li>
      </ul>
    </div>
  );
};
