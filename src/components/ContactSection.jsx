import { Github, Linkedin, Mail, MapPin, Phone, Code } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.
        </p>

        <div className="flex justify-center">
          <div className="space-y-8 max-w-lg w-full">
            <h3 className="text-2xl font-semibold mb-6 text-center">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a href="mailto:sameeranand713.work@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    sameeranand713.work@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Phone</h4>
                  <a href="tel:+919175672135" className="text-muted-foreground hover:text-primary transition-colors">
                    +91 9175672135
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <span className="text-muted-foreground">Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4 text-center">Connect With Me</h4>
              <div className="flex space-x-6 justify-center">
                <a href="https://www.linkedin.com/in/sameer-dharmadhikari" target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors duration-300" title="LinkedIn">
                  <Linkedin size={28} />
                </a>
                <a href="https://github.com/sameer007-cyber" target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors duration-300" title="GitHub">
                  <Github size={28} />
                </a>
                <a href="https://leetcode.com/sameer007" target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors duration-300" title="LeetCode">
                  <Code size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};