import {
    GraduationCap,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
} from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-foreground text-background py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <GraduationCap className="h-8 w-8 text-primary" />
                            <span className="text-2xl font-bold">
                                SaiHomeTutors
                            </span>
                        </div>
                        <p className="text-background/80 mb-6 max-w-md">
                            Connecting passionate educators with eager learners
                            worldwide. We're committed to making quality
                            education accessible to everyone, everywhere.
                        </p>
                        <div className="flex gap-4">
                            <Facebook className="h-6 w-6 text-background/60 hover:text-primary cursor-pointer transition-colors" />
                            <Twitter className="h-6 w-6 text-background/60 hover:text-primary cursor-pointer transition-colors" />
                            <Instagram className="h-6 w-6 text-background/60 hover:text-primary cursor-pointer transition-colors" />
                            <Linkedin className="h-6 w-6 text-background/60 hover:text-primary cursor-pointer transition-colors" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="#services"
                                    className="text-background/80 hover:text-primary transition-colors"
                                >
                                    Our Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#how-it-works"
                                    className="text-background/80 hover:text-primary transition-colors"
                                >
                                    How It Works
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#become-tutor"
                                    className="text-background/80 hover:text-primary transition-colors"
                                >
                                    Become a Tutor
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">
                            Contact Us
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <span className="text-background/80">
                                    hello@saihometutors.com
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <span className="text-background/80">
                                    +1 (555) 123-4567
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-primary" />
                                <span className="text-background/80">
                                    123 Education Street, Learning City, LC
                                    12345
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-background/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-background/60 text-sm">
                            © 2024 Yatish Chandra Pandey. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a
                                href="#"
                                className="text-background/60 hover:text-primary transition-colors"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#"
                                className="text-background/60 hover:text-primary transition-colors"
                            >
                                Terms of Service
                            </a>
                            <a
                                href="#"
                                className="text-background/60 hover:text-primary transition-colors"
                            >
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
