import React from 'react'

const App = () => {
  const users = [
    { id: 1, name: 'John', age: 30, role: 'Admin' },
    { id: 2, name: 'Jane', age: 25, role: 'User' }
  ];

  return (
    <div>
      <h1>Destructuring Test</h1>
      {users.map((user) => {
        // Kani ang Destructuring: gikuha nato ang name ug age gikan sa user object
        const { name, age, role } = user; 

        return (
          <div key={user.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
            {/* Imbes user.name, name na lang diretso! */}
            <h3>Pangalan: {name}</h3>
            <p>Edad: {age}</p>
            <p>Role: {role}</p>
          </div>
        );
      })}
    </div>
  )
}

export default App