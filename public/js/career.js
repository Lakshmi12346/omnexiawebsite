// Career page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Function to view job description
    window.viewJD = function(title) {
        // Update the JD title
        document.getElementById('jd-title').textContent = title + ' - Job Description';
        
        // Show the JD viewer
        document.getElementById('jd-viewer').style.display = 'block';
        
        // Load JD content based on position
        const jdContent = document.getElementById('jd-content');
        
        let content = '';
        
        switch(title) {
            case 'Front-End Development Intern':
                content = `
                    <p><strong>Position:</strong> ${title}</p>
                    <p><strong>Location:</strong> Remote</p>
                    <p><strong>Duration:</strong> 3-9 months</p>
                    <p><strong>Compensation:</strong> Unpaid Internship</p>
                    
                    <p><strong>Technical Requirements:</strong></p>
                    <ul>
                        <li>HTML5, CSS3, JavaScript (ES6+)</li>
                        <li>React.js and Vue.js frameworks</li>
                        <li>Responsive Web Design</li>
                        <li>Version Control (Git)</li>
                        <li>RESTful APIs integration</li>
                    </ul>
                    
                    <p><strong>Responsibilities:</strong></p>
                    <ul>
                        <li>Develop responsive and interactive user interfaces</li>
                        <li>Collaborate with design team to implement UI/UX designs</li>
                        <li>Optimize applications for maximum speed and scalability</li>
                        <li>Write clean, maintainable, and efficient code</li>
                        <li>Participate in code reviews and team meetings</li>
                    </ul>
                    
                    <p><strong>Confidentiality Clause:</strong></p>
                    <p style="color: #d63031; font-weight: bold;">
                        All projects and work assignments are strictly confidential. Interns are prohibited from sharing 
                        any project details, code, or work-related information online or with third parties until the 
                        project is 100% completed and written permission is obtained from management. Violation will 
                        result in immediate termination and legal consequences.
                    </p>
                `;
                break;
                
            // Add other JD cases here...
                
            default:
                content = `<p>Job description not available.</p>`;
        }
        
        jdContent.innerHTML = content;
        
        // Scroll to the JD viewer
        document.getElementById('jd-viewer').scrollIntoView({ behavior: 'smooth' });
    }

    // Close JD viewer
    const closeJD = document.getElementById('close-jd');
    if (closeJD) {
        closeJD.addEventListener('click', function() {
            document.getElementById('jd-viewer').style.display = 'none';
        });
    }
});