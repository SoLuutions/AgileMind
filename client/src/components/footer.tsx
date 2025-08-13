import { GraduationCap } from "lucide-react";

export default function Footer() {
  const footerSections = [
    {
      title: "Courses",
      links: [
        "Lean Methodology",
        "Agile Practices",
        "Business Strategy",
        "Leadership Development"
      ]
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Instructor",
        "Success Stories",
        "Contact"
      ]
    },
    {
      title: "Support",
      links: [
        "Help Center",
        "Course Access",
        "Certificates",
        "Privacy Policy"
      ]
    }
  ];

  const socialLinks = [
    { icon: "fab fa-linkedin", href: "#" },
    { icon: "fab fa-twitter", href: "#" },
    { icon: "fab fa-youtube", href: "#" }
  ];

  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-4">
              <GraduationCap className="mr-2 text-accent h-6 w-6" />
              <span className="text-xl font-bold">Lean Agile Academy</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering professionals with cutting-edge lean agile and business management skills.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-gray-400 hover:text-accent transition-colors"
                  aria-label={`Social media link ${index + 1}`}
                >
                  <div className="w-6 h-6 bg-gray-400 hover:bg-accent transition-colors rounded"></div>
                </a>
              ))}
            </div>
          </div>
          
          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Lean Agile Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
