import React from 'react'

const Registration = () => {
  return (
    <div>
        <>
  <h2>
    <u>
      {" "}
      <center>STUDENT REGISTRATION FORM</center>
    </u>
  </h2>
  <form>
    {/* Table */}
    <table>
      <tbody>
        <tr>
          <td>FIFRAT NAME</td>
          <td>
            <input type="text" placeholder="" /> (max30 characters a-z and A-Z)
          </td>
        </tr>
        <tr>
          <td>LAST NAME</td>
          <td>
            <input type="text" placeholder="" /> (max 30 characters a-z and A-Z)
          </td>
        </tr>
        <tr>
          <td>DATE OF BIRTH</td>
          <td>
            <select name="" id="">
              <option value="">DAY</option>
            </select>
            <select name="" id="">
              <option value="">MONTH</option>
            </select>
            <select name="" id="">
              <option value="">YEAR</option>
            </select>
          </td>
        </tr>
        <tr>
          <td>EMAIL ID</td>
          <td>
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td>MOBILE NUMBER</td>
          <td>
            <input type="text" placeholder="" /> (10 digit number)
          </td>
        </tr>
        <tr>
          <td>GENDER</td>
          <td>
            Male <input type="radio" /> Female <input type="radio" />
          </td>
        </tr>
        <tr>
          <td>ADDRESS</td>
          <td>
            <textarea name="" id="" defaultValue={""} />
          </td>
        </tr>
        <tr>
          <td>CITY</td>
          <td>
            <input type="text" placeholder="" /> (max 30 characters a-z and A-Z)
          </td>
        </tr>
        <tr>
          <td>PIN CODE</td>
          <td>
            <input type="text" placeholder="" /> (6 digit number)
          </td>
        </tr>
        <tr>
          <td>STATE</td>
          <td>
            <input type="text" placeholder="" /> (max 30 characters a-z and A-Z)
          </td>
        </tr>
        <tr>
          <td>COUNTRY</td>
          <td>
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td>HOBIES</td>
          <td>
            Drawing
            <input type="checkbox" /> Singing <input type="checkbox" /> Dancing{" "}
            <input type="checkbox" /> Sketching <input type="checkbox" />
          </td>
        </tr>
        <tr>
          <td />
          <td>
            Others <input type="checkbox" />{" "}
            <input type="text" placeholder="" />
          </td>
        </tr>
        {/* table 2 */}
      </tbody>
    </table>
    <table style={{ border: "2px solid purple" }}>
      <tbody>
        <tr>
          <th>Qualification</th>
          <th>SL.NO</th>
          <th>Examination</th>
          <th>Board</th>
          <th>Percentage</th>
          <th>Year of Passing</th>
        </tr>
        <tr>
          <td></td>
          <td>1</td>
          <td>Class X</td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td />
          <td>2</td>
          <td>Class XII</td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td />
          <td>3</td>
          <td>Graduation</td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td />
          <td>4</td>
          <td>Masters</td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            <input type="text" placeholder="" />
          </td>
          <td>
            {" "}
            <input type="text" placeholder="" />
          </td>
        </tr>
        <tr>
          <td />
          <td />
          <td />
          <td>(10 char max)</td>
          <td>(upto 2 decimal)</td>
          <td />
        </tr>
      </tbody>
    </table>
    COURSES
    <br />
    APPLIED FOR BCA <input type="radio" /> B.Com <input type="radio" /> B.Sc{" "}
    <input type="radio" name="" id="" /> B.A <input type="radio" />
    <br />
    <br />
    {/*buttons  */}
  </form>
  <center>
    <button>Submit</button>
    <button>Reset</button>
  </center>
</>

    </div>
  )
}

export default Registration