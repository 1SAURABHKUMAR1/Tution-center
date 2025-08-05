import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    Calculator,
    Globe,
    Atom,
    PenTool,
    Brain,
    Clock,
    Users,
    Award,
} from 'lucide-react';
import ScrollButton from '@/components/ui/ScrollButton';

const Services = ({ targetRef }) => {
    const subjects = [
        {
            icon: Calculator,
            title: 'Mathematics',
            description:
                'From basic arithmetic to advanced calculus and statistics',
            color: 'text-blue-600',
        },
        {
            icon: Atom,
            title: 'Science',
            description:
                'Physics, Chemistry, Biology, and Environmental Science',
            color: 'text-green-600',
        },
        {
            icon: Globe,
            title: 'Languages',
            description: 'English, Spanish, French, and other world languages',
            color: 'text-purple-600',
        },
        {
            icon: PenTool,
            title: 'Arts & Design',
            description:
                'Creative writing, visual arts, music, and digital design',
            color: 'text-pink-600',
        },
        {
            icon: BookOpen,
            title: 'Academic Support',
            description: 'Homework help and study skills development',
            color: 'text-indigo-600',
        },
    ];

    const features = [
        {
            icon: Clock,
            title: 'Flexible Scheduling',
            description: 'Learn at your own pace with tutors available 24/7',
        },
        {
            icon: Users,
            title: 'Personalized Learning',
            description: 'One-on-one sessions tailored to your learning style',
        },
        {
            icon: Award,
            title: 'Expert Tutors',
            description: 'Qualified educators with proven track records',
        },
    ];

    return (
        <section id="services" className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Comprehensive{' '}
                        <span className="text-primary">Tutoring Services</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        We offer expert tutoring across multiple subjects and
                        skill levels, ensuring every student gets the
                        personalized attention they deserve.
                    </p>
                </div>

                {/* Subjects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {subjects.map((subject, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1"
                        >
                            <CardHeader className="pb-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-muted rounded-lg">
                                        <subject.icon
                                            className={`h-6 w-6 ${subject.color}`}
                                        />
                                    </div>
                                    <CardTitle className="text-lg">
                                        {subject.title}
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    {subject.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center">
                            <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                                <feature.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-muted-foreground">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <Button variant="hero" size="lg">
                        <ScrollButton targetRef={targetRef}>
                            Get Started Today
                        </ScrollButton>
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Services;
