import { useForm } from 'react-hook-form'

type FormValues = {
  name: string;
  email: string;
  message: string;
};

const ContactForm = () => {
  const form = useForm<FormValues>();
  const { register, handleSubmit, formState, reset } = form;
  const { errors, isSubmitting } = formState;

  const onSubmit = (data: FormValues) => {
    console.log(data);
    reset();
    window.alert("Message is send successfully")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <h1>Contact Form</h1>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" {...register("name", 
          {
            required: {
              value: true,
              message: "Name is required",
            }
          })
        } />
        <p className='error-message'>{errors.name?.message}</p>
      </div>

      <div>
        <label htmlFor="name">Email</label>
        <input type="email" id="email" {...register("email",
          {
            required: {
              value: true,
              message: "Email is required"
            },
            pattern: {
              value: /^[a-zA-Z0-9.!#$%&'*+/=?^ `{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
              message: "Invalid email format"
            }
          }
        )} />
        <p className='error-message'>{errors.email?.message}</p>
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" {...register("message", {
          required: {
            value: true,
            message: "Message is required"
          },
          minLength: {
            value: 50,
            message: "Message must be at least 50 characters"
          }
        })}></textarea>
        <p className='error-message'>{errors.message?.message}</p>
      </div>

      <button disabled={isSubmitting}>Submit</button>
    </form>
  );
};

export default ContactForm;
