const ScrollButton = ({ targetRef, children }) => {
    // The handler function is now encapsulated within this component.
    const handleScrollToSection = () => {
        if (targetRef.current) {
            targetRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    };

    console.log('ScrollButton rendered with targetRef:', targetRef);

    return <button onClick={handleScrollToSection}>{children}</button>;
};

export default ScrollButton;
