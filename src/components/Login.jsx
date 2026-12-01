import React,{useState} from 'react'


function Login() {
  const [formdata, setFormData] = useState({
    email:"",
    password:""
  });


  function handleChange() {
    
  }

  function handleSubmit(){

  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Email

          <input
        name='email'
        placeholder='Enter your Email'
        value={formdata.email}
        onChange={handleChange}
        />

        </label>

        <label>Password
        <input
        name="password"
        placeholder='Enter your Password'
        value={formdata.password}
        onChange={handleChange}
        />
        </label>

      </form>

    </div>
  )
}

export default Login
