import React from 'react'

const Perodic = () => {
  return (
    <div><>
  <h2 align="center">Periodic Table</h2>
  <table border={1} align="center" cellPadding={10}>
    {/* Row 1 */}
    <tbody>
      <tr>
        <td>H</td>
        <td colSpan={16} />
        <td>He</td>
      </tr>
      {/* Row 2 */}
      <tr>
        <td>Li</td>
        <td>Be</td>
        <td colSpan={10} />
        <td>B</td>
        <td>C</td>
        <td>N</td>
        <td>O</td>
        <td>F</td>
        <td>Ne</td>
      </tr>
      {/* Row 3 */}
      <tr>
        <td>Na</td>
        <td>Mg</td>
        <td colSpan={10} />
        <td>Al</td>
        <td>Si</td>
        <td>P</td>
        <td>S</td>
        <td>Cl</td>
        <td>Ar</td>
      </tr>
      {/* Row 4 */}
      <tr>
        <td>K</td>
        <td>Ca</td>
        <td>Sc</td>
        <td>Ti</td>
        <td>V</td>
        <td>Cr</td>
        <td>Mn</td>
        <td>Fe</td>
        <td>Co</td>
        <td>Ni</td>
        <td>Cu</td>
        <td>Zn</td>
        <td>Ga</td>
        <td>Ge</td>
        <td>As</td>
        <td>Se</td>
        <td>Br</td>
        <td>Kr</td>
      </tr>
      {/* Row 5 */}
      <tr>
        <td>Rb</td>
        <td>Sr</td>
        <td>Y</td>
        <td>Zr</td>
        <td>Nb</td>
        <td>Mo</td>
        <td>Tc</td>
        <td>Ru</td>
        <td>Rh</td>
        <td>Pd</td>
        <td>Ag</td>
        <td>Cd</td>
        <td>In</td>
        <td>Sn</td>
        <td>Sb</td>
        <td>Te</td>
        <td>I</td>
        <td>Xe</td>
      </tr>
      {/* Row 6 */}
      <tr>
        <td>Cs</td>
        <td>Ba</td>
        <td colSpan={16}>Lanthanides</td>
      </tr>
      {/* Row 7 */}
      <tr>
        <td>Fr</td>
        <td>Ra</td>
        <td colSpan={16}>Actinides</td>
      </tr>
    </tbody>
  </table>
</>


    </div>
  )
}

export default Perodic