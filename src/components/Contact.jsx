import React from "react";

export default function Contact() {
  const email = "boru6999@gmail.com";
  const [copied, setCopied] = React.useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <section id="contact" className="relative w-full bg-black text-white overflow-hidden">
      {/* glow bg */}
      <div className="absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs text-white/70">
              Contact
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-semibold">
              Let’s work together
            </h2>
            <p className="mt-4 text-white/70 max-w-2xl leading-7">
              Have a project idea or want to collaborate? Send me a message — I usually reply quickly.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* LEFT: info */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-7">
            <div className="text-sm font-semibold">Direct Contact</div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-5">
              <div className="text-xs text-white/50">Email</div>
              <div className="mt-1 flex items-center justify-between gap-4">
                <div className="text-white/85 break-all">{email}</div>
                <button
                  onClick={copyEmail}
                  className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 hover:bg-white/10 transition"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${email}`}
                  className="rounded-full bg-white px-5 py-2 text-sm text-black hover:bg-white/90 transition"
                >
                  Send Email
                </a>
                <a
                  href="https://github.com/boru6999-hue" //
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 hover:bg-white/5 transition"
                >
                  GitHub
                </a>
                <a
                  href="https://instagram.com/buynbttt" // 
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 hover:bg-white/5 transition"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com/buynbttt" // 
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 hover:bg-white/5 transition"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="mt-6 text-xs text-white/45 leading-6">
              Tip: You can add your phone, location, or availability here later.
            </div>
          </div>

          {/* RIGHT: form (front-end only) */}
          <form
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-7"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="text-sm font-semibold">Send a Message</div>

            <div className="mt-5 grid gap-4">
              <Field label="Your Name" placeholder="Buyanbat" />
              <Field label="Email" placeholder="you@email.com" type="email" />
              <div>
                <label className="text-xs text-white/55">Message</label>
                <textarea
                  rows={6}
                  placeholder="Tell me about your project..."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/85 placeholder:text-white/30 outline-none focus:border-white/20"
                />
              </div>

              <button
                type="submit"
                className="mt-2 rounded-full bg-white px-6 py-3 text-sm text-black hover:bg-white/90 transition"
              >
                Send Message
              </button>

              <div className="text-[11px] text-white/40">
                *This form is UI-only for now. Later we can connect it to EmailJS / Formspree / backend.
              </div>
            </div>
          </form>
        </div>

        {/* footer */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/45">
          © {new Date().getFullYear()} Buyanbat T. • Built with React & TailwindCSS
        </div>
      </div>
    </section>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="text-xs text-white/55">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/85 placeholder:text-white/30 outline-none focus:border-white/20"
      />
    </div>
  );
}
