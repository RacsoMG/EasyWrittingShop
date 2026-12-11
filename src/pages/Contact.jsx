import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  ACADEMIC_LEVELS,
  COMPANY_CONTACT_EMAIL,
  EMPTY_CONTACT_FORM,
  SERVICES,
  sendContactMessage,
  validateContactField,
  validateContactForm,
} from "@/lib/contact-form";

const contactInfo = [
  { icon: Mail, label: "Email", value: COMPANY_CONTACT_EMAIL, href: `mailto:${COMPANY_CONTACT_EMAIL}` }
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/easyworkshop" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com/easyworkshop" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/easyworkshop" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/easyworkshop" }
];

/** Shows a field's validation message and links it to the control for screen readers. */
function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm text-red-600">
      {message}
    </p>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState({});
  // Hidden field only bots fill in; a filled value means the submission is silently dropped.
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    // Once a field shows an error, re-check it on every change so the message clears as soon as it is fixed.
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateContactField(field, value) }));
    }
  };

  const validateOnBlur = (field) => {
    setErrors((current) => ({ ...current, [field]: validateContactField(field, formData[field]) }));
  };

  const fieldProps = (field) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    "aria-required": true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      document.getElementById(Object.keys(validation.errors)[0])?.focus();
      toast.error("Please correct the highlighted fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (!honeypot) {
        await sendContactMessage(validation.data);
      }
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData(EMPTY_CONTACT_FORM);
      setErrors({});
    } catch {
      toast.error(`Your message could not be sent. Please try again or email us at ${COMPANY_CONTACT_EMAIL}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-black py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-semibold text-gray-500 tracking-widest uppercase">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
              Let's Start Your
              <span className="block text-gray-400">Research Project</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Have questions or ready to begin? Our team is here to help you 
              achieve your academic goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              <h2 className="text-3xl font-bold text-black mb-8">Get in Touch</h2>
              
              <div className="space-y-6 mb-12">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-black font-medium hover:text-gray-700 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-black font-medium">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-bold text-black mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-black hover:bg-gray-800 rounded-xl flex items-center justify-center transition-colors"
                    >
                      <social.icon className="w-5 h-5 text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gray-50 rounded-3xl p-8 lg:p-12">
                <h2 className="text-2xl font-bold text-black mb-2">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <p className="text-sm text-gray-500">All fields marked * are required.</p>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company_website">Leave this field empty</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        onBlur={() => validateOnBlur("name")}
                        placeholder="John Doe"
                        required
                        {...fieldProps("name")}
                        className="h-12 bg-white"
                      />
                      <FieldError id="name-error" message={errors.name} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        onBlur={() => validateOnBlur("email")}
                        placeholder="john@example.com"
                        required
                        {...fieldProps("email")}
                        className="h-12 bg-white"
                      />
                      <FieldError id="email-error" message={errors.email} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={25}
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        onBlur={() => validateOnBlur("phone")}
                        placeholder="+1 (555) 000-0000"
                        required
                        {...fieldProps("phone")}
                        className="h-12 bg-white"
                      />
                      <FieldError id="phone-error" message={errors.phone} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="academicLevel">Academic Level *</Label>
                      <Select
                        value={formData.academicLevel}
                        onValueChange={(value) => updateField("academicLevel", value)}
                        required
                      >
                        <SelectTrigger id="academicLevel" {...fieldProps("academicLevel")} className="h-12 bg-white">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(ACADEMIC_LEVELS).map(([value, label]) => (
                            <SelectItem key={value} value={value}>{label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FieldError id="academicLevel-error" message={errors.academicLevel} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Needed *</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => updateField("service", value)}
                      required
                    >
                      <SelectTrigger id="service" {...fieldProps("service")} className="h-12 bg-white">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(SERVICES).map(([value, label]) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FieldError id="service-error" message={errors.service} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      onBlur={() => validateOnBlur("message")}
                      placeholder="Tell us about your project, deadlines, and any specific requirements..."
                      required
                      {...fieldProps("message")}
                      className="min-h-[150px] bg-white resize-none"
                    />
                    <FieldError id="message-error" message={errors.message} />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-black hover:bg-gray-800 text-white font-medium text-base"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { q: "How long does a typical project take?", a: "Project timelines vary based on complexity. Simple papers may take 3-5 days, while dissertations can take several weeks. We'll provide a timeline during consultation." },
              { q: "What fields do you cover?", a: "We cover all major academic fields including Economics, Medicine, Psychology, Engineering, Business, Law, Education, and more." },
              { q: "Is my work confidential?", a: "Absolutely. We maintain strict confidentiality and never share or resell any work. Your privacy is our priority." }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl md:last:odd:col-span-2 md:last:odd:justify-self-center md:last:odd:w-[calc(50%-1rem)]"
              >
                <h3 className="font-bold text-black mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}