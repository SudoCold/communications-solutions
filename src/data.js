// End-of-chapter Questions 1–65 (pp. 28–29) and Problems 1–3 (p. 29).
// Prompts transcribed from the user's supplied fourth edition; answers are original study explanations.
const entries = [
  [
    "In what century did electronic communication begin?",
    "Electronic communication began in the nineteenth century, with developments such as the electric telegraph in 1844 and the telephone in 1876.",
  ],
  [
    "Name the four main elements of a communication system, and draw a diagram that shows their relationship.",
    "The four main elements are the transmitter, communication channel (medium), receiver, and noise. The transmitter sends information through the channel to the receiver, while noise can enter the channel and receiver.",
  ],
  [
    "List five types of media used for communication, and state which three are the most commonly used.",
    "Five media are electrical conductors, fiber-optic cable, free space, water, and the earth. The three most commonly used are electrical conductors, fiber-optic cable, and free space.",
  ],
  [
    "Name the device used to convert an information signal to a signal compatible with the medium over which it is being transmitted.",
    "A transmitter converts an information signal into a form suitable for the chosen communication medium. It may modulate a carrier and amplify the signal before transmission.",
  ],
  [
    "What piece of equipment acquires a signal from a communication medium and recovers the original information signal?",
    "A receiver accepts a signal from the communication medium and recovers the original information. Its circuits select, amplify, and, when needed, demodulate the received signal.",
  ],
  [
    "What is a transceiver?",
    "A transceiver combines a transmitter and a receiver in one unit. The two sections often share circuits such as the power supply.",
  ],
  [
    "What are two ways in which a communication medium can affect a signal?",
    "A medium can attenuate a signal, reducing its amplitude, and distort it by affecting different frequency components unequally. These effects make the original information harder to recover.",
  ],
  [
    "What is another name for communication medium?",
    "A communication medium is also called a communication channel. It is the path that carries a signal from transmitter to receiver.",
  ],
  [
    "What is the name given to undesirable interference that is added to a signal being transmitted?",
    "Noise is unwanted electrical energy or interference added to a desired signal. It can obscure or corrupt the transmitted information.",
  ],
  [
    "Name three common sources of interference.",
    "Three common sources are lightning, electrical machinery such as motors and ignition systems, and other radio transmitters. Each can introduce unwanted energy into a receiving system.",
  ],
  [
    "What is the name given to the original information or intelligence signals that are transmitted directly via a communication medium?",
    "They are called baseband signals. Sending them directly through a medium without placing them on a higher-frequency carrier is baseband transmission.",
  ],
  [
    "Name the two forms in which intelligence signals can exist.",
    "Intelligence signals can be analog or digital. Analog signals vary continuously, while digital signals use discrete values, commonly binary states.",
  ],
  [
    "What is the name given to one-way communication? Give three examples.",
    "One-way communication is called simplex. Examples are radio broadcasting, television broadcasting, and a one-way remote-control link to a toy car.",
  ],
  [
    "What is the name given to simultaneous two-way communication? Give three examples.",
    "Simultaneous two-way communication is called full duplex. Examples are a landline telephone call, a cellular telephone call, and a two-way VoIP voice call.",
  ],
  [
    "What is the term used to describe two-way communication in which each party takes turns transmitting? Give three examples.",
    "This is half-duplex communication, in which both parties can transmit but only one transmits at a time. Examples are push-to-talk police radios, CB radios, and Family Radio Service walkie-talkies.",
  ],
  [
    "What type of electronic signals are continuously varying voice and video signals?",
    "They are analog signals. Their voltage or current changes continuously in a way that represents the original sound or image.",
  ],
  [
    "What are on/off intelligence signals called?",
    "They are digital signals, specifically binary signals when only two states are used. The on and off states represent information such as binary 1 and 0.",
  ],
  [
    "How are voice and video signals transmitted digitally?",
    "An analog-to-digital converter samples and quantizes the voice or video signal, encoding the samples as binary numbers. These bits are then transmitted through the communication system.",
  ],
  [
    "What terms are often used to refer to original voice, video, or data signals?",
    "They are called information signals, intelligence signals, or baseband signals. These terms identify the original message before it modulates a carrier.",
  ],
  [
    "What technique must sometimes be used to make an information signal compatible with the medium over which it is being transmitted?",
    "Modulation makes an information signal compatible with the transmission medium. It uses the information to vary a carrier's amplitude, frequency, or phase.",
  ],
  [
    "What is the process of recovering an original signal called?",
    "Recovering the original information from a modulated carrier is called demodulation, or detection. It takes place in the receiver.",
  ],
  [
    "What is a broadband signal?",
    "In this chapter's terminology, a broadband signal is a higher-frequency carrier that has been modulated by a baseband information signal. The modulated carrier can then travel through a suitable transmission medium.",
  ],
  [
    "Name the process used to transmit two or more baseband signals simultaneously over a common medium.",
    "Multiplexing combines two or more information signals so they can share a common communication medium. The signals are organized so the receiver can separate them.",
  ],
  [
    "Name the technique used to extract multiple intelligence signals that have been transmitted simultaneously over a single communication channel.",
    "Demultiplexing separates the individual information signals from a multiplexed signal. It reverses the combining process performed at the transmitter.",
  ],
  [
    "What is the name given to signals that travel through free space for long distances?",
    "They are radio waves, also called radio-frequency (RF) electromagnetic waves. They carry energy and information through free space without a conducting cable.",
  ],
  [
    "What does a radio wave consist of?",
    "A radio wave consists of time-varying electric and magnetic fields. In free space, the fields are perpendicular to each other and to the direction of propagation.",
  ],
  [
    "Calculate the wavelength of signals with frequencies of 1.5 kHz, 18 MHz, and 22 GHz in miles, feet, and centimeters, respectively.",
    "Using λ = c / f with c ≈ 3.00 × 10⁸ m/s, the wavelengths are approximately 124.3 miles, 54.68 feet, and 1.364 centimeters, respectively.",
  ],
  [
    "Why are audio signals not transmitted directly by electromagnetic waves?",
    "Audio frequencies have very long wavelengths, so efficient direct radiation would require impractically large antennas. Modulating a higher-frequency carrier allows practical antennas and more efficient transmission.",
  ],
  [
    "What is the human hearing frequency range?",
    "The approximate human hearing range is 20 Hz to 20,000 Hz (20 kHz). The actual range varies with the person and generally narrows with age.",
  ],
  [
    "What is the approximate frequency range of the human voice?",
    "For this chapter, the voice-frequency range is approximately 300 to 3,000 Hz. This is the range emphasized for intelligible speech, rather than the full range of sounds a human voice can produce.",
  ],
  [
    "Do radio transmissions occur in the VLF and LF ranges?",
    "Yes; very low frequencies (3–30 kHz) and low frequencies (30–300 kHz) are used for radio transmission. Examples include navigation, time signals, and some military communication.",
  ],
  [
    "What is the frequency range of AM radio broadcast stations?",
    "The chapter gives the AM broadcast range as 535 to 1,605 kHz. Use this textbook range for this exercise; broadcast allocations depend on the region and period.",
  ],
  [
    "What is the name given to radio signals in the high-frequency range?",
    "They are commonly called shortwave signals. The high-frequency (HF) band spans 3 to 30 MHz.",
  ],
  [
    "In what segment of the spectrum do TV channels 2 to 13, and FM broadcasting, appear?",
    "They appear in the very-high-frequency (VHF) band, which spans 30 to 300 MHz. The chapter places FM broadcasting at 88–108 MHz and TV channels 2–13 within VHF.",
  ],
  [
    "List five major uses of the UHF band.",
    "Five uses are UHF television broadcasting, cellular telephones, land-mobile radio, military communication, and radar. The UHF band spans 300 MHz to 3 GHz.",
  ],
  [
    "What are frequencies above 1 GHz called?",
    "They are commonly called microwave frequencies. This chapter describes the microwave region as approximately 1 to 30 GHz, with higher millimeter-wave frequencies discussed separately.",
  ],
  [
    "What are the frequencies just above the EHF range called?",
    "The next major region discussed in the chapter is the optical spectrum, beginning with infrared. The book also notes a transition region between 300 GHz and the optical spectrum.",
  ],
  [
    "What is a micrometer, and what is it used to measure?",
    "A micrometer (μm) is one-millionth of a meter, or 10⁻⁶ m. It is used to express very short wavelengths, especially infrared and visible-light wavelengths.",
  ],
  [
    "Name the three segments of the optical frequency spectrum.",
    "The three segments are infrared, visible light, and ultraviolet. They are listed here in order of increasing frequency.",
  ],
  [
    "What is a common source of infrared signals?",
    "Warm objects, including the human body and incandescent light bulbs, emit infrared radiation. Infrared LEDs and lasers can also generate it for communication.",
  ],
  [
    "What is the approximate spectrum range of infrared signals?",
    "The chapter gives the infrared wavelength range as approximately 0.7 to 100 μm, or 700 nm to 0.1 mm. These are approximate textbook boundaries between visible light and the longer-wavelength region.",
  ],
  [
    "Define the term angstrom and explain how it is used.",
    "An angstrom (Å) is 10⁻¹⁰ meter, equal to 0.1 nanometer. It is a unit used to express very short lengths such as optical wavelengths.",
  ],
  [
    "What is the wavelength range of visible light?",
    "The chapter gives visible light as approximately 400 to 800 nm. This is equivalent to 0.4–0.8 μm or 4,000–8,000 Å, from violet to red.",
  ],
  [
    "Which two channels or media do light signals use for electronic communication?",
    "Light signals travel through fiber-optic cables or through free space. Optical fibers guide light, while free-space links send a light beam directly between locations.",
  ],
  [
    "Name two methods of transmitting visual data over a telephone network.",
    "Two methods are facsimile (fax) and video transmission, such as videophone or videoconferencing links. Fax sends document images, while video links send sequences of images.",
  ],
  [
    "What is the name given to the signaling of individuals at remote locations by radio?",
    "This is called paging. A radio signal alerts a person carrying a pager and may also deliver a short message.",
  ],
  [
    "What term is used to describe the process of making measurements at a distance?",
    "Telemetry is the measurement and transmission of data from a remote location. Sensors measure quantities such as temperature or pressure and send the readings to a receiving station.",
  ],
  [
    "List four ways radio is used in the telephone system.",
    "Radio is used in cordless telephones, cellular telephone links, terrestrial microwave relay links, and satellite telephone links. These provide wireless connections over local, regional, or long distances.",
  ],
  [
    "What principle is used in radar?",
    "Radar transmits radio waves and detects the echoes reflected by objects. Echo delay gives distance, while antenna direction and Doppler shift can provide direction and speed.",
  ],
  [
    "What is underwater radar called? Give two examples.",
    "The underwater counterpart is sonar, which uses sound waves rather than radio waves. Examples are a submarine's target-detection sonar and a boat's echo sounder or fish finder.",
  ],
  [
    "What is the name of a popular radio communication hobby?",
    "Amateur radio, also called ham radio, is a popular radio communication hobby. Enthusiasts use radio equipment to communicate with other operators and experiment with radio techniques.",
  ],
  [
    "What device enables computers to exchange digital data over the telephone network?",
    "A modem, short for modulator-demodulator, performs this function. For an analog telephone connection, it converts computer data into suitable transmitted signals and converts received signals back into data.",
  ],
  [
    "What do you call the systems of interconnections of PCs and other computers in offices or buildings?",
    "They are local-area networks (LANs). A LAN connects nearby devices so they can share data, applications, peripherals, and network access.",
  ],
  [
    "What is a generic synonym for radio?",
    "Wireless is a generic synonym for radio. It refers to communication through free space instead of a physical conducting cable.",
  ],
  [
    "Name the three main types of technical positions available in the communication field.",
    "The three technical roles are engineer, engineering technologist, and technician. The chapter groups many technologists with engineers, while distinguishing their more applied training.",
  ],
  [
    "What is the main job of an engineer?",
    "An engineer's main job is to design communication equipment and systems to meet specifications. Engineers can also work in testing, manufacturing, field service, and management.",
  ],
  [
    "What is the primary degree for an engineer?",
    "The primary degree described is a bachelor's degree in electrical engineering, commonly a B.S.E.E. It combines mathematics and science with electrical and electronic engineering study.",
  ],
  [
    "What is the primary degree for a technician?",
    "A technician commonly holds a two-year associate degree in electronics or engineering technology. Examples include an A.A.S., A.S.E.T., or A.S.E.E.T.",
  ],
  [
    "Name a type of technical degree in engineering other than engineer or technician.",
    "An engineering technology bachelor's degree prepares an engineering technologist. Examples are a Bachelor of Technology (B.T.), Bachelor of Engineering Technology (B.E.T.), or B.S.E.T.",
  ],
  [
    "Can the holder of an associate of technology degree transfer the credits to an engineering degree program?",
    "The chapter says transfer to a bachelor of technology program is generally more direct than transfer to an engineering degree. For an engineering program, accepted credits depend on the institution and additional mathematics or science courses may be required.",
  ],
  [
    "What types of work does a technician ordinarily do?",
    "Technicians typically install, operate, test, maintain, troubleshoot, and repair equipment. They may also build prototypes and assist engineers with measurements and product testing.",
  ],
  [
    "List three other types of jobs in the field of electronic communication that do not involve engineering or technician's work.",
    "Three examples are technical sales, technical writing, and technical training. These roles explain, document, sell, or teach the use of communication equipment and systems.",
  ],
  [
    "What are the four main segments of the communication industry? Explain briefly the function of each.",
    "Manufacturers design and build products, while resellers distribute and sell them to customers. Service organizations provide installation, maintenance, integration, or communication services, and end users operate the equipment to meet their needs.",
  ],
  [
    "Why are standards important?",
    "Standards allow communication equipment and systems from different manufacturers to work together. This compatibility, or interoperability, makes reliable information exchange possible.",
  ],
  [
    "What types of characteristics do communication standards define?",
    "Standards define characteristics such as modulation, operating frequencies, multiplexing, bit formats, data rates, and line coding. They also specify physical details such as cable and connector types and methods of measurement.",
  ],
];

export const topics = [
  "Foundations",
  "Signals & transmission",
  "Frequency & spectrum",
  "Applications",
  "Careers & standards",
];
const topicFor = (n) =>
  topics[n <= 12 ? 0 : n <= 24 ? 1 : n <= 44 ? 2 : n <= 54 ? 3 : 4];

export const questions = entries.map(([prompt, answer], i) => ({
  id: `q-${i + 1}`,
  number: i + 1,
  type: "question",
  prompt,
  answer,
  topic: topicFor(i + 1),
  page: i < 46 ? 28 : 29,
  ...(i === 1 ? { diagram: true } : {}),
  ...(i === 26
    ? {
        steps: [
          [
            "Use the wavelength relationship",
            "λ = c / f, where c ≈ 3.00 × 10⁸ m/s in free space.",
          ],
          [
            "1.5 kHz → miles",
            "λ = (3.00 × 10⁸) / (1.5 × 10³) = 200,000 m. Divide by 1,609.344 m/mile → 124.3 miles.",
          ],
          [
            "18 MHz → feet",
            "λ = (3.00 × 10⁸) / (18 × 10⁶) = 16.6667 m. Divide by 0.3048 m/ft → 54.68 ft.",
          ],
          [
            "22 GHz → centimeters",
            "λ = (3.00 × 10⁸) / (22 × 10⁹) = 0.013636 m. Multiply by 100 cm/m → 1.364 cm.",
          ],
        ],
      }
    : {}),
}));

export const problems = [
  {
    id: "p-1",
    number: 1,
    type: "problem",
    topic: "Frequency & spectrum",
    page: 29,
    prompt:
      "Calculate the frequency of signals with wavelengths of 40 m, 5 m, and 8 cm.",
    answer:
      "The frequencies are 7.5 MHz, 60 MHz, and 3.75 GHz, respectively, assuming propagation in free space.",
    steps: [
      [
        "Choose the relationship",
        "f = c / λ, using c ≈ 3.00 × 10⁸ m/s. Keep wavelengths in meters to get frequency in hertz.",
      ],
      ["For λ = 40 m", "f = (3.00 × 10⁸) / 40 = 7.50 × 10⁶ Hz = 7.5 MHz."],
      ["For λ = 5 m", "f = (3.00 × 10⁸) / 5 = 6.00 × 10⁷ Hz = 60 MHz."],
      [
        "For λ = 8 cm",
        "Convert: 8 cm = 0.08 m. Then f = (3.00 × 10⁸) / 0.08 = 3.75 × 10⁹ Hz = 3.75 GHz.",
      ],
    ],
  },
  {
    id: "p-2",
    number: 2,
    type: "problem",
    topic: "Frequency & spectrum",
    page: 29,
    prompt:
      "In what frequency range does the common ac power line frequency fall?",
    answer:
      "Using this chapter’s classification, 50 Hz and 60 Hz power-line frequencies fall in the extremely-low-frequency (ELF) range of 30–300 Hz.",
    steps: [
      [
        "Identify the frequency",
        "Common ac power supplies operate at 50 Hz or 60 Hz.",
      ],
      [
        "Compare with the chapter’s band limits",
        "30 Hz < 50 Hz < 300 Hz, and 30 Hz < 60 Hz < 300 Hz. Both are ELF under the convention on textbook page 15.",
      ],
    ],
  },
  {
    id: "p-3",
    number: 3,
    type: "problem",
    topic: "Frequency & spectrum",
    page: 29,
    prompt: "What is the primary use of the SHF and EHF ranges?",
    answer:
      "The primary uses emphasized in the chapter are satellite communication and radar. These bands also support other high-frequency communication links.",
    steps: [
      [
        "Identify the bands",
        "SHF (superhigh frequency) spans 3–30 GHz; EHF (extremely high frequency) spans 30–300 GHz.",
      ],
      [
        "Match the chapter’s applications",
        "The chapter associates SHF with satellite communication and radar, and EHF with satellite links and specialized radar as well as short-haul networks.",
      ],
    ],
  },
];

export const items = [...questions, ...problems];
