import React from 'react'
import './signup.css'
function signup() {
  return (
    <div className="signup">
      <div className='title'>
        <h1>signup</h1>
      </div>

      <form action="">
        <input type="text" placeholder="first name" />

        <input type="text" placeholder="email" />

        <input type="text" placeholder="password" />
      </form>

      <div className="signupbutton">
        <button type="submmit">sign up</button>
        <button type="submmit">login</button>
      </div>
    </div>
  );
}

export default signup