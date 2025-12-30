import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

// 🔹 Contact info data
const contactInfo = [
  {
    icon: MapPin,
    title: "Current Location",
    value: "Seema City, Near Omaxe Avenue, Lucknow, Uttar Pradesh (226016)",
  },
  {
    icon: MapPin,
    title: "Permanent Location",
    value: "Kasia, Kushinagar, Uttar Pradesh (274402)",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 6392418127",
  },
  {
    icon: Mail,
    title: "Email",
    value: "Dhananjaytiwari1236@gmail.com",
  },
];

export const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    message: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const templateParams = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      mobile: formData.mobile,
      message: formData.message,
    };

    try {
      // ✅ Send email to Admin
      await emailjs.send(
        "service_a6gnitj",        // ✅ Your Service ID
        "template_cb8zvzs",       // ✅ Your actual Admin Template ID
        templateParams,
        "O9-l-C76ubg6ItC1s"      // ✅ Your Public Key
      );

      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for contacting me. I’ll get back to you soon.",
      });

      // 🔹 Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        message: "",
      });
    } catch (error: any) {
      console.error("EmailJS Error:", error);

      toast({
        title: "Error",
        description:
          error?.text || "Email service error. Please try again later.",
      });
    }
  };

  return (
    <section id="contact" className="section-container">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <p className="section-subtitle">Let's work together</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              placeholder="First Name"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              required
            />
            <Input
              placeholder="Last Name"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              required
            />
          </div>

          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <Input
            type="tel"
            placeholder="Mobile"
            value={formData.mobile}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
            required
          />

          <Textarea
            placeholder="Your Message"
            className="min-h-32"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
          />

          <Button type="submit" className="w-full gradient-bg">
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </Button>
        </form>

        {/* Contact Info */}
     {/* Contact Info */}
{/* Contact Info */}
{/* Contact Info */}
<div className="space-y-6">
  {contactInfo.map((info, index) => (
    <div
      key={index}
      className="flex items-start gap-4 p-4 bg-card rounded-xl" // border removed
    >
      <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
        <info.icon className="h-6 w-6 text-primary-foreground" />
      </div>
      <div>
        <h4 className="font-semibold mb-1">{info.title}</h4>
        {info.title === "Email" ? (
          <a
            href={`mailto:${info.value}`}
            className="text-muted-foreground text-sm hover:text-primary no-underline border-none"
          >
            {info.value}
          </a>
        ) : info.title === "Phone" ? (
          <a
            href={`tel:${info.value}`}
            className="text-muted-foreground text-sm hover:text-primary no-underline border-none"
          >
            {info.value}
          </a>
        ) : (
          <p className="text-muted-foreground text-sm">{info.value}</p>
        )}
      </div>
    </div>
  ))}
</div>



      </div>
    </section>
  );
};
