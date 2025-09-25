import React from "react";

function About() {
  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">About</h1>
        <p>
          Hello, I'm Kaushik Rawat, a Web Developer specializing in the MERN Stack. With a solid IT background, I focus on building efficient, scalable, and visually engaging software solutions that make a meaningful impact.
        </p>
        <br />
        
        <h1 className="text-green-600 font-semibold text-xl">
          Education
        </h1>
        <span><ul className="list-disc list-inside">
         <li>B.Tech in Computer Science and Engineering</li>
         <li>Madan Mohan Malaviya University of Technology, Gorakhpur</li>
         <li><strong>Graduating:</strong> 2026</li> 
         </ul></span>
        
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Training
        </h1>
        <span>
        <strong>Networking and Cybersecurity Intern</strong> at UPRVUNL<br/>
                   June 2025 - July 2025 
           
        </span>
        <br/>
        <br/>
        <h1 className="text-green-600 font-semibold text-xl">
          Skills & Expertise
        </h1>
        <span>
          <ul className="list-disc list-inside">
         <li><strong>Programming Languages: </strong>C,C++,Javascript</li>
         <li><strong>Web development: </strong>MongoDB,Express.js,React.js,Node.js</li>
         <li><strong>Databases & Tools: </strong>MySQL,Git,Github</li>
         <li><strong>Curriculum: </strong>DSA,OOPs,OS,CN,DBMS,DAA</li>
         </ul>
        </span>
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Professional Experience
        </h1>
        <span>
          <strong>Networking and Cybersecurity Intern</strong><br/>
          Uttar Pradesh Rajya Vidyut Utpadan Nigam Limited(UPRVUNL)<br/>
          June 2025-July 2025<br/>
          <ul className="list-disc list-inside">
            <li>Worked on enterprise networking systems with VLANs, DHCP, and dual-line redundancy(PGCL & Sify).</li>
            <li>Gained exposure to secure data communication in thermal power plant operations.</li>
            <li>Learned network monitoring, switch configurations(Aruba & Fortinet), and basics of industrial IT infrastructure.</li>
            <li>Observed real-time cybersecurity practices including firewall policies, VPN security, and threat detection.</li>
          </ul>
        </span>
       
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Mission Statement
        </h1>
        <p>
          Aspiring Computer Science Engineer aiming to specialize in software development and cybersecurity, with a strong foundation in algorithms, web technologies, and network security.
        </p>
      </div>
    </div>
  );
}

export default About;
