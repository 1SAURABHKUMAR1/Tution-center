import React, { forwardRef, useState } from 'react';
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';

const ContactSection = forwardRef((props, ref) => {
    const [map, setMap] = React.useState(null);
    const [formData, setFormData] = useState({
        parentName: '',
        email: '',
        type: 'student',
        message: '',
    });

    const containerStyle = {
        width: '100%',
        height: '100%',
    };

    //location of your map
    const center = {
        lat: -3.745,
        lng: -38.523,
    };

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: 'YOUR_API_KEY',
    });

    const onLoad = React.useCallback(function callback(map) {
        // This is just an example of getting and using the map instance!!! don't just blindly copy!
        const bounds = new window.google.maps.LatLngBounds(center);
        map.fitBounds(bounds);

        setMap(map);
    }, []);

    const onUnmount = React.useCallback(function callback(map) {
        setMap(null);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle form submission here
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <section id="contact" className="py-15 bg-background" ref={ref}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Want to join our{' '}
                        <span className="text-primary">programs?</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Please contact us with any topic inquiries, questions,
                        online teaching programs, student activities, or
                        anything related to general info.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Contact Form */}
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Form</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div>
                                        <Label htmlFor="parentName">
                                            Parent's Name *
                                        </Label>
                                        <Input
                                            id="parentName"
                                            value={formData.parentName}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'parentName',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="email">Email *</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'email',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label>I want to join as a: *</Label>
                                        <RadioGroup
                                            value={formData.type}
                                            onValueChange={(value) =>
                                                handleInputChange('type', value)
                                            }
                                            className="mt-2"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="student"
                                                    id="student"
                                                />
                                                <Label htmlFor="student">
                                                    Student
                                                </Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="teacher"
                                                    id="teacher"
                                                />
                                                <Label htmlFor="teacher">
                                                    Teacher
                                                </Label>
                                            </div>
                                        </RadioGroup>
                                    </div>

                                    <div>
                                        <Label htmlFor="message">
                                            Questions or message *
                                        </Label>
                                        <Textarea
                                            id="message"
                                            value={formData.message}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    'message',
                                                    e.target.value,
                                                )
                                            }
                                            rows={5}
                                            required
                                        />
                                    </div>

                                    <Button type="submit" className="w-full">
                                        Submit
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Map and Contact Info */}
                    <div className="space-y-6">
                        {/* Map */}
                        <div className="h-80 rounded-lg overflow-hidden border">
                            {isLoaded ? (
                                <GoogleMap
                                    mapContainerStyle={containerStyle}
                                    center={center}
                                    zoom={10}
                                    onLoad={onLoad}
                                    onUnmount={onUnmount}
                                >
                                    <></>
                                </GoogleMap>
                            ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                    <p className="text-muted-foreground">
                                        Map will appear here once valid map
                                        token is provided
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Contact Information */}
                        <div className="grid gap-4">
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-5 w-5 text-primary" />
                                        <div>
                                            <h3 className="font-semibold">
                                                Address
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                123 Education Street, Learning
                                                City, LC 12345
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Phone className="h-5 w-5 text-primary" />
                                        <div>
                                            <h3 className="font-semibold">
                                                Phone
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                +1 (555) 123-4567
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Mail className="h-5 w-5 text-primary" />
                                        <div>
                                            <h3 className="font-semibold">
                                                Email
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                hello@saihometutors.com
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-5 w-5 text-primary" />
                                        <div>
                                            <h3 className="font-semibold">
                                                Work Hours
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                Mon-Fri: 9:00 AM - 6:00 PM
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Sat-Sun: 10:00 AM - 4:00 PM
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default ContactSection;
