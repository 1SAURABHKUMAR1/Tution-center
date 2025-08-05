import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Award } from 'lucide-react';
import heroImage from '@/assets/hero-education.jpg';
import ScrollButton from '@/components/ui/ScrollButton';

const Hero = ({ targetRef }) => {
    return (
        <section className="relative bg-gradient-subtle py-20 lg:py-32 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                                <span className="text-foreground">
                                    Excel with
                                </span>{' '}
                                <span className="bg-gradient-hero bg-clip-text text-transparent">
                                    Expert Tutors
                                </span>
                            </h1>
                            <p className="text-lg text-muted-foreground max-w-2xl">
                                Connect with qualified tutors for personalized
                                learning experiences. Whether you're a student
                                seeking help or an educator looking to teach, we
                                bring quality education to your doorstep.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="hero" size="lg">
                                <ScrollButton targetRef={targetRef}>
                                    Find Your Tutor
                                </ScrollButton>
                            </Button>
                            <Button variant="outline-hero" size="lg">
                                <ScrollButton targetRef={targetRef}>
                                    Become a Tutor
                                </ScrollButton>
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">
                                    1000+
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    Expert Tutors
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">
                                    5000+
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    Happy Students
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">
                                    50+
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    Subjects
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">
                                    95%
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    Success Rate
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="relative">
                        <div className="relative z-10">
                            <img
                                src={heroImage}
                                alt="Students learning with tutors"
                                className="rounded-2xl shadow-elegant"
                            />
                        </div>

                        {/* Floating Cards */}
                        <Card className="absolute -top-6 -left-6 z-20 shadow-card">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <BookOpen className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">
                                            Live Sessions
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            1-on-1 Learning
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="absolute -bottom-6 -right-6 z-20 shadow-card">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-secondary/10 rounded-lg">
                                        <Award className="h-5 w-5 text-secondary" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">
                                            Certified Tutors
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            Quality Assured
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
