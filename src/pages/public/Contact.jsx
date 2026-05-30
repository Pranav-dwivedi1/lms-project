import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import Button from "../../components/ui/Button";

import Input from "../../components/ui/Input";

function Contact() {

  return (

    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-24">

      {/* GLOW */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700">

            📩 Contact Us

          </div>

          <h1 className="mt-6 text-5xl font-black leading-tight text-slate-950 sm:text-6xl">

            Let’s Build Your
            <span className="bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">

              {" "}Learning Journey{" "}

            </span>

            Together

          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Have questions about courses, learning paths, or the LMS platform? Our team is here to help you anytime.

          </p>

        </div>

        {/* CONTENT */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_420px]">

          {/* FORM */}
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl lg:p-10">

            <h2 className="text-3xl font-black text-slate-950">

              Send Us A Message

            </h2>

            <p className="mt-3 text-slate-600">

              Fill out the form and our support team will contact you shortly.

            </p>

            <form className="mt-10 space-y-6">

              <div className="grid gap-6 md:grid-cols-2">

                <Input
                  label="Full Name"
                  placeholder="Enter your name"
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                />

              </div>

              <Input
                label="Subject"
                placeholder="Course inquiry"
              />

              <label className="block">

                <span className="mb-3 block text-sm font-semibold text-slate-700">

                  Message

                </span>

                <textarea
                  placeholder="Write your message here..."
                  className="min-h-[180px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm outline-none transition-all focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"
                />

              </label>

              <Button
                type="submit"
                className="w-full"
              >

                <span className="flex items-center justify-center gap-2">

                  Send Message

                  <Send size={18} />

                </span>

              </Button>

            </form>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* CARD */}
            <div className="rounded-[32px] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 text-white shadow-2xl">

              <h2 className="text-3xl font-black">

                Contact Information

              </h2>

              <p className="mt-4 leading-7 text-slate-300">

                Reach out to our support team for course guidance, technical help, or platform assistance.

              </p>

              <div className="mt-10 space-y-6">

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">

                    <Mail size={24} />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">

                      Email

                    </p>

                    <h3 className="mt-1 text-lg font-semibold">

                      support@codenest.com

                    </h3>

                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">

                    <Phone size={24} />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">

                      Phone

                    </p>

                    <h3 className="mt-1 text-lg font-semibold">

                      +91 98765 43210

                    </h3>

                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">

                    <MapPin size={24} />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">

                      Location

                    </p>

                    <h3 className="mt-1 text-lg font-semibold">

                      Ahmedabad, India

                    </h3>

                  </div>

                </div>

              </div>

            </div>

            {/* SUPPORT HOURS */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg">

              <h2 className="text-2xl font-black text-slate-950">

                Support Hours

              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4">

                  <span className="font-medium text-slate-700">

                    Monday - Friday

                  </span>

                  <span className="font-semibold text-teal-700">

                    9 AM - 7 PM

                  </span>

                </div>

                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4">

                  <span className="font-medium text-slate-700">

                    Saturday

                  </span>

                  <span className="font-semibold text-teal-700">

                    10 AM - 4 PM

                  </span>

                </div>

                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4">

                  <span className="font-medium text-slate-700">

                    Sunday

                  </span>

                  <span className="font-semibold text-rose-500">

                    Closed

                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Contact;