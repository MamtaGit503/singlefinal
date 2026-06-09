import React, {useState, useEffect} from 'react';

const App = () => {


  // states variables ------------------------------------------------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
  });

  const [users, setUsers] = useState(() => {   
    // React ki lazy initialization use ki gayi hai taaki localStorage se read karne wala code sirf pehli baar chale. Page load hote hi localStorage se users read kar raha hai.                         
    const savedUsers = localStorage.getItem("users");      
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [editIndex, setEditIndex] = useState (null);
  const [errors, setErrors] = useState({});



  // useEffect (Storage Save) and users change → save in localStorage mtlb Jab bhi users state update ho, localStorage me save kar raha hai. ------------------------------------------
  useEffect (() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);


  // Validation Function mtlb submit se pehle check krega ki form data valid hai ya nahi or Jab form submit hoga tab ye function call hoga.-----------------------------------------------------------
  const validate = () => {
    let temp = {};

    if(!formData.name.trim()){
      temp.name = "Name is required";
    }

    if(!formData.email.trim()){
      temp.email = "Email is required"
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      temp.email = "Invalid email";
    }

    if (!formData.gender){
      temp.gender = "Select gender"
    }

    // Save Errors in State
    setErrors(temp)

    // Check Form Valid Hai Ya Nahi and Object ki saari keys ka array deta hai.
    return Object.keys(temp).length === 0;

  }


  // Input Handler mtlb jab bhi form me koi input change hoga tab ye function call hoga mtlb typing → state update -----------------------------------------------------------
  const handleChange = (e) => {
    setFormData({...formData, [e.target.name] : e.target.value})
    // Jis input me user type kar raha hai, usi field ko update karo aur baaki data ko waise hi rehne do. Isi wajah se ek hi handleChange function se poora form handle ho jata hai.
  }


  // Submit (ADD + UPDATE LOGIC) ---------------------------------------------
  const handleSubmit = (e) => {
    e.preventDefault()

    // Agar validation fail ho jaye to function yahin ruk jayega. mtlb Validation fail → data save nahi hoga.
    if(validate() === false) {
      return;
    }

    if(editIndex !== null){
      // Purane users array ki copy bana rahe ho. new variable me store kar rahe ho. mtlb immutability maintain karne ke liye. Directly users state ko modify nahi karna chahiye.
      const updatedUsers = [...users]

      // Particular User Update
      updatedUsers[editIndex] = formData;

      // State Update mtlb Users state update ho jayegi.
      setUsers(updatedUsers)

      // Edit complete hone ke baad wapas Add Mode me aa jaoge.
      setEditIndex(null);
    } else {
      // ADD LOGIC mtlb Agar edit nahi kar rahe ho to naya user add kar do. Existing users array me formData add kar do. mtlb immutability maintain karne ke liye purane users array ki copy bana rahe ho aur usme naya user add kar rahe ho.
      setUsers([...users, formData])
    }

    // Form Reset mtlb Submit ke baad form khali kar diya jata hai. Saare fields clear ho jayenge.
    setFormData({
      name: "",
      email: "",
      gender: "",
    })
  }

  // Edit Function mtlb Jab user edit button pe click karega tab data form me load + edit mode ON hoga -----------------------------------------------------------
  const handleEdit = (index) => {

    // Ye users array se us user ka data nikalta hai. or Form ke inputs automatically fill ho jayenge ab User data edit kar sakta hai. Jis user ko edit karna hai uska data form me dikhao.
    setFormData(users[index]);

    // Matlab React ko pata chal gaya ki Ab hum konse index wale user ko edit kar rahe hain. Yaad rakho ki kaunsa user edit ho raha hai, taaki submit par usi user ko update kar sako.
    setEditIndex(index)

    // Ye zaroori kyun hai? kyoki Submit karte time ye code check karta hai ki editIndex null hai ya nahi. Agar null nahi hai to samajh jao ki hum edit mode me hain aur ussi index wale user ko update karna hai.
  };


  // Delete Function
  const handleDelete = (index) => {

    const isDelete = window.confirm("Are you sure for delete this user?");

    if(isDelete){
      const updatedUsers = users.filter((_, i) => {
      //  Jis user ka index delete karna hai usko hata kar baaki users ki nayi array bana do or usko updatedUsers me store kar do. filter function me index check kar rahe ho, agar index match nahi karta to us user ko nayi array me include kar lo. mtlb jis user ko delete karna hai usko exclude kar do.
        return i !== index; 
      })
      setUsers(updatedUsers);
    }

  }


  return(
    <div>
      <h2>User CRUD</h2>

      <form onSubmit = {handleSubmit}>
      <div>
        <input type="text" name="name" placeholder="Enter Name" value={formData.name} onChange={handleChange} />
        <p style={{ color: "red" }}>{errors.name}</p>
      </div>

      <div>
        <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} />
        <p style={{ color: "red" }}>{errors.email}</p>
      </div>

      <div>
        <select name="gender" value={formData.gender} onChange={handleChange}>
        <option value= "">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
        </select>
        <p style={{ color: "red" }}>{errors.gender}</p>
      </div>

      <button type= "submit">
      {editIndex !== null ? "Update User" : "Add User"}
      </button>
      </form>



      <table    
      border="1"
        cellPadding="10"
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}>
        <thead>
          <tr>
          <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={index}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.gender}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
              </tr>
            ))
          ) : (
            <tr>
              <td>No Data Found</td>
            </tr>
          )
          }
        </tbody>
      </table>



    </div>
  )
}
export default App;