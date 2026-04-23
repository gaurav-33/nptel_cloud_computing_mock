const quizData = [
    // --- MOCK EXAM 5 ---
    {
        question: "Q1. What does the ACM definition of Computing encompass?",
        options: [
            "A) Only designing hardware and software.",
            "B) Any goal-oriented activity requiring, benefiting from, or creating computers, including designing hardware/software, processing information, and creating intelligent systems.",
            "C) Primarily processing information and creating intelligent systems.",
            "D) Only activities related to high-end scientific research."
        ],
        correctIndex: 1
    },
    {
        question: "Q2. According to the NIST definition, what is a key characteristic of Cloud Computing regarding resource provisioning?",
        options: [
            "A) Resources are provisioned only with significant human interaction.",
            "B) Resources require long lead times for provisioning.",
            "C) Resources can be rapidly provisioned and released with minimal management effort or service provider interaction.",
            "D) Resources are static and cannot be easily changed once provisioned."
        ],
        correctIndex: 2
    },
    {
        question: "Q3. Which cloud service model is analogous to using a ride-sharing service, where you just use it to get to your destination?",
        options: [
            "A) Infrastructure as a Service (IaaS)",
            "B) Platform as a Service (PaaS)",
            "C) Software as a Service (SaaS)",
            "D) Anything as a Service (XaaS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q4. What is the primary method for achieving elasticity in the cloud by adding more machines (nodes) to a resource pool?",
        options: [
            "A) Vertical Scaling (Scale-Up)",
            "B) Horizontal Scaling (Scale-Out)",
            "C) Resource Pooling",
            "D) Virtualization"
        ],
        correctIndex: 1
    },
    {
        question: "Q5. What is the core technology that differentiates cloud computing from the traditional client-server model?",
        options: [
            "A) Dedicated servers",
            "B) Virtualization",
            "C) Fixed IP addresses",
            "D) Request-response model"
        ],
        correctIndex: 1
    },
    {
        question: "Q6. Which cloud deployment model is provisioned for open use by the general public and operated by a third-party provider (e.g., AWS, Azure, Google Cloud)?",
        options: [
            "A) Private Cloud",
            "B) Community Cloud",
            "C) Public Cloud",
            "D) Hybrid Cloud"
        ],
        correctIndex: 2
    },
    {
        question: "Q7. What is the software layer that creates and runs virtual machines (VMs) and sits between the hardware and the virtual machines, managing resource allocation?",
        options: [
            "A) Guest OS",
            "B) Host OS",
            "C) Hypervisor (VMM)",
            "D) Cloud Manager"
        ],
        correctIndex: 2
    },
    {
        question: "Q8. What is the primary purpose of XML (Extensible Markup Language)?",
        options: [
            "A) To display data for human users in web browsers.",
            "B) To structure and transport data for machines in a text-based, self-describing format.",
            "C) To define programming logic for web applications.",
            "D) To manage network protocols for data transmission."
        ],
        correctIndex: 1
    },
    {
        question: "Q9. What is a formal, legally binding contract between a service provider and a service consumer that defines the level of service, responsibilities, and remedies for non-compliance?",
        options: [
            "A) Key Performance Indicator (KPI)",
            "B) Service Level Objective (SLO)",
            "C) Service Level Agreement (SLA)",
            "D) Quality of Service (QoS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q10. Which OpenStack component is the official web-based user interface (dashboard) for managing services and provisioning resources?",
        options: [
            "A) Nova",
            "B) Neutron",
            "C) Horizon",
            "D) Keystone"
        ],
        correctIndex: 2
    },
    {
        question: "Q11. What is the significance of Service Level Agreements (SLAs) in the cloud business model?",
        options: [
            "A) They primarily define the marketing strategy for cloud services.",
            "B) They translate technical capabilities into measurable, contractual obligations, allowing consumers to choose services based on specific needs.",
            "C) They are only used for internal resource management within the cloud provider's infrastructure.",
            "D) They dictate the programming languages used for cloud applications."
        ],
        correctIndex: 1
    },
    {
        question: "Q12. Which computing paradigm introduced the concept of tapping into a vast pool of computing power like a utility, often harnessing underutilized compute cycles, and treated geographically dispersed resources as a single, virtual supercomputer?",
        options: [
            "A) Distributed Systems",
            "B) Cluster Computing",
            "C) Utility Computing",
            "D) Grid Computing"
        ],
        correctIndex: 3
    },
    {
        question: "Q13. In the IaaS cloud service model, what is the user primarily responsible for managing?",
        options: [
            "A) Physical hardware, networking, and storage.",
            "B) The hypervisor and underlying operating system.",
            "C) The operating system, applications, and data.",
            "D) The complete development and deployment environment including databases and web servers."
        ],
        correctIndex: 2
    },
    {
        question: "Q14. Which architectural concern, described as a 'vertical stack', is not confined to a single layer (like IaaS or PaaS) but cuts across the entire service stack, from hardware to the application?",
        options: [
            "A) Elasticity",
            "B) Interoperability",
            "C) Management and Security",
            "D) Performance"
        ],
        correctIndex: 2
    },
    {
        question: "Q15. When is PaaS (Platform as a Service) typically ideal to use?",
        options: [
            "A) For applications requiring real-time data or extremely fast processing.",
            "B) For projects where developers want to focus on application logic, not infrastructure management.",
            "C) For mission-critical operations requiring the absolute highest level of performance and custom hardware.",
            "D) For situations where regulations prohibit hosting data externally."
        ],
        correctIndex: 1
    },
    {
        question: "Q16. What is a key characteristic of a Community Cloud?",
        options: [
            "A) It is exclusively used by a single organization.",
            "B) It is open for use by the general public.",
            "C) It is shared by several organizations with common concerns like security, compliance, or mission.",
            "D) It is a mix of two or more distinct cloud infrastructures."
        ],
        correctIndex: 2
    },
    {
        question: "Q17. Which XML parser is best suited for parsing very large XML files or streaming data in real-time due to its low memory footprint and event-based nature?",
        options: [
            "A) DOM Parser",
            "B) SAX Parser",
            "C) XSLT Processor",
            "D) XPath Evaluator"
        ],
        correctIndex: 1
    },
    {
        question: "Q18. What does the Coefficient of Variation (CV) measure in cloud economics, and what does a lower CV signify?",
        options: [
            "A) It measures the absolute peak demand; a lower CV means higher peak demand.",
            "B) It measures the total cost of ownership; a lower CV means lower costs.",
            "C) It measures the relative variability of a data series; a lower CV signifies a 'smoother,' more predictable demand.",
            "D) It measures the network latency; a lower CV means higher latency."
        ],
        correctIndex: 2
    },
    {
        question: "Q19. What is the primary difference in data organization between Bigtable and traditional relational databases?",
        options: [
            "A) Bigtable is row-oriented, while relational databases are column-oriented.",
            "B) Bigtable is designed for small datasets, while relational databases handle massive data.",
            "C) Bigtable is column-oriented and optimized for analytics and sparse data, while relational databases are typically row-oriented.",
            "D) Bigtable uses SQL for queries, while relational databases use NoSQL."
        ],
        correctIndex: 2
    },
    {
        question: "Q20. What is the primary goal of MapReduce regarding parallel efficiency and scalability?",
        options: [
            "A) To minimize the number of processors used regardless of data size.",
            "B) To ensure that efficiency decreases as the workload and resources increase proportionally.",
            "C) To maintain high efficiency as the workload (data size) and resources (number of processors) increase proportionally.",
            "D) To eliminate the need for fault tolerance in distributed systems."
        ],
        correctIndex: 2
    },
    {
        question: "Q21. Which OpenStack component is responsible for managing and storing virtual machine disk images (e.g., Ubuntu, CentOS) that Nova uses to launch new VMs?",
        options: [
            "A) Nova",
            "B) Neutron",
            "C) Keystone",
            "D) Glance"
        ],
        correctIndex: 3
    },
    {
        question: "Q22. In Microsoft Azure's architectural blueprint, what is the primary function of a Worker Role?",
        options: [
            "A) To handle incoming user requests and present information to the user.",
            "B) To manage the underlying physical hardware and virtualization.",
            "C) To run background processing, distributed tasks, or other complex, non-interactive computations.",
            "D) To store persistent data in blobs or tables."
        ],
        correctIndex: 2
    },
    {
        question: "Q23. How do the core principles of Distributed Computing (fault tolerance, resource sharing, scalability) fundamentally enable the cloud computing paradigm?",
        options: [
            "A) They allow cloud providers to operate with a single point of failure, simplifying management.",
            "B) They ensure that cloud resources are always physically located in a single data center for optimal performance.",
            "C) They provide the fundamental building blocks for high availability, elasticity, and efficiency, allowing the cloud to withstand failures, share resources, and expand on-demand.",
            "D) They prioritize individual node autonomy over collaboration, making cloud services less interdependent."
        ],
        correctIndex: 2
    },
    {
        question: "Q24. What are the primary trade-offs or concerns that must be weighed against the advantages (cost, scalability, reliability) of cloud computing?",
        options: [
            "A) Reduced need for internet connection and simplified resource management.",
            "B) Enhanced data privacy and guaranteed performance consistency.",
            "C) Security, data privacy, performance variability, and dependency on a constant internet connection.",
            "D) Lower capital expenditure and increased control over infrastructure."
        ],
        correctIndex: 2
    },
    {
        question: "Q25. According to the Popek & Goldberg Requirements, what are the three formal conditions for a computer architecture to efficiently support virtualization?",
        options: [
            "A) High availability, low latency, and strong encryption.",
            "B) Equivalence, Resource Control, and Efficiency.",
            "C) Multi-tenancy, elasticity, and on-demand self-service.",
            "D) Hardware-assisted, paravirtualized, and full virtualization support."
        ],
        correctIndex: 1
    },
    {
        question: "Q26. Describe the XML processing workflow, specifically differentiating between a 'well-formed' and a 'valid' XML document.",
        options: [
            "A) A 'well-formed' document conforms to a schema, while a 'valid' document has correct syntax. The parser first checks validity, then well-formedness.",
            "B) A 'well-formed' document is syntactically correct (e.g., closed tags, one root), and a 'valid' document is a well-formed document that also conforms to a separate schema (DTD/XSD). The parser checks well-formedness first.",
            "C) A 'well-formed' document is one that can be displayed in a web browser, and a 'valid' document is one that contains only text. No parsing is needed.",
            "D) There is no difference; 'well-formed' and 'valid' are interchangeable terms for XML documents."
        ],
        correctIndex: 1
    },
    {
        question: "Q27. In cloud economics, under what condition is the cloud generally more economical than owning on-premise infrastructure, considering peak demand (P), average demand (A), and utility premium (U)?",
        options: [
            "A) When P / A < U",
            "B) When P = A",
            "C) When P / A > U",
            "D) When U is very low, regardless of P/A"
        ],
        correctIndex: 2
    },
    {
        question: "Q28. Explain the key difference in parallel efficiency between 'dividing the words' and 'dividing the documents' approaches for a word-counting problem, and why the latter aligns with MapReduce.",
        options: [
            "A) 'Dividing the words' is more efficient because each processor scans fewer documents. MapReduce aligns with this by assigning specific words to processors.",
            "B) 'Dividing the words' is inefficient because processors waste time reading irrelevant documents, leading to decreasing efficiency with more processors. 'Dividing the documents' is efficient because every read is useful, aligning with MapReduce's strategy for scalability.",
            "C) Both approaches have similar parallel efficiency. MapReduce can use either, depending on the data size.",
            "D) 'Dividing the documents' is less efficient due to increased communication overhead. MapReduce avoids this by centralizing all data processing."
        ],
        correctIndex: 1
    },
    {
        question: "Q29. Describe the coordinated process of launching a new Virtual Machine (VM) in OpenStack, highlighting the roles of at least three different core components.",
        options: [
            "A) Horizon directly launches the VM, then Keystone assigns an IP address, and Glance provides storage.",
            "B) The user requests a VM via Horizon, Keystone authenticates, Nova schedules it, Glance provides the OS image, and Neutron allocates network resources.",
            "C) Neutron creates the VM, Cinder provides the OS image, and Nova handles user authentication.",
            "D) Glance authenticates the user, Nova manages network resources, and Horizon schedules the VM on a physical host."
        ],
        correctIndex: 1
    },
    {
        question: "Q30. A cloud service guarantees 99.95% availability. Over a 30-day month, with service expected 12 hours/day, the total observed downtime was 9 hours and 40 minutes. If the monthly cost is $1500, and a 25% service credit is applied if availability is <99%, and 10% if <99.95% but >=99%, what is the effective cost?",
        options: [
            "A) $1500 (no violation)",
            "B) $1350 (10% credit)",
            "C) $1125 (25% credit)",
            "D) $750 (50% credit)"
        ],
        correctIndex: 2
    },

    // --- MOCK EXAM 4 ---
    {
        question: "Q1. What does XaaS stand for in cloud computing?",
        options: [
            "A) eXtra as a Service",
            "B) Anything as a Service",
            "C) eXtreme as a Service",
            "D) All as a Service"
        ],
        correctIndex: 1
    },
    {
        question: "Q2. Which cloud service model delivers ready-to-use software applications over the web, typically via a web browser?",
        options: [
            "A) IaaS (Infrastructure as a Service)",
            "B) PaaS (Platform as a Service)",
            "C) SaaS (Software as a Service)",
            "D) XaaS (Anything as a Service)"
        ],
        correctIndex: 2
    },
    {
        question: "Q3. What is the primary method for achieving elasticity in the cloud by adding more machines (nodes) to a resource pool to increase capacity?",
        options: [
            "A) Vertical Scaling (Scale-Up)",
            "B) Horizontal Scaling (Scale-Out)",
            "C) Diagonal Scaling",
            "D) Static Scaling"
        ],
        correctIndex: 1
    },
    {
        question: "Q4. What is the core technology that differentiates cloud computing from the traditional client-server model, enabling multi-tenancy and dynamic resource allocation?",
        options: [
            "A) Dedicated Servers",
            "B) Virtualization",
            "C) Fixed IP Addressing",
            "D) Local Storage"
        ],
        correctIndex: 1
    },
    {
        question: "Q5. Which cloud deployment model is provisioned for open use by the general public, owned and operated by a third-party provider (e.g., AWS, Azure, Google Cloud)?",
        options: [
            "A) Private Cloud",
            "B) Community Cloud",
            "C) Public Cloud",
            "D) Hybrid Cloud"
        ],
        correctIndex: 2
    },
    {
        question: "Q6. What is the software layer that creates and runs virtual machines (VMs) and manages the allocation of physical resources to each VM?",
        options: [
            "A) Guest OS",
            "B) Host OS",
            "C) Hypervisor (VMM)",
            "D) Application Layer"
        ],
        correctIndex: 2
    },
    {
        question: "Q7. What is the minimum requirement for an XML document to be processed by any XML parser, ensuring all tags are closed, properly nested, and there is one root element?",
        options: [
            "A) Valid XML",
            "B) Schema-compliant XML",
            "C) Well-Formed XML",
            "D) DTD-compliant XML"
        ],
        correctIndex: 2
    },
    {
        question: "Q8. What is a formal, legally binding contract between a service provider and a service consumer that defines the level of service, responsibilities, and remedies for non-compliance?",
        options: [
            "A) Key Performance Indicator (KPI)",
            "B) Service Level Objective (SLO)",
            "C) Service Level Agreement (SLA)",
            "D) Quality of Service (QoS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q9. What economic principle states that cost per unit decreases as the scale of operation increases, often seen in large cloud providers?",
        options: [
            "A) Utility Pricing",
            "B) Statistical Multiplexing",
            "C) Economies of Scale",
            "D) Coefficient of Variation"
        ],
        correctIndex: 2
    },
    {
        question: "Q10. In Docker, what is a lightweight, standalone, executable package that includes everything needed to run a piece of software: the code, runtime, system tools, libraries, and settings?",
        options: [
            "A) Virtual Machine",
            "B) Image",
            "C) Hypervisor",
            "D) Kernel"
        ],
        correctIndex: 1
    },
    {
        question: "Q11. Which computing paradigm introduced the concept of tapping into a vast pool of computing power like a utility, often harnessing underutilized compute cycles, and is analogous to an 'electrical grid'?",
        options: [
            "A) Distributed Systems",
            "B) Cluster Computing",
            "C) Grid Computing",
            "D) Utility Computing"
        ],
        correctIndex: 2
    },
    {
        question: "Q12. Which NIST essential characteristic of cloud computing ensures that capabilities can be elastically provisioned and released—in some cases automatically—to scale rapidly outward and inward commensurate with demand?",
        options: [
            "A) On-Demand Self-Service",
            "B) Broad Network Access",
            "C) Resource Pooling",
            "D) Rapid Elasticity"
        ],
        correctIndex: 3
    },
    {
        question: "Q13. Which XML parser builds a complete in-memory tree representation of an entire XML document, allowing for random access, complex queries, and dynamic modification of the document?",
        options: [
            "A) SAX Parser",
            "B) DOM Parser",
            "C) XSLT Processor",
            "D) XPath Engine"
        ],
        correctIndex: 1
    },
    {
        question: "Q14. In Service Oriented Architecture (SOA), which component acts as the 'Yellow Pages' or directory for web services, allowing service providers to publish their services and for consumers to find them?",
        options: [
            "A) XML",
            "B) SOAP",
            "C) WSDL",
            "D) UDDI"
        ],
        correctIndex: 3
    },
    {
        question: "Q15. Which distributed file system, designed to store massive files (terabytes) across large clusters of commodity hardware, provides the foundational storage layer for many cloud data systems and is often implemented as HDFS?",
        options: [
            "A) NTFS",
            "B) FAT32",
            "C) Google File System (GFS)",
            "D) ext4"
        ],
        correctIndex: 2
    },
    {
        question: "Q16. In MapReduce, what is the primary purpose of the Reducer task?",
        options: [
            "A) To split the input data into smaller chunks.",
            "B) To apply a user-defined function to each data chunk and emit key-value pairs.",
            "C) To receive intermediate key-value pairs, group them by key, and aggregate the values.",
            "D) To manage fault tolerance and task scheduling."
        ],
        correctIndex: 2
    },
    {
        question: "Q17. In OpenStack, which service is the primary compute engine, responsible for managing the entire lifecycle of virtual machines (VMs), including spawning, scheduling, and decommissioning?",
        options: [
            "A) Horizon",
            "B) Neutron",
            "C) Nova",
            "D) Keystone"
        ],
        correctIndex: 2
    },
    {
        question: "Q18. In Microsoft Azure's architectural blueprint, which computational role is designed for running background processing, distributed tasks, or other complex, non-interactive computations?",
        options: [
            "A) Web Role",
            "B) Front-End Role",
            "C) Worker Role",
            "D) Database Role"
        ],
        correctIndex: 2
    },
    {
        question: "Q19. When calculating the average of a set of integers using MapReduce, if mappers emit local averages and counts, why can't the reducer simply average the incoming local averages?",
        options: [
            "A) Because the reducer only processes sums, not averages.",
            "B) Because the local averages might be based on different numbers of elements.",
            "C) Because the reducer needs to sort the data first.",
            "D) Because the local averages are not weighted."
        ],
        correctIndex: 1
    },
    {
        question: "Q20. According to the lecture, what are the three goals of security management in any complex system?",
        options: [
            "A) Identification, Authentication, Authorization",
            "B) Prevention, Detection, Recovery",
            "C) Confidentiality, Integrity, Availability",
            "D) Policy, Mechanism, Trust"
        ],
        correctIndex: 1
    },
    {
        question: "Q21. What is the core mechanism of Mobile Cloud Computing (MCC) that involves migrating data-intensive or computationally heavy parts of an application from a mobile device to a resourceful server in the cloud for execution?",
        options: [
            "A) Data Caching",
            "B) Computation Offloading",
            "C) Local Processing",
            "D) Device Synchronization"
        ],
        correctIndex: 1
    },
    {
        question: "Q22. In Sensor Cloud, what is a software-based emulation of a physical sensor that obtains its data from one or more underlying physical sensors, providing a customized and transparent view to users and applications?",
        options: [
            "A) Physical Sensor (PS)",
            "B) Sensor Cloud Proxy",
            "C) Virtual Sensor (VS)",
            "D) Derived Sensor"
        ],
        correctIndex: 2
    },
    {
        question: "Q23. In the proposed Coordinated Voltage Control (CVC) scheme for AC-DC hybrid smart grids, what is the strategic reason for introducing an intentional time delay on fast-acting devices (like DSTATCOM) during steady and dynamic states?",
        options: [
            "A) To allow the system to cool down and prevent overheating.",
            "B) To give slow-acting devices (like OLTC) enough time to contribute to voltage correction and preserve reactive power reserves of fast devices.",
            "C) To increase the overall response time of the system for better stability.",
            "D) To simplify the control logic by reducing simultaneous actions."
        ],
        correctIndex: 1
    },
    {
        question: "Q24. According to the experimental findings presented in the lecture, what was the Total Harmonic Distortion (TSD) of the source current reduced to after compensation by the Unified Power Quality Conditioner (UPQC), bringing it well below the IEEE 519 standard of 5%?",
        options: [
            "A) 26.19%",
            "B) 10.5%",
            "C) 5.0%",
            "D) 3.1%"
        ],
        correctIndex: 3
    },
    {
        question: "Q25. In an isolated DC microgrid operating in surplus power mode with a full battery (SOC is not full), what action is taken by the Power Flow Control Strategy (PFCS) to prevent system instability?",
        options: [
            "A) The microgrid exports excess energy to the main grid.",
            "B) The battery discharges to cover the surplus.",
            "C) The PV system is commanded to operate in 'off-MPP' mode, reducing its output.",
            "D) Non-essential loads are shed to consume the excess power."
        ],
        correctIndex: 2
    },
    {
        question: "Q26. What is the primary reason asymmetrical faults are significantly more disruptive to Doubly-Fed Induction Generator (DFIG) operation compared to symmetrical faults of the same voltage depth?",
        options: [
            "A) Asymmetrical faults cause higher voltage dips.",
            "B) Asymmetrical faults introduce negative sequence components, leading to severe instability in rotating machines.",
            "C) Symmetrical faults are easier for DFIG control systems to manage.",
            "D) Asymmetrical faults only affect one phase, making them harder to detect."
        ],
        correctIndex: 1
    },
    {
        question: "Q27. Which virtualization approach combines the performance of paravirtualization with the compatibility of full virtualization by leveraging special processor extensions (e.g., Intel VT-x, AMD-V) to run an unmodified guest OS efficiently?",
        options: [
            "A) Full Virtualization",
            "B) Paravirtualization",
            "C) Hardware-Assisted Virtualization",
            "D) Containerization"
        ],
        correctIndex: 2
    },
    {
        question: "Q28. According to the lecture, what is the mathematical condition under which cloud computing is more economical than owning on-premise infrastructure, where P is peak demand, A is average demand, and U is the utility premium?",
        options: [
            "A) P < A * U",
            "B) P / A > U",
            "C) P + A < U",
            "D) P * A = U"
        ],
        correctIndex: 1
    },
    {
        question: "Q29. According to the 'Hey, You, Get Off of My Cloud' paper, what is the primary goal of the 'placement' phase of a co-residence attack in a multi-tenant cloud environment?",
        options: [
            "A) To identify the target instance's public IP address.",
            "B) To intentionally place a malicious VM on the same physical server as the victim's VM.",
            "C) To map the internal network topology of the cloud provider.",
            "D) To exploit side-channel information leakage from a remote server."
        ],
        correctIndex: 1
    },
    {
        question: "Q30. According to the mathematical view presented in the lecture, which condition is NOT explicitly beneficial for offloading a task in Mobile Cloud Computing?",
        options: [
            "A) The task is compute-intensive (C is large).",
            "B) The cloud server is significantly faster (F is high).",
            "C) The network bandwidth (B) is low.",
            "D) The amount of data to transfer (D) is small."
        ],
        correctIndex: 2
    },

    // --- MOCK EXAM 3 ---
    {
        question: "Q1. What is 'Cloudonomics' primarily concerned with?",
        options: [
            "A) Cloud security protocols",
            "B) Economic implications of cloud computing",
            "C) Cloud network architecture",
            "D) Cloud software development"
        ],
        correctIndex: 1
    },
    {
        question: "Q2. Which of the following is an essential characteristic of cloud computing according to the NIST definition?",
        options: [
            "A) Fixed pricing",
            "B) On-demand self-service",
            "C) Dedicated hardware",
            "D) Manual provisioning"
        ],
        correctIndex: 1
    },
    {
        question: "Q3. Which cloud service model delivers ready-to-use software applications over the internet, typically via a web browser?",
        options: [
            "A) IaaS",
            "B) PaaS",
            "C) SaaS",
            "D) XaaS"
        ],
        correctIndex: 2
    },
    {
        question: "Q4. Which scaling method is described as adding more machines (nodes) to a resource pool to increase capacity, and is the primary method for achieving elasticity in the cloud?",
        options: [
            "A) Vertical Scaling",
            "B) Diagonal Scaling",
            "C) Horizontal Scaling",
            "D) Radial Scaling"
        ],
        correctIndex: 2
    },
    {
        question: "Q5. What is identified as the core differentiator between cloud computing and the traditional client-server model?",
        options: [
            "A) Network speed",
            "B) Data storage capacity",
            "C) Virtualization",
            "D) Programming language"
        ],
        correctIndex: 2
    },
    {
        question: "Q6. Which cloud deployment model is provisioned for open use by the general public and owned/operated by a third-party provider?",
        options: [
            "A) Private Cloud",
            "B) Community Cloud",
            "C) Hybrid Cloud",
            "D) Public Cloud"
        ],
        correctIndex: 3
    },
    {
        question: "Q7. In an IaaS environment, what is the primary role of the hypervisor (VMM)?",
        options: [
            "A) Managing application data",
            "B) Creating and running virtual machines",
            "C) Developing software applications",
            "D) Providing network connectivity"
        ],
        correctIndex: 1
    },
    {
        question: "Q8. What is the primary purpose of XML (Extensible Markup Language)?",
        options: [
            "A) To display data for humans",
            "B) To structure and transport data for machines",
            "C) To manage database transactions",
            "D) To define network protocols"
        ],
        correctIndex: 1
    },
    {
        question: "Q9. Which XML parser is described as event-based, reading sequentially without storing the entire document in memory, making it ideal for very large XML files?",
        options: [
            "A) DOM Parser",
            "B) SAX Parser",
            "C) XSD Parser",
            "D) XSLT Parser"
        ],
        correctIndex: 1
    },
    {
        question: "Q10. In the context of Web Services, what does WSDL (Web Services Description Language) primarily describe?",
        options: [
            "A) Data encryption standards",
            "B) A service's capabilities and how to interact with it",
            "C) Network routing paths",
            "D) User authentication methods"
        ],
        correctIndex: 1
    },
    {
        question: "Q11. In the SLA hierarchy, which component is at the base, representing raw, system-level metrics like downtime or bytes in/out?",
        options: [
            "A) Service Level Agreement (SLA)",
            "B) Service Level Objective (SLO)",
            "C) Key Performance Indicator (KPI)",
            "D) Cloudonomics"
        ],
        correctIndex: 2
    },
    {
        question: "Q12. According to the lecture, the cloud is more economical when which condition is met, where P is peak demand, A is average demand, and U is the utility premium?",
        options: [
            "A) P/A < U",
            "B) P * A > U",
            "C) P / A > U",
            "D) P + A = U"
        ],
        correctIndex: 2
    },
    {
        question: "Q13. Which core feature of GFS/HDFS enables reliable storage and parallel data access at scale?",
        options: [
            "A) Storing data in small, encrypted blocks",
            "B) Breaking files into large chunks and replicating them",
            "C) Using a single, centralized server for all data",
            "D) Prioritizing immediate consistency over availability"
        ],
        correctIndex: 1
    },
    {
        question: "Q14. In the MapReduce analysis of word counting, which approach was shown to be highly scalable by dividing the documents among processors?",
        options: [
            "A) Divide the words",
            "B) Divide the processors",
            "C) Divide the documents",
            "D) Divide the output"
        ],
        correctIndex: 2
    },
    {
        question: "Q15. In OpenStack, which component is the primary compute engine responsible for managing the lifecycle of virtual machines?",
        options: [
            "A) Horizon",
            "B) Neutron",
            "C) Nova",
            "D) Glance"
        ],
        correctIndex: 2
    },
    {
        question: "Q16. In Microsoft Azure's architectural blueprint, which computational role is designed for running background processing and distributed tasks without direct user interaction?",
        options: [
            "A) Web Role",
            "B) Frontend Role",
            "C) Worker Role",
            "D) Management Role"
        ],
        correctIndex: 2
    },
    {
        question: "Q17. A service has a guaranteed availability of 99.95%. Over a 30-day period, operating 12 hours/day, the total downtime was 9.417 hours. The initial cost was $1500. If availability < 99% triggers a 25% credit, what is the effective cost?",
        options: [
            "A) $1500",
            "B) $1125",
            "C) $1350",
            "D) $1000"
        ],
        correctIndex: 1
    },
    {
        question: "Q18. In a cost comparison, an in-house server has a total cost of $85.08/hr at 40% efficiency. A cloud alternative costs $53.50/hr. At what approximate efficiency percentage would the in-house server become cheaper than the cloud alternative?",
        options: [
            "A) 40%",
            "B) 70%",
            "C) 90%",
            "D) 100%"
        ],
        correctIndex: 2
    },
    {
        question: "Q19. What is the primary energy-saving strategy in Green Cloud Computing that involves packing virtual machines onto the minimum number of physical servers and powering down idle ones?",
        options: [
            "A) Live Migration",
            "B) VM Image Minimization",
            "C) Workload Consolidation",
            "D) Carbon-Aware Scheduling"
        ],
        correctIndex: 2
    },
    {
        question: "Q20. Which resource management concept involves the negotiation of resources through an intermediary agent to ensure they are available at the right time and for the right price?",
        options: [
            "A) Resource Provisioning",
            "B) Resource Allocation",
            "C) Resource Brokering",
            "D) Resource Scheduling"
        ],
        correctIndex: 2
    },
    {
        question: "Q21. Which of the following is one of the three foundational pillars of information security in the CIA Triad?",
        options: [
            "A) Complexity",
            "B) Cost",
            "C) Confidentiality",
            "D) Compliance"
        ],
        correctIndex: 2
    },
    {
        question: "Q22. Why is a compromised hypervisor considered the 'key to the kingdom' in cloud security?",
        options: [
            "A) It only affects a single VM",
            "B) It allows an attacker to control all VMs on the physical machine",
            "C) It only impacts network traffic",
            "D) It only affects data storage"
        ],
        correctIndex: 1
    },
    {
        question: "Q23. In the 'Hey, You, Get Off of My Cloud' case study, what was the primary goal of the placement phase of a co-residence attack?",
        options: [
            "A) To steal network bandwidth",
            "B) To intentionally place a malicious VM on the same physical machine as a targeted VM",
            "C) To overload the cloud provider's network",
            "D) To encrypt the victim's data"
        ],
        correctIndex: 1
    },
    {
        question: "Q24. In collaborative SaaS clouds, what is a 'Cyclic Inheritance Conflict'?",
        options: [
            "A) A conflict where a user cannot access their own data",
            "B) A vulnerability where a user gains unauthorized permissions by traversing a cycle of roles across collaborating domains",
            "C) A conflict in data storage locations",
            "D) A conflict in billing models"
        ],
        correctIndex: 1
    },
    {
        question: "Q25. What is the primary role of an intelligent Cloud Broker in the cloud marketplace?",
        options: [
            "A) To develop new cloud services",
            "B) To manage physical data centers",
            "C) To help customers select the optimal provider and manage service lifecycle",
            "D) To provide raw compute resources"
        ],
        correctIndex: 2
    },
    {
        question: "Q26. What is the primary benefit of 'Computation Offloading' in Mobile Cloud Computing (MCC)?",
        options: [
            "A) Increasing device storage",
            "B) Saving battery and enabling execution of resource-intensive applications",
            "C) Improving screen resolution",
            "D) Reducing network latency"
        ],
        correctIndex: 1
    },
    {
        question: "Q27. According to the lecture, offloading is beneficial when which condition is met regarding computation (C), data transfer (D), mobile speed (M), and cloud speed (S=F*M)?",
        options: [
            "A) C is small and D is large",
            "B) C is large and D is small",
            "C) M is greater than S",
            "D) F is less than 1"
        ],
        correctIndex: 1
    },
    {
        question: "Q28. Fog computing is described as an 'extension' of cloud computing, not a replacement. What is its primary advantage for edge-heavy applications?",
        options: [
            "A) Provides massive storage",
            "B) Reduces latency and network load by enabling local processing",
            "C) Offers lower cost for global analytics",
            "D) Simplifies core network infrastructure"
        ],
        correctIndex: 1
    },
    {
        question: "Q29. In Docker terminology, what is an 'Image'?",
        options: [
            "A) A running instance of an application",
            "B) A blueprint or template for a container",
            "C) A virtual machine",
            "D) A network configuration file"
        ],
        correctIndex: 1
    },
    {
        question: "Q30. According to the lecture, what critical insight is revealed by the energy breakdown in data centers, regarding where the majority of power is used?",
        options: [
            "A) Most power is used by networking equipment",
            "B) The majority of power is *not* used for computation itself",
            "C) Power distribution consumes the least energy",
            "D) Servers consume 100% of their peak power even when idle"
        ],
        correctIndex: 1
    },

    // --- MOCK EXAM 2 ---
    {
        question: "Q1. What does XaaS stand for in cloud computing?",
        options: [
            "A) eXtra as a Service",
            "B) Anything as a Service",
            "C) XML as a Service",
            "D) eXecution as a Service"
        ],
        correctIndex: 1
    },
    {
        question: "Q2. Which of the following is NOT one of the five essential characteristics of cloud computing according to the NIST definition?",
        options: [
            "A) On-Demand Self-Service",
            "B) Broad Network Access",
            "C) Resource Pooling",
            "D) Dedicated Hardware"
        ],
        correctIndex: 3
    },
    {
        question: "Q3. Which cloud deployment model is provisioned for open use by the general public and operated by a third-party provider?",
        options: [
            "A) Private Cloud",
            "B) Public Cloud",
            "C) Community Cloud",
            "D) Hybrid Cloud"
        ],
        correctIndex: 1
    },
    {
        question: "Q4. What is the primary purpose of XML (Extensible Markup Language) in cloud computing?",
        options: [
            "A) To display data visually for human users.",
            "B) To structure and transport data for machine-to-machine communication.",
            "C) To execute programming logic on web servers.",
            "D) To manage network configurations."
        ],
        correctIndex: 1
    },
    {
        question: "Q5. Which XML-based language acts as the 'user manual' or contract for a web service, describing its capabilities and how to interact with it?",
        options: [
            "A) SOAP",
            "B) XML",
            "C) WSDL",
            "D) UDDI"
        ],
        correctIndex: 2
    },
    {
        question: "Q6. In OpenStack, which component is responsible for managing the entire lifecycle of virtual machines (VMs)?",
        options: [
            "A) Glance",
            "B) Cinder",
            "C) Nova",
            "D) Neutron"
        ],
        correctIndex: 2
    },
    {
        question: "Q7. Which component of the CIA Triad ensures that data remains unaltered and accurate?",
        options: [
            "A) Confidentiality",
            "B) Integrity",
            "C) Availability",
            "D) Authentication"
        ],
        correctIndex: 1
    },
    {
        question: "Q8. What is the primary motivation behind Fog Computing?",
        options: [
            "A) To replace cloud computing entirely.",
            "B) To reduce latency and network load for edge-heavy applications.",
            "C) To centralize all data processing in one location.",
            "D) To eliminate the need for wireless networks."
        ],
        correctIndex: 1
    },
    {
        question: "Q9. What is the main advantage of Docker containers over traditional Virtual Machines (VMs)?",
        options: [
            "A) Containers abstract the hardware layer, while VMs abstract the OS layer.",
            "B) Containers require a full guest operating system, while VMs do not.",
            "C) Containers share the host OS kernel, making them lighter and faster.",
            "D) VMs are more portable across different cloud platforms than containers."
        ],
        correctIndex: 2
    },
    {
        question: "Q10. What is the role of an IoT Gateway in an IoT Cloud architecture?",
        options: [
            "A) To perform all data analytics in the cloud.",
            "B) To act as a central server for all IoT devices globally.",
            "C) To bridge diverse IoT device protocols to a standard format for the cloud.",
            "D) To replace the need for cloud storage."
        ],
        correctIndex: 2
    },
    {
        question: "Q11. Which computing paradigm introduced the concept of treating computing as a metered service, where users pay only for what they consume?",
        options: [
            "A) Distributed Systems",
            "B) Grid Computing",
            "C) Cluster Computing",
            "D) Utility Computing"
        ],
        correctIndex: 3
    },
    {
        question: "Q12. Which scaling method is considered the primary approach for achieving elasticity in cloud computing due to its resilience and cost-effectiveness at large scales?",
        options: [
            "A) Vertical Scaling (Scale-Up)",
            "B) Horizontal Scaling (Scale-Out)",
            "C) Diagonal Scaling",
            "D) Static Scaling"
        ],
        correctIndex: 1
    },
    {
        question: "Q13. In the three-tier IaaS management architecture, which component is responsible for directly interacting with the hypervisor to execute commands like `start` or `stop` a VM?",
        options: [
            "A) Cloud Manager",
            "B) Cluster Manager",
            "C) Computer Manager",
            "D) Data Object Storage"
        ],
        correctIndex: 2
    },
    {
        question: "Q14. For processing very large XML files or streaming data with minimal memory footprint, which type of XML parser is most suitable?",
        options: [
            "A) DOM Parser",
            "B) SAX Parser",
            "C) XSLT Processor",
            "D) XPath Parser"
        ],
        correctIndex: 1
    },
    {
        question: "Q15. If a cloud service provider guarantees 99.95% availability and the actual availability falls to 97.38%, which of the following is a likely consequence based on typical SLA penalty tiers?",
        options: [
            "A) The provider receives a bonus for good service.",
            "B) The consumer receives a 10% service credit.",
            "C) The consumer receives a 25% service credit.",
            "D) No penalty, as 97.38% is still high."
        ],
        correctIndex: 2
    },
    {
        question: "Q16. Which distributed database system, developed by Amazon, prioritizes availability and partition tolerance, often at the cost of immediate consistency, making it suitable for 'always-on' services?",
        options: [
            "A) Google File System (GFS)",
            "B) Bigtable",
            "C) Dynamo",
            "D) Hadoop Distributed File System (HDFS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q17. In the MapReduce paradigm, what is the primary role of the 'Reducer' task?",
        options: [
            "A) To split the input data into smaller chunks.",
            "B) To apply a user-defined function to each data chunk and emit key-value pairs.",
            "C) To aggregate intermediate key-value pairs from mappers and produce a final result.",
            "D) To manage fault tolerance and task scheduling."
        ],
        correctIndex: 2
    },
    {
        question: "Q18. In Microsoft Azure's architectural blueprint, which computational role is designed for running background processing and distributed tasks without direct user interaction?",
        options: [
            "A) Web Role",
            "B) Worker Role",
            "C) App Fabric",
            "D) SQL Azure"
        ],
        correctIndex: 1
    },
    {
        question: "Q19. A server running at 0% load still consumes a significant amount of base power. This observation is a key motivation for which energy-saving strategy in cloud data centers?",
        options: [
            "A) Live Migration",
            "B) VM Image Minimization",
            "C) Workload Consolidation",
            "D) Green Cloud Framework"
        ],
        correctIndex: 2
    },
    {
        question: "Q20. Which of Gartner's 7 Cloud Computing Security Risks is directly related to the difficulty of proving compliance with regulations when data is held by a third party, possibly in another country?",
        options: [
            "A) Privileged User Access",
            "B) Regulatory Compliance & Audit",
            "C) Data Location",
            "D) Data Segregation"
        ],
        correctIndex: 1
    },
    {
        question: "Q21. What is the primary mechanism of Mobile Cloud Computing (MCC) that allows resource-constrained mobile devices to overcome their limitations?",
        options: [
            "A) Local caching of all data.",
            "B) Computation Offloading.",
            "C) Enhanced on-device processing power.",
            "D) Direct connection to satellite internet."
        ],
        correctIndex: 1
    },
    {
        question: "Q22. In Sensor Cloud, what is a 'Derived Sensor'?",
        options: [
            "A) A physical sensor that has been modified.",
            "B) A software-based emulation of a physical sensor.",
            "C) A virtual sensor that generates output by combining data from multiple, often heterogeneous, physical sensors.",
            "D) A sensor that only provides raw, unprocessed data."
        ],
        correctIndex: 2
    },
    {
        question: "Q23. In the context of cloud service models, which statement accurately describes the shared responsibility for the network stack in IaaS, PaaS, and SaaS?",
        options: [
            "A) In IaaS, the provider manages the entire network stack; in PaaS and SaaS, the consumer manages it.",
            "B) In SaaS, the provider manages the entire stack; in PaaS, responsibility extends higher than IaaS, but the consumer still manages applications and data.",
            "C) In PaaS, the consumer manages the physical network; in IaaS, the provider manages everything.",
            "D) In all three models, the consumer is responsible for network configuration and firewalls."
        ],
        correctIndex: 1
    },
    {
        question: "Q24. According to Cloudonomics, the cloud is more economical than owning infrastructure when which condition is met, where P is peak demand, A is average demand, and U is utility premium?",
        options: [
            "A) P / A < U",
            "B) P / A > U",
            "C) P * A = U",
            "D) P + A = U"
        ],
        correctIndex: 1
    },
    {
        question: "Q25. An in-house server costs $600,000 over 3 years, with raw hourly cost of $22.83. If it's only 40% efficient, and a cloud alternative costs $42/hr (80% efficient) plus $1/hr management, what is the total cost per effective hour for the in-house server when also including $22/hr for power and $6/hr for management?",
        options: [
            "A) $53.50/hr",
            "B) $57.08/hr",
            "C) $85.08/hr",
            "D) $60.61/hr"
        ],
        correctIndex: 2
    },
    {
        question: "Q26. In the 'Hey, You, Get Off of My Cloud' case study, what was the significance of identifying the Dom0 IP address when attempting to verify co-residence?",
        options: [
            "A) It indicated the public IP address of the target VM.",
            "B) A matching Dom0 IP for two instances strongly suggested they were on the same physical machine.",
            "C) It was used to launch a side-channel attack directly.",
            "D) It provided the internal IP range of the entire cloud provider."
        ],
        correctIndex: 1
    },
    {
        question: "Q27. In collaborative SaaS clouds, which security principle can be inadvertently violated if a user leverages permissions from multiple domains to bypass local constraints, potentially allowing a single user to complete a critical task alone?",
        options: [
            "A) Inter-Domain Role Mapping (IDRM)",
            "B) Risk-Based Access Control",
            "C) Separation of Duty (SoD)",
            "D) Cyclic Inheritance Conflict"
        ],
        correctIndex: 2
    },
    {
        question: "Q28. An intelligent cloud broker uses a fuzzy inference engine to make decisions. In the fuzzy inference workflow, what is the purpose of 'Fuzzification'?",
        options: [
            "A) To convert linguistic variables into crisp numerical values.",
            "B) To apply a predefined rule base to the inputs.",
            "C) To map crisp inputs (e.g., 99.98% uptime) to linguistic fuzzy sets (e.g., 'Excellent' availability).",
            "D) To aggregate the results of all rules into a single suitability score."
        ],
        correctIndex: 2
    },
    {
        question: "Q29. According to the mathematical view presented, offloading a mobile application task to the cloud is most beneficial when:",
        options: [
            "A) The task is light on computation and heavy on data transfer.",
            "B) The network bandwidth is low, and the cloud server is slow.",
            "C) The task is compute-intensive and light on data transfer, and the network bandwidth is high.",
            "D) The mobile device has unlimited battery life."
        ],
        correctIndex: 2
    },
    {
        question: "Q30. In a PHIL experiment for DFIG fault analysis, what is the primary reason asymmetrical faults are considered more detrimental than symmetrical faults of the same voltage dip magnitude?",
        options: [
            "A) Asymmetrical faults only affect one phase, making them harder to detect.",
            "B) They introduce negative sequence components into the system voltage, causing severe and complex disturbances in rotating machines.",
            "C) Symmetrical faults are always completely mitigated by grid protection.",
            "D) Asymmetrical faults cause the DFIG to disconnect from the grid immediately."
        ],
        correctIndex: 1
    },

    // --- MOCK EXAM 1 ---
    {
        question: "Q1. What does XaaS stand for in cloud computing?",
        options: [
            "A) eXtra as a Service",
            "B) Anything as a Service",
            "C) XML as a Service",
            "D) eXecution as a Service"
        ],
        correctIndex: 1
    },
    {
        question: "Q2. What is the primary purpose of a Service Level Agreement (SLA) in cloud computing?",
        options: [
            "A) To define the programming language for cloud applications.",
            "B) To formally contract the level of service between provider and consumer.",
            "C) To specify the hardware used in data centers.",
            "D) To manage internal network traffic."
        ],
        correctIndex: 1
    },
    {
        question: "Q3. Which concept is referred to as the 'mother of the things' for cloud computing, providing fundamental building blocks like fault tolerance and scalability?",
        options: [
            "A) Utility Computing",
            "B) Grid Computing",
            "C) Distributed Computing",
            "D) Cluster Computing"
        ],
        correctIndex: 2
    },
    {
        question: "Q4. How does Cloudonomics influence strategic decision-making for organizations considering cloud adoption?",
        options: [
            "A) It primarily focuses on reducing the number of physical servers owned by an organization.",
            "B) It guides the 'rent vs. buy' decision for computational resources, determining if hiring resources is more economical than purchasing and maintaining infrastructure.",
            "C) It mandates the use of open-source software to minimize licensing costs.",
            "D) It dictates the specific programming languages to be used for cloud-native applications."
        ],
        correctIndex: 1
    },
    {
        question: "Q5. Which computing paradigm introduced the concept of treating computing as a metered service, where users are charged based on specific usage rather than a flat rate?",
        options: [
            "A) Distributed Systems",
            "B) Grid Computing",
            "C) Cluster Computing",
            "D) Utility Computing"
        ],
        correctIndex: 3
    },
    {
        question: "Q6. How does Cluster Computing primarily differ from Grid Computing in terms of coupling and primary goal?",
        options: [
            "A) Cluster computing is loosely coupled and focuses on harnessing underutilized resources, while grid computing is tightly coupled and aims for high performance.",
            "B) Cluster computing is tightly coupled for high performance and availability, while grid computing is loosely coupled for virtualizing resources from multiple locations.",
            "C) Cluster computing focuses on scientific collaboration, while grid computing focuses on load balancing.",
            "D) Cluster computing uses proprietary hardware, while grid computing uses commodity hardware."
        ],
        correctIndex: 1
    },
    {
        question: "Q7. The NIST definition of cloud computing emphasizes resources that can be 'rapidly provisioned and released with minimal management effort.' Which earlier computing paradigm laid the conceptual groundwork for this on-demand, utility-like access by abstracting infrastructure complexity from the user?",
        options: [
            "A) Distributed Systems",
            "B) Grid Computing",
            "C) Utility Computing",
            "D) Cluster Computing"
        ],
        correctIndex: 2
    },
    {
        question: "Q8. Which NIST essential characteristic of cloud computing allows consumers to unilaterally provision computing capabilities as needed without requiring human interaction with each service provider?",
        options: [
            "A) Broad Network Access",
            "B) Resource Pooling",
            "C) On-Demand Self-Service",
            "D) Measured Service"
        ],
        correctIndex: 2
    },
    {
        question: "Q9. In the cloud service model hierarchy, which layer provides ready-to-use software applications delivered over the web, where the user simply consumes the service?",
        options: [
            "A) Infrastructure as a Service (IaaS)",
            "B) Platform as a Service (PaaS)",
            "C) Software as a Service (SaaS)",
            "D) Backend as a Service (BaaS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q10. What is the primary role of a hypervisor (Virtual Machine Monitor) in cloud computing?",
        options: [
            "A) To manage network routing between data centers.",
            "B) To create and run virtual machines (VMs) and manage the allocation of physical resources to each VM.",
            "C) To provide ready-to-use software applications over the internet.",
            "D) To define the legal structure and content of XML documents."
        ],
        correctIndex: 1
    },
    {
        question: "Q11. An organization needs to host a highly sensitive application with strict compliance requirements, but also wants to leverage a public cloud for non-sensitive, burstable workloads. Which cloud deployment model would be most suitable for this scenario?",
        options: [
            "A) Public Cloud",
            "B) Private Cloud",
            "C) Community Cloud",
            "D) Hybrid Cloud"
        ],
        correctIndex: 3
    },
    {
        question: "Q12. Explain how 'Resource Pooling' and 'Rapid Elasticity' are interconnected and enabled by virtualization to achieve cloud economics.",
        options: [
            "A) Resource pooling ensures data is stored redundantly, while rapid elasticity allows for quick data recovery.",
            "B) Resource pooling aggregates diverse demands onto shared infrastructure, and rapid elasticity allows dynamic scaling of these pooled resources, both enabled by virtualization, to maximize utilization and align costs with needs.",
            "C) Resource pooling limits access to specific users, while rapid elasticity prevents unauthorized access to resources.",
            "D) Resource pooling dictates fixed resource allocation, while rapid elasticity allows for manual adjustments."
        ],
        correctIndex: 1
    },
    {
        question: "Q13. Which type of scaling involves adding more machines (nodes) to a resource pool to increase capacity, and is the primary method for achieving elasticity in the cloud?",
        options: [
            "A) Vertical Scaling (Scale-Up)",
            "B) Horizontal Scaling (Scale-Out)",
            "C) Diagonal Scaling",
            "D) Elastic Scaling"
        ],
        correctIndex: 1
    },
    {
        question: "Q14. Why is 'loose coupling' considered essential for building scalable and resilient cloud systems?",
        options: [
            "A) It ensures that all components are tightly integrated for maximum performance.",
            "B) It allows components to be updated, replaced, or scaled independently without causing system-wide failure.",
            "C) It reduces the need for network communication between services.",
            "D) It requires all services to be written in the same programming language."
        ],
        correctIndex: 1
    },
    {
        question: "Q15. In the context of cloud architecture, explain how 'Vertical Stacks' like Management and Security differ from horizontal layers like IaaS or PaaS.",
        options: [
            "A) Vertical stacks are confined to a single layer, while horizontal layers cut across the entire service stack.",
            "B) Vertical stacks represent cross-cutting concerns that permeate every layer of the architecture, from hardware to application, whereas horizontal layers are distinct, abstracted service models.",
            "C) Vertical stacks are only relevant in private clouds, while horizontal layers are for public clouds.",
            "D) Vertical stacks refer to adding more resources to a single machine, while horizontal layers refer to adding more machines."
        ],
        correctIndex: 1
    },
    {
        question: "Q16. What is the core technology that fundamentally differentiates cloud computing from the traditional client-server model, enabling multi-tenancy and dynamic resource allocation?",
        options: [
            "A) Dedicated hardware",
            "B) Strong binding",
            "C) Virtualization",
            "D) Fixed IP addresses"
        ],
        correctIndex: 2
    },
    {
        question: "Q17. For which cloud service model is the provider responsible for the entire stack, from physical hardware to the application layer, with the user simply consuming the software?",
        options: [
            "A) Infrastructure as a Service (IaaS)",
            "B) Platform as a Service (PaaS)",
            "C) Software as a Service (SaaS)",
            "D) Network as a Service (NaaS)"
        ],
        correctIndex: 2
    },
    {
        question: "Q18. A startup needs to quickly develop and deploy a new web application, minimize infrastructure management overhead, and reduce the risk of vendor lock-in as much as possible. Which cloud service model would be most suitable, and what is a key trade-off they should consider regarding vendor lock-in?",
        options: [
            "A) IaaS; they gain full control but increase management overhead.",
            "B) PaaS; they abstract away OS and hardware, but might face vendor lock-in due to proprietary languages or tools.",
            "C) SaaS; they get ready-to-use software, but have no control over the application logic.",
            "D) Public Cloud; they get scalability, but have less security."
        ],
        correctIndex: 1
    },
    {
        question: "Q19. Which cloud deployment model is provisioned for open use by the general public, owned and operated by a third-party provider, and offers maximum scalability?",
        options: [
            "A) Private Cloud",
            "B) Community Cloud",
            "C) Public Cloud",
            "D) Hybrid Cloud"
        ],
        correctIndex: 2
    },
    {
        question: "Q20. What is a significant disadvantage of the Public Cloud model related to its multi-tenant nature?",
        options: [
            "A) High upfront capital expenditure.",
            "B) Limited elasticity and scalability.",
            "C) Multi-tenancy risk, where workloads may share physical hardware with other tenants, introducing potential security and reliability risks.",
            "D) Complete control over the underlying infrastructure."
        ],
        correctIndex: 2
    },
    {
        question: "Q21. An organization is considering a Hybrid Cloud deployment to leverage both on-premise control and public cloud scalability. What is a primary challenge they must address to ensure successful operation?",
        options: [
            "A) Ensuring maximum physical security for the public cloud portion.",
            "B) Managing extreme complexity, interoperability, and data/application portability between different cloud infrastructures.",
            "C) Eliminating all capital expenditures for the private cloud component.",
            "D) Reducing network dependency for the public cloud."
        ],
        correctIndex: 1
    },
    {
        question: "Q22. What is the software layer that creates and runs virtual machines (VMs) and manages the allocation of physical resources to each VM, often referred to as a Virtual Machine Monitor (VMM)?",
        options: [
            "A) Operating System",
            "B) Application Software",
            "C) Hypervisor",
            "D) Middleware"
        ],
        correctIndex: 2
    },
    {
        question: "Q23. In an Infrastructure as a Service (IaaS) environment, who typically has control over the Guest OS, middleware, and application software running within a virtual machine?",
        options: [
            "A) The Cloud Provider",
            "B) The Cloud Subscriber",
            "C) A third-party auditor",
            "D) The Hypervisor"
        ],
        correctIndex: 1
    },
    {
        question: "Q24. Compare and contrast Full Virtualization, Paravirtualization, and Hardware-Assisted Virtualization in terms of guest OS modification requirements and performance implications.",
        options: [
            "A) Full virtualization requires a modified guest OS for high performance, while paravirtualization and hardware-assisted virtualization run unmodified guest OSs with lower performance.",
            "B) Full virtualization runs an unmodified guest OS with performance overhead, paravirtualization requires a modified guest OS for improved performance, and hardware-assisted virtualization runs an unmodified guest OS efficiently using processor extensions.",
            "C) Paravirtualization is the oldest method and the slowest, while full virtualization is the newest and fastest.",
            "D) Hardware-assisted virtualization is only used for Linux guest OSs, while full virtualization is for Windows."
        ],
        correctIndex: 1
    },
    {
        question: "Q25. What is the primary purpose of XML (Extensible Markup Language) in the context of cloud computing and web services?",
        options: [
            "A) To display data visually in web browsers.",
            "B) To structure and transport data for machine-to-machine communication.",
            "C) To define network protocols for data transfer.",
            "D) To manage hardware resources in a data center."
        ],
        correctIndex: 1
    },
    {
        question: "Q26. What is the key difference between a 'well-formed' XML document and a 'valid' XML document?",
        options: [
            "A) A well-formed document has correct syntax, while a valid document also conforms to a schema (like DTD or XSD).",
            "B) A well-formed document conforms to a schema, while a valid document only needs correct syntax.",
            "C) A well-formed document can be processed by any parser, while a valid document can only be processed by a validating parser.",
            "D) There is no difference; the terms are interchangeable."
        ],
        correctIndex: 0
    },
    {
        question: "Q27. Which XML parser is best suited for processing very large XML files or streaming data in real-time with minimal memory footprint, but does not allow for modifying the document's structure?",
        options: [
            "A) DOM Parser",
            "B) SAX Parser",
            "C) XSLT Processor",
            "D) XPath Engine"
        ],
        correctIndex: 1
    },
    {
        question: "Q28. In a Service-Oriented Architecture (SOA), which XML-based component acts as the 'user manual' or contract for a web service, describing its location, operations, and message formats?",
        options: [
            "A) XML",
            "B) SOAP",
            "C) WSDL",
            "D) UDDI"
        ],
        correctIndex: 2
    },
    {
        question: "Q29. A cloud service provider guarantees 99.95% availability for a service costing $2000/month. The SLA specifies a 10% service credit if availability falls between 99.95% and 99.0%, and a 25% service credit if it falls below 99.0%. If the service experiences 10 hours of downtime in a 30-day month (assume 24 hours/day operation), what is the effective cost for the consumer that month?",
        options: [
            "A) $2000",
            "B) $1800",
            "C) $1500",
            "D) $1900"
        ],
        correctIndex: 2
    },
    {
        question: "Q30. An organization is evaluating whether to host a workload on-premise or use a cloud provider. Their workload has a Peak-to-Average demand ratio (P/A) of 5. The cloud provider charges a Utility Premium (U) of 3 (meaning cloud resources are 3 times more expensive per unit of time than on-premise). Based on the economic model discussed, which option is more economical, and why?",
        options: [
            "A) On-premise, because the cloud is more expensive per unit.",
            "B) Cloud, because P/A > U, indicating the cost savings from elasticity outweigh the higher unit cost.",
            "C) On-premise, because the Utility Premium is greater than 1.",
            "D) Cloud, because the P/A ratio is high, regardless of the Utility Premium."
        ],
        correctIndex: 1
    }
];