import React from 'react'

const Six = () => {
  return (
    <div><>
  <h1>Register</h1>
  <form>
    First Name <input type="text" placeholder="john" />
    Last Name <input type="text" placeholder="Smith" />
    <br />
    Male <input type="radio" name="gender" />
    Female <input type="radio" name="gender" />
    Other <input type="radio" name="gender" />
    <br />
    Email: <input type="text" placeholder="your email" /> Password:{" "}
    <input type="text" placeholder="your password" />
    <br />
    Birthday:{" "}
    <select name="birhday" id="date-select">
      Month
      <option value="month">Month</option>
    </select>{" "}
    <select name="" id="">
      <option value="day">Day</option>
    </select>
    <select name="" id="">
      <option value="year">Year</option>
    </select>
    <br />
    I agree to the term and conditions <input type="checkbox" /> <br />
    <button>submit</button>
  </form>
</>
</div>
  )
}

export default Six