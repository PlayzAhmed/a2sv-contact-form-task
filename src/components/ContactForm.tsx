const ContactForm = () => {
  return (
    <form>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name"/>

        <label htmlFor="name">Email</label>
        <input type="email" id="email" name="email"/>

        <label htmlFor="message">Message</label>
        <textarea name="message" id="message"></textarea>

        <button>Submit</button>
    </form>
  )
}

export default ContactForm