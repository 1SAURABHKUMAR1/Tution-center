import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, BookOpen, TrendingUp } from 'lucide-react';
import ScrollButton from './ui/ScrollButton';

const HowItWorks = ({ targetRef }) => {
    const studentSteps = [
        {
            icon: Search,
            title: 'Find Your Tutor',
            description:
                'Browse our network of qualified tutors and find the perfect match for your needs.',
            step: '01',
        },
        {
            icon: UserPlus,
            title: 'Book a Session',
            description:
                'Schedule a convenient time for your first lesson with your chosen tutor.',
            step: '02',
        },
        {
            icon: BookOpen,
            title: 'Start Learning',
            description:
                'Begin your personalized learning journey with expert guidance.',
            step: '03',
        },
        {
            icon: TrendingUp,
            title: 'Track Progress',
            description:
                'Monitor your improvement and achieve your academic goals.',
            step: '04',
        },
    ];

    const tutorSteps = [
        {
            icon: UserPlus,
            title: 'Create Your Profile',
            description:
                'Sign up and showcase your qualifications, subjects, and teaching experience.',
            step: '01',
        },
        {
            icon: BookOpen,
            title: 'Set Your Schedule',
            description:
                'Choose your availability and set competitive rates for your sessions.',
            step: '02',
        },
        {
            icon: Search,
            title: 'Connect with Students',
            description: 'Get matched with students who need your expertise.',
            step: '03',
        },
        {
            icon: TrendingUp,
            title: 'Grow Your Income',
            description:
                'Build a successful tutoring business with our support.',
            step: '04',
        },
    ];

    return (
        <section id="how-it-works" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        How <span className="text-primary">SaiHomeTutors</span>{' '}
                        Works
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Getting started is simple. Whether you're looking for a
                        tutor or want to become one, our platform makes the
                        process seamless and efficient.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* For Students */}
                    <div>
                        <div className="text-center mb-12">
                            <h3 className="text-2xl font-bold mb-4 text-primary">
                                For Students
                            </h3>
                            <p className="text-muted-foreground">
                                Find the perfect tutor and start your learning
                                journey in just a few clicks.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {studentSteps.map((step, index) => (
                                <Card
                                    key={index}
                                    className="relative overflow-hidden group hover:shadow-card transition-all duration-300"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                                    <step.icon className="h-6 w-6 text-primary" />
                                                </div>
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="text-lg font-semibold">
                                                        {step.title}
                                                    </h4>
                                                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                                                        {step.step}
                                                    </span>
                                                </div>
                                                <p className="text-muted-foreground">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="text-center mt-8">
                            <Button variant="hero">
                                <ScrollButton targetRef={targetRef}>
                                    Find a Tutor
                                </ScrollButton>
                            </Button>
                        </div>
                    </div>

                    {/* For Tutors */}
                    <div>
                        <div className="text-center mb-12">
                            <h3 className="text-2xl font-bold mb-4 text-secondary">
                                For Tutors
                            </h3>
                            <p className="text-muted-foreground">
                                Join our community of educators and start
                                earning by sharing your knowledge.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {tutorSteps.map((step, index) => (
                                <Card
                                    key={index}
                                    className="relative overflow-hidden group hover:shadow-card transition-all duration-300"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                                                    <step.icon className="h-6 w-6 text-secondary" />
                                                </div>
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="text-lg font-semibold">
                                                        {step.title}
                                                    </h4>
                                                    <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded">
                                                        {step.step}
                                                    </span>
                                                </div>
                                                <p className="text-muted-foreground">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="text-center mt-8">
                            <Button variant="secondary">
                                <ScrollButton targetRef={targetRef}>
                                    Become a Tutor
                                </ScrollButton>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
