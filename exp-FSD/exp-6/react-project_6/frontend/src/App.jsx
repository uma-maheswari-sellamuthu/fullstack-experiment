import React, { useState } from 'react';

function App() {
  const [serverMessage, setServerMessage] = useState("No message yet...");
  const [userName, setUserName] = useState("");
  const [userAge, setUserAge] = useState("");
  
  const [usersList, setUsersList] = useState([]);

  
  const fetchUserDetails = () => {
    fetch('http://localhost:5000/get-user')
      .then(response => response.json())
      .then(data => {
        setServerMessage(data.message);
        setUsersList(data.data); // Node.js saves the data in the "data" key, so we access it with data.data
      })
      .catch(error => console.error("Error:", error));
  };

  
  const sendNewUser = () => {
    if(!userName || !userAge) return alert("Please enter both name and age!"); // Empty-a anuppama thadukka

    const newUserData = { name: userName, age: userAge };

    fetch('http://localhost:5000/add-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUserData)
    })
      .then(response => response.json())
      .then(data => {
        setServerMessage(data.message);
        setUserName(""); // Text box-a clear panrom
        setUserAge("");
      })
      .catch(error => console.error("Error:", error));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Experiment 6: User Details GET & POST</h1>
      
      {/* Pudhu user create panra Input Section */}
      <div style={{ border: '2px solid #ccc', padding: '20px', display: 'inline-block', borderRadius: '10px' }}>
        <h3>1. Create New User (POST)</h3>
        <input 
          type="text" 
          placeholder="Enter Name" 
          value={userName}
          onChange={(e) => setUserName(e.target.value)} 
          style={{ padding: '10px', margin: '5px' }}
        />
        <br />
        <input 
          type="number" 
          placeholder="Enter Age" 
          value={userAge}
          onChange={(e) => setUserAge(e.target.value)} 
          style={{ padding: '10px', margin: '5px' }}
        />
        <br />
        <button onClick={sendNewUser} style={{ marginTop: '15px', padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
          Submit New User
        </button>
      </div>

      <br /><br />

      {/* GET Button */}
      <div>
        <h3>2. View All Users (GET)</h3>
        <button onClick={fetchUserDetails} style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
          GET User Details
        </button>
      </div>

      {/* Output Message */}
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ color: 'red' }}>Server Status: {serverMessage}</h3>
      </div>

      {/* PUDHUSA ADD PANNATHU: Users List-a Table-a kaatta */}
      {usersList.length > 0 && (
        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center' }}>
          <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '50%' }}>
            <thead>
              <tr style={{ backgroundColor: '#f0f0f0' }}>
                <th>Name</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((user, index) => (
                <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;