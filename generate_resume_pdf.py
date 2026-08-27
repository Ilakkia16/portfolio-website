"""
Generate a clean, valid PDF for Ilakkia R's Resume
"""

def generate_pdf(filename="resume.pdf"):
    # Clean PDF 1.4 template generator
    lines = [
        "ILAKKIA R",
        "Artificial Intelligence & Data Science Enthusiast",
        "Location: Chennai, Tamil Nadu | Email: ammuilakkia4@gmail.com",
        "LinkedIn: linkedin.com/in/ilakkia-r-42427829b",
        "",
        "EDUCATION",
        "--------------------------------------------------------------------------------",
        "* Sri Sairam Engineering College, Chennai",
        "  B.Tech in Artificial Intelligence and Data Science | CGPA: 8.84",
        "* Sambaviga Higher Secondary School, Sivaganga",
        "  Bio-Maths (12th Grade) | Percentage: 92%",
        "",
        "EXPERIENCE",
        "--------------------------------------------------------------------------------",
        "* Jorim Technology Solutions Private Limited - Project Intern (Data Analytics Intern)",
        "  - Specialized in data visualization and dashboard development",
        "  - Transformed raw data into meaningful insights using Power BI and Excel",
        "  - Designed interactive dashboards, performed trend analysis, supported decision-making",
        "",
        "PROJECTS",
        "--------------------------------------------------------------------------------",
        "* Immersive AR/VR Platform for Space Education",
        "  Technologies: C#, Unity, Unreal Engine, AR/VR, 3D Simulation",
        "  - Interactive 3D simulations and user-centric real-time environments",
        "* RFM Customer Segmentation Analysis",
        "  Technologies: Python, Excel, Power BI",
        "  - Segmented customer behavior to identify high-value cohorts & marketing insights",
        "",
        "ACHIEVEMENTS",
        "--------------------------------------------------------------------------------",
        "* Top 100 - Smart India Hackathon (SIH)",
        "* 1st Prize - Vault Breakout (Debugging Event), Electra 2K24",
        "* 3rd Prize - Innovathon 4.0 (Immersive AR/VR for Space Education)",
        "",
        "TECHNICAL SKILLS",
        "--------------------------------------------------------------------------------",
        "* Programming: Python, C, Java (Basics)",
        "* Tools & Tech: Power BI, Excel, UiPath",
        "* Core Concepts: Data Structures & Algorithms, DBMS, Big Data Analytics",
        "",
        "CERTIFICATIONS & CONTINUOUS LEARNING",
        "--------------------------------------------------------------------------------",
        "* Operating System (NPTEL) | Human Computer Interaction (NPTEL)",
        "* Advanced Computer Architecture (NPTEL) | Gen AI for Software Development (IBM)",
        "* Cyber Security (Microsoft) | Digital Skills (Accenture)",
        "* Networking (Cisco) | Fundamentals of Gen AI (GUVI - HCL)",
        "",
        "SOFT SKILLS & LEADERSHIP",
        "--------------------------------------------------------------------------------",
        "* Problem Solving, Teamwork, Quick Learner, Adaptability, Content Writing",
        "* NSS Volunteering, Event Coordination, SDG Project Development"
    ]

    # Build stream content
    stream_content = "BT\n/F1 10 Tf\n40 760 Td\n14 TL\n"
    
    # Title formatting
    stream_content += "/F2 16 Tf\n(ILAKKIA R) Tj\nT*\n/F1 10 Tf\n"
    
    for line in lines[1:]:
        safe_line = line.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
        if line.startswith("EDUCATION") or line.startswith("EXPERIENCE") or line.startswith("PROJECTS") or line.startswith("ACHIEVEMENTS") or line.startswith("TECHNICAL SKILLS") or line.startswith("CERTIFICATIONS") or line.startswith("SOFT SKILLS"):
            stream_content += f"/F2 11 Tf\n({safe_line}) Tj\nT*\n/F1 9 Tf\n"
        elif "---" in line:
            stream_content += f"({safe_line}) Tj\nT*\n"
        else:
            stream_content += f"({safe_line}) Tj\nT*\n"
            
    stream_content += "ET\n"
    
    stream_bytes = stream_content.encode('latin1')
    stream_len = len(stream_bytes)

    objects = []
    # 1: Catalog
    objects.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    # 2: Pages
    objects.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    # 3: Page
    objects.append(b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>")
    # 4: Stream
    objects.append(f"<< /Length {stream_len} >>\nstream\n".encode('latin1') + stream_bytes + b"\nendstream")
    # 5: Font F1 (Helvetica)
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    # 6: Font F2 (Helvetica-Bold)
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")

    pdf = bytearray(b"%PDF-1.4\n")
    offsets = []
    
    for i, obj in enumerate(objects, 1):
        offsets.append(len(pdf))
        pdf.extend(f"{i} 0 obj\n".encode('latin1'))
        pdf.extend(obj)
        pdf.extend(b"\nendobj\n")
        
    xref_offset = len(pdf)
    pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode('latin1'))
    for off in offsets:
        pdf.extend(f"{off:010d} 00000 n \n".encode('latin1'))
        
    pdf.extend(f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode('latin1'))

    with open(filename, "wb") as f:
        f.write(pdf)
    print(f"Generated {filename} successfully ({len(pdf)} bytes)")

if __name__ == "__main__":
    generate_pdf("resume.pdf")
