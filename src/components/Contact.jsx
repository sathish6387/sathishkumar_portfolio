import Footer from "./Footer";
import { FiArrowUpRight } from "react-icons/fi";

function compose(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Portfolio enquiry from " + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));
  window.location.href = "mailto:sathishkumarsk6387@gmail.com?subject=" + subject + "&body=" + body;
}

export default function Contact() {
  return <section id="contact">
    <div className="wrap">
      <h2>Let’s <em>talk.</em></h2>
      <div className="contact-body">
        <div>
          <p>I’m open to full-time roles, internships, and freelance web projects.</p>
          <a href="mailto:sathishkumarsk6387@gmail.com">sathishkumarsk6387@gmail.com</a>
          <a href="tel:+916380187887">+91 63801 87887</a>
          <p>Tiruppur, Tamil Nadu</p>
        </div>
        <form onSubmit={compose}>
          <input name="name" aria-label="Your name" placeholder="Your name" autoComplete="name" required/>
          <input name="email" aria-label="Your email" placeholder="Your email" type="email" autoComplete="email" required/>
          <textarea name="message" aria-label="Message" placeholder="Message" required/>
          <button className="button">Open email draft <FiArrowUpRight /></button>
        </form>
      </div>
      <Footer />
    </div>
  </section>;
}
