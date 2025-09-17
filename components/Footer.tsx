
import React from 'react';

const FooterLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-gray-400 hover:text-orange-500 transition-colors duration-300">{children}</a>
);

const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-gray-400 hover:text-white transition-colors duration-300">
    {children}
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-orange-500">
              Flavor<span className="text-white">Verse</span>
            </h3>
            <p className="text-gray-400 mt-4">Your daily dose of culinary inspiration, powered by the future of food AI.</p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><FooterLink href="#">Recipes</FooterLink></li>
              <li><FooterLink href="#">Blog</FooterLink></li>
              <li><FooterLink href="#">About Us</FooterLink></li>
              <li><FooterLink href="#">Contact</FooterLink></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><FooterLink href="#">Terms of Service</FooterLink></li>
              <li><FooterLink href="#">Privacy Policy</FooterLink></li>
              <li><FooterLink href="#">Cookie Policy</FooterLink></li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase mb-4">Subscribe</h4>
            <p className="text-gray-400 mb-4">Get the latest recipes sent to your inbox.</p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="w-full bg-gray-700 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-orange-500"/>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-r-md hover:bg-orange-600 transition-colors">Go</button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} FlavorVerse. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <SocialIcon href="#">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
            </SocialIcon>
            <SocialIcon href="#">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
            </SocialIcon>
            <SocialIcon href="#">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.062-.329-.038-.72.084-1.047.126-.33.788-3.345.788-3.345s-.202-.403-.202-.99c0-.932.544-1.628 1.213-1.628.572 0 .845.428.845.945 0 .577-.363 1.434-.55 2.22-.152.645.323 1.178.966 1.178 1.164 0 2.053-1.226 2.053-2.992 0-1.54-.93-2.59-2.23-2.59-1.522 0-2.422 1.134-2.422 2.373 0 .438.156.91.353 1.182.066.09.077.18.055.275-.027.12-.09.365-.113.444-.025.085-.098.113-.238.062-1.02-.284-1.65-1.12-1.65-2.288 0-1.928 1.37-3.596 3.896-3.596 2.074 0 3.653 1.492 3.653 3.36 0 2.045-1.29 3.59-3.09 3.59-.62 0-1.207-.31-1.396-.665 0 0-.303 1.222-.375 1.488-.09.303-.383.61-.593.81C10.043 19.57 11.007 20 12 20c5.523 0 10-4.477 10-10S17.523 2 12 2z" clipRule="evenodd"></path></svg>
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
