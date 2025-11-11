import './App.css'
import { useForm } from "react-hook-form"


type ContactFormData = {
  name: string,
  email: string,
  message: string
};

function App() {

  const { register, handleSubmit, formState, reset } = useForm<ContactFormData>();

  const { errors, isSubmitSuccessful } = formState;

  function formSubmitHandler() {
    console.log("Form submitted successfully !");
    reset();
  }

  return (
    <>
      <form onSubmit={handleSubmit(formSubmitHandler)}>
        <img src='logo-blue.svg'></img>
        <h1>A2SV Contact Form</h1>
        <input className={errors.name ? 'danger-field' : ''} type='text' id='name' placeholder='Name...' {...register("name", { required: "Please enter your name." })}></input>
        <p className='danger'>{errors.name?.message}</p>
        <input className={errors.email ? 'danger-field' : ''} type='text' id='email' placeholder='Email Address...' {...register("email", { required: "Please enter your email.", validate: (s) => { return (/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim).test(s) || "Invalid email." } })}></input>
        <p className='danger'>{errors.email?.message}</p>
        <textarea className={errors.message ? 'danger-field' : ''} id='message' placeholder='Type your message...' {...register("message", { required: "Please write your message." })}></textarea>
        <p className='danger'>{errors.message?.message}</p>
        <button type='submit'>Send</button>
        {isSubmitSuccessful && <p className='success'>Message sent successfully!</p>}
      </form>
    </>
  )
}

export default App
