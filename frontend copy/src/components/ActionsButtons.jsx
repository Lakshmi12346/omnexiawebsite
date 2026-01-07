const ActionsButtons = () => {
    return (
        <div className="fab-container">
            <a
                href="tel:+91 78985986551"
                className="fab fab-call"
                title="Call Us"
            >
                <i className="fas fa-phone"></i>
            </a>
            <a
                href="https://wa.me/7898596551"
                target="_blank"
                rel="noopener noreferrer"
                className="fab fab-whatsapp"
                title="Chat on WhatsApp"
            >
                <i className="fab fa-whatsapp"></i>
            </a>
        </div>
    );
};

export default ActionsButtons;
