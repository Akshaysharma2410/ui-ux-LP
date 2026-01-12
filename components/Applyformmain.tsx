import { useState } from "react";
import emailjs from "@emailjs/browser";


const Applyformmain = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [userMessage, setUserMessage] = useState("");

  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setStatusMessage("");

    const templateParams = {
      name,
      email,
      phone,
      course,
      message: userMessage,
    };

    try {
      await emailjs.send(
        "service_v6m01tl",
        "template_4ip0ey4",
        templateParams,
        "QjF-Q0OnktViXcEHq"
      );

      setStatusMessage(
        "Application submitted successfully! Our team will get in touch with you soon."
      );
      setSubmitted(true);

      setName("");
      setEmail("");
      setPhone("");
      setCourse("");
      setUserMessage("");
    } catch (error) {
      console.error(error);
      setStatusMessage("❌ Something went wrong. Please try again.");
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-neutral-300 p-5 rounded-2xl border border-white/10">
      <h4 className="text-lg font-semibold mb-4 text-dark">
        Apply Now
      </h4>

      {submitted && statusMessage && (
        <p className="text-sm text-center mb-3 text-green-400">
          {statusMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          className="w-full px-4 py-3 rounded-xl bg-neutral-450 border border-white/10 text-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 rounded-xl bg-neutral-450 border border-white/10 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone"
          className="w-full px-4 py-3 rounded-xl bg-neutral-450 border border-white/10 text-white"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        {/* Course */}
        <select
  name="course_interest"
  value={course}
  onChange={(e) => setCourse(e.target.value)}
  required
  className="w-full px-4 py-3 rounded-xl bg-neutral-400 border border-white/10 text-white"
>
  <option value="UI/UX Design Course">UI/UX Design Course</option>
</select>

        <textarea
          placeholder="Your message (optional)"
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-neutral-400 border border-white/10 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-full text-white font-semibold transition
            ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90"
            }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Applyformmain;
