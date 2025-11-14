const ContactForm = () => {
  return (
    <form>
        <h1>Contact Form</h1>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" />
      </div>

      <div>
        <label htmlFor="name">Email</label>
        <input type="email" id="email" name="email" />
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea name="message" id="message"></textarea>
      </div>

      <button>Submit</button>
    </form>
  );
};

export default ContactForm;
