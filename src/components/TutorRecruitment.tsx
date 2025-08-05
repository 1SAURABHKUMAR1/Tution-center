import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CheckCircle } from 'lucide-react';

const TutorRecruitment = () => {
    const requirements = [
        "Bachelor's degree or higher in your subject area",
        'Strong communication and interpersonal skills',
        'Previous tutoring or teaching experience preferred',
        'Reliable internet connection for online sessions',
        'Passion for helping students succeed',
    ];

    const subjects = [
        'Mathematics',
        'Science',
        'English',
        'History',
        'Languages',
        'Computer Science',
        'Art',
        'Music',
        'Test Prep',
        'Study Skills',
    ];

    return (
        <section id="become-tutor" className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Join Our Team of{' '}
                        <span className="text-accent">Expert Tutors</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Share your knowledge, make a difference in students'
                        lives, and build a rewarding career with SaiHomeTutors.
                        We're looking for passionate educators to join our
                        growing community.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Requirements & Subjects */}
                    <Card className="hover:shadow-card transition-all duration-300">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CheckCircle className="h-6 w-6 text-accent" />
                                Requirements
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {requirements.map((requirement, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                                        <span className="text-muted-foreground">
                                            {requirement}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="hover:shadow-card transition-all duration-300">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="h-6 w-6 text-accent" />
                                Subjects We Need
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {subjects.map((subject, index) => (
                                    <Badge
                                        key={index}
                                        variant="outline"
                                        className="border-accent/20 text-accent"
                                    >
                                        {subject}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default TutorRecruitment;
