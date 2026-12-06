// Chapter 2 end-of-chapter Questions 1–16 (p. 90) and Problems 1–25 (pp. 90–91).
// Original explanations; prompts checked visually against PDF pages 105–106.
export const topics = [
  "Reactance & coils",
  "Resonance & selectivity",
  "Filters",
  "Fourier & waveforms",
  "Gain & decibels",
];

const review = [
  [
    "What happens to capacitive reactance as the frequency of operation increases?",
    "Capacitive reactance decreases as frequency increases. For a fixed capacitance, Xc = 1 / (2πfC), so doubling the frequency halves the reactance.",
    0,
  ],
  [
    "As frequency decreases, how does the reactance of a coil vary?",
    "The inductive reactance of a coil decreases as frequency decreases. For a fixed inductance, XL = 2πfL, so reactance is directly proportional to frequency.",
    0,
  ],
  [
    "What is skin effect, and how does it affect the Q of a coil?",
    "Skin effect is the tendency of high-frequency current to concentrate near the surface of a conductor, increasing its effective ac resistance. Since Q = XL / R, this additional resistance reduces the coil’s Q compared with an otherwise identical coil without that loss.",
    0,
  ],
  [
    "What happens to a wire when a ferrite bead is placed around it?",
    "A ferrite bead makes the wire act as a small inductor with increased high-frequency impedance. The ferrite also dissipates high-frequency energy, helping suppress unwanted interference.",
    0,
  ],
  [
    "What is the name given to the widely used coil form that is shaped like a doughnut?",
    "It is a toroid, or toroidal core. A winding around this ring-shaped core concentrates much of the magnetic field inside the core.",
    0,
  ],
  [
    "Describe the current and impedance in a series RLC circuit at resonance.",
    "At resonance, the inductive and capacitive reactances cancel, leaving the circuit’s series resistance. The impedance is at its minimum and the current drawn from a fixed-voltage source is at its maximum.",
    1,
  ],
  [
    "Describe the current and impedance in a parallel RLC circuit at resonance.",
    "At parallel resonance, the circuit’s input impedance is at its maximum and the current drawn from a fixed-voltage source is at its minimum. Large, approximately equal and opposite currents can still circulate between the inductor and capacitor.",
    1,
  ],
  [
    "State in your own words the relationship between Q and the bandwidth of a tuned circuit.",
    "For a fixed resonant frequency, a higher Q gives a narrower bandwidth and a lower Q gives a wider bandwidth. The relationship is BW = fᵣ / Q.",
    1,
  ],
  [
    "What kind of filter is used to select a single signal frequency from many signals?",
    "A narrow bandpass filter passes the desired signal’s frequency band while attenuating frequencies above and below it. A tuned resonant circuit can provide this frequency selection.",
    2,
  ],
  [
    "What kind of filter would you use to get rid of an annoying 120-Hz hum?",
    "Use a notch filter, also called a band-reject filter, centered at 120 Hz. It strongly attenuates the hum while passing frequencies outside the narrow rejected band.",
    2,
  ],
  [
    "What does selectivity mean?",
    "Selectivity is a circuit’s ability to accept a desired frequency or band while rejecting unwanted frequencies. A narrower passband generally provides greater frequency selectivity.",
    1,
  ],
  [
    "State the Fourier theory in your own words.",
    "A periodic waveform can be represented as the sum of a fundamental sine wave and harmonically related sine or cosine waves, with a dc component when needed. Their amplitudes and phases determine the shape of the waveform.",
    3,
  ],
  [
    "Define the terms time domain and frequency domain.",
    "The time domain describes how a signal’s amplitude varies with time. The frequency domain describes the amplitudes, and when needed phases, of the frequency components making up that signal.",
    3,
  ],
  [
    "Write the first four odd harmonics of 800 Hz.",
    "Counting the fundamental as the first harmonic, the first four odd harmonics are 800 Hz, 2,400 Hz, 4,000 Hz, and 5,600 Hz. They are the 1st, 3rd, 5th, and 7th multiples of 800 Hz.",
    3,
  ],
  [
    "What waveform is made up of even harmonics only? What waveform is made up of odd harmonics only?",
    "A half-wave rectified sine wave has even harmonics above its fundamental, whereas symmetric square and triangular waves have odd harmonics only. Strictly, the half-wave waveform also includes dc and the fundamental; a full-wave rectified sine contains only even multiples of the original input frequency, plus dc.",
    3,
  ],
  [
    "Why is a nonsinusoidal signal distorted when it passes through a filter?",
    "A nonsinusoidal signal is made from multiple frequency components. If a filter changes their relative amplitudes or phases, or removes some harmonics, their recombination produces a different waveform.",
    3,
  ],
];

export const questions = review.map(([prompt, answer, topic], i) => ({
  id: `q-${i + 1}`,
  number: i + 1,
  type: "question",
  prompt,
  answer,
  topic: topics[topic],
  page: 90,
}));

const exercises = [
  {
    prompt:
      "What is the gain of an amplifier with an output of 1.5 V and an input of 30 μV?",
    answer: "The voltage gain is 50,000 V/V.",
    topic: 4,
    steps: [
      ["Convert the input", "30 μV = 30 × 10⁻⁶ V."],
      [
        "Divide output by input",
        "Aᵥ = Vout / Vin = 1.5 / (30 × 10⁻⁶) = 50,000.",
      ],
    ],
  },
  {
    prompt:
      "What is the attenuation of a voltage divider like that in Fig. 2-3, where R₁ is 3.3 kΩ and R₂ is 5.1 kΩ?",
    answer:
      "The output-to-input voltage ratio is approximately 0.6071 V/V, so the output is about 60.7% of the input.",
    topic: 4,
    steps: [
      [
        "Identify the divider",
        "R₁ is the series resistor; R₂ connects the output to the return. As in Fig. 2-3, the output is taken across R₂ and the divider is treated as unloaded.",
      ],
      [
        "Apply the divider ratio",
        "Aᵥ = R₂ / (R₁ + R₂) = 5.1 / (3.3 + 5.1) = 5.1 / 8.4 ≈ 0.6071.",
      ],
    ],
  },
  {
    prompt:
      "What is the overall gain or attenuation of the combination formed by cascading the circuits described in Problems 1 and 2?",
    answer:
      "The overall voltage gain is approximately 30,357 V/V, or 3.036 × 10⁴.",
    topic: 4,
    steps: [
      [
        "Use the preceding results",
        "Problem 1 gives 50,000 V/V; Problem 2 gives 5.1 / 8.4 V/V. Treat the stages as having no additional loading loss.",
      ],
      [
        "Multiply the stage ratios",
        "Aᵥ,total = 50,000 × (5.1 / 8.4) ≈ 30,357.14. Since the ratio exceeds 1, the combination has net gain.",
      ],
    ],
  },
  {
    prompt:
      "Three amplifiers with gains of 15, 22, and 7 are cascaded; the input voltage is 120 μV. What are the overall gain and the output voltages of each stage?",
    answer:
      "The overall gain is 2,310 V/V. The three stage outputs are 1.8 mV, 39.6 mV, and 277.2 mV, respectively.",
    topic: 4,
    steps: [
      ["Multiply the gains", "Aᵥ,total = 15 × 22 × 7 = 2,310."],
      ["First stage", "V₁ = 120 μV × 15 = 1,800 μV = 1.8 mV."],
      ["Second stage", "V₂ = 1.8 mV × 22 = 39.6 mV."],
      ["Third stage", "V₃ = 39.6 mV × 7 = 277.2 mV = 0.2772 V."],
    ],
  },
  {
    prompt:
      "A piece of communication equipment has two stages of amplification with gains of 40 and 60 and two loss stages with attenuation factors of 0.03 and 0.075. The output voltage is 2.2 V. What are the overall gain (or attenuation) and the input voltage?",
    answer:
      "The overall voltage gain is 5.4 V/V, and the required input voltage is approximately 0.4074 V.",
    topic: 4,
    steps: [
      ["Combine all stage ratios", "Aᵥ,total = 40 × 60 × 0.03 × 0.075 = 5.4."],
      [
        "Solve for the input",
        "Vin = Vout / Aᵥ,total = 2.2 / 5.4 ≈ 0.4074 V = 407.4 mV.",
      ],
    ],
  },
  {
    prompt:
      "Find the voltage gain or attenuation, in decibels, for each of the circuits described in Problems 1 through 5.",
    answer:
      "The net voltage ratios in Problems 1–5 correspond to +93.98 dB, −4.33 dB, +89.65 dB, +67.27 dB, and +14.65 dB, respectively.",
    topic: 4,
    steps: [
      [
        "Choose the voltage-ratio formula",
        "Gᵥ(dB) = 20 log₁₀|Vout / Vin|. Positive values indicate voltage gain; negative values indicate attenuation. Interpreting these as power gains additionally requires equal input and output impedances.",
      ],
      ["Problem 1", "20 log₁₀(50,000) = +93.98 dB."],
      ["Problem 2", "20 log₁₀(5.1 / 8.4) = −4.33 dB (a 4.33-dB loss)."],
      ["Problem 3", "20 log₁₀[50,000 × (5.1 / 8.4)] = +89.65 dB."],
      [
        "Problem 4",
        "20 log₁₀(2,310) = +67.27 dB. Individual stages: +23.52 dB, +26.85 dB, and +16.90 dB.",
      ],
      [
        "Problem 5",
        "20 log₁₀(5.4) = +14.65 dB. Individual stages: +32.04 dB, +35.56 dB, −30.46 dB, and −22.50 dB.",
      ],
    ],
  },
  {
    prompt:
      "A power amplifier has an output of 200 W and an input of 8 W. What is the power gain in decibels?",
    answer: "The power gain is approximately +13.98 dB.",
    topic: 4,
    steps: [
      ["Find the power ratio", "Aₚ = Pout / Pin = 200 / 8 = 25."],
      [
        "Convert to decibels",
        "Gₚ = 10 log₁₀(Aₚ) = 10 log₁₀(25) ≈ 13.98 dB. Use 10, rather than 20, for a power ratio.",
      ],
    ],
  },
  {
    prompt:
      "A power amplifier has a gain of 55 dB. The input power is 600 mW. What is the output power?",
    answer:
      "The ideal calculated output power is approximately 189,737 W, or 189.7 kW.",
    topic: 4,
    steps: [
      ["Convert the input to watts", "Pin = 600 mW = 0.600 W."],
      [
        "Convert the gain to a power ratio",
        "Aₚ = 10^(55 / 10) = 10^5.5 ≈ 316,227.77.",
      ],
      [
        "Find the output",
        "Pout = Pin × Aₚ = 0.600 × 316,227.77 ≈ 189,736.66 W. This ideal exercise assumes the amplifier can deliver the stated gain without power limiting.",
      ],
    ],
  },
  {
    prompt: "An amplifier has an output of 5 W. What is its gain in dBm?",
    answer:
      "The output power level is approximately +36.99 dBm. Strictly, dBm specifies power relative to 1 mW; gain cannot be determined without an input power.",
    topic: 4,
    steps: [
      ["Use the dBm reference", "P(dBm) = 10 log₁₀[P / (1 mW)]."],
      [
        "Insert the output power",
        "5 W = 5,000 mW, so Pout(dBm) = 10 log₁₀(5,000) ≈ +36.99 dBm.",
      ],
    ],
  },
  {
    prompt:
      "A communication system has five stages, with gains and attenuations of 12, −45, 68, −31, and 9 dB. What is the overall gain?",
    answer: "The overall gain is +13 dB.",
    topic: 4,
    steps: [
      [
        "Add the signed stage values",
        "Gtotal = 12 − 45 + 68 − 31 + 9 = +13 dB.",
      ],
      [
        "Interpret the result",
        "The positive sum indicates net gain; attenuation stages enter the sum as negative decibel values.",
      ],
    ],
  },
  {
    prompt: "What is the reactance of a 7-pF capacitor at 2 GHz?",
    answer: "The capacitive reactance magnitude is approximately 11.37 Ω.",
    topic: 0,
    steps: [
      ["Convert to SI units", "C = 7 × 10⁻¹² F; f = 2 × 10⁹ Hz."],
      [
        "Apply the reactance formula",
        "Xc = 1 / (2πfC) = 1 / [2π(2 × 10⁹)(7 × 10⁻¹²)] ≈ 11.37 Ω.",
      ],
    ],
  },
  {
    prompt:
      "What value of capacitance is required to produce 50 Ω of reactance at 450 MHz?",
    answer: "The required capacitance is approximately 7.074 pF.",
    topic: 0,
    steps: [
      ["Rearrange the formula", "Xc = 1 / (2πfC), so C = 1 / (2πfXc)."],
      [
        "Substitute the values",
        "C = 1 / [2π(450 × 10⁶)(50)] ≈ 7.074 × 10⁻¹² F = 7.074 pF.",
      ],
    ],
  },
  {
    prompt: "Calculate the inductive reactance of a 0.9-μH coil at 800 MHz.",
    answer:
      "The inductive reactance is approximately 4,524 Ω, or 4.524 kΩ, for an ideal inductor.",
    topic: 0,
    steps: [
      ["Convert the values", "L = 0.9 × 10⁻⁶ H; f = 800 × 10⁶ Hz."],
      [
        "Calculate the reactance",
        "XL = 2πfL = 2π(800 × 10⁶)(0.9 × 10⁻⁶) ≈ 4,523.89 Ω.",
      ],
    ],
  },
  {
    prompt: "At what frequency will a 2-μH inductor have a reactance of 300 Ω?",
    answer: "The frequency is approximately 23.87 MHz.",
    topic: 0,
    steps: [
      ["Solve for frequency", "XL = 2πfL, so f = XL / (2πL)."],
      [
        "Insert the values",
        "f = 300 / [2π(2 × 10⁻⁶)] ≈ 23.873 × 10⁶ Hz = 23.87 MHz.",
      ],
    ],
  },
  {
    prompt:
      "A 2.5-μH inductor has a resistance of 23 Ω. At a frequency of 35 MHz, what is its Q?",
    answer: "The coil’s Q is approximately 23.90, a dimensionless ratio.",
    topic: 0,
    steps: [
      [
        "Calculate the inductive reactance",
        "XL = 2πfL = 2π(35 × 10⁶)(2.5 × 10⁻⁶) ≈ 549.78 Ω.",
      ],
      ["Divide by the winding resistance", "Q = XL / R = 549.78 / 23 ≈ 23.90."],
    ],
  },
  {
    prompt:
      "What is the resonant frequency of a 0.55-μH coil with a capacitance of 22 pF?",
    answer: "The resonant frequency is approximately 45.75 MHz.",
    topic: 1,
    steps: [
      ["Use the LC resonance formula", "fᵣ = 1 / (2π√(LC))."],
      [
        "Substitute in SI units",
        "fᵣ = 1 / [2π√((0.55 × 10⁻⁶)(22 × 10⁻¹²))] ≈ 45.754 × 10⁶ Hz = 45.75 MHz.",
      ],
    ],
  },
  {
    prompt:
      "What is the value of inductance that will resonate with an 80-pF capacitor at 18 MHz?",
    answer: "The required inductance is approximately 0.9772 μH, or 977.2 nH.",
    topic: 1,
    steps: [
      [
        "Rearrange the resonance formula",
        "From fᵣ = 1 / (2π√(LC)), obtain L = 1 / [(2πfᵣ)²C].",
      ],
      [
        "Substitute the frequency and capacitance",
        "L = 1 / [(2π × 18 × 10⁶)²(80 × 10⁻¹²)] ≈ 9.7725 × 10⁻⁷ H = 0.9772 μH.",
      ],
    ],
  },
  {
    prompt:
      "What is the bandwidth of a parallel resonant circuit that has an inductance of 33 μH with a resistance of 14 Ω and a capacitance of 48 pF?",
    answer:
      "The approximate bandwidth is 67.52 kHz, treating 14 Ω as the coil’s series winding resistance and assuming no additional loading.",
    topic: 1,
    steps: [
      ["Find the resonant frequency", "fᵣ = 1 / (2π√(LC)) ≈ 3.9989 MHz."],
      ["Find the coil Q at resonance", "Q = 2πfᵣL / R ≈ 59.23."],
      [
        "Calculate bandwidth",
        "BW ≈ fᵣ / Q = 3.9989 MHz / 59.23 ≈ 67.52 kHz. Equivalently, BW ≈ R / (2πL) = 14 / [2π(33 × 10⁻⁶)].",
      ],
    ],
  },
  {
    prompt:
      "A series resonant circuit has upper and lower cutoff frequencies of 72.9 and 70.5 MHz. What is its bandwidth?",
    answer: "The bandwidth is 2.4 MHz.",
    topic: 1,
    steps: [
      [
        "Subtract the cutoff frequencies",
        "BW = fhigh − flow = 72.9 − 70.5 = 2.4 MHz.",
      ],
    ],
  },
  {
    prompt:
      "A resonant circuit has a peak output voltage of 4.5 mV. What is the voltage output at the upper and lower cutoff frequencies?",
    answer:
      "The output is approximately 3.182 mV at either cutoff frequency, using the same amplitude convention as the 4.5-mV maximum.",
    topic: 1,
    steps: [
      [
        "Use the half-power amplitude factor",
        "At a −3-dB cutoff, the voltage magnitude is approximately 1 / √2 ≈ 0.7071 times its passband maximum.",
      ],
      [
        "Calculate the cutoff amplitude",
        "Vcutoff = 4.5 mV / √2 ≈ 3.182 mV at both cutoff frequencies.",
      ],
    ],
  },
  {
    prompt:
      "What circuit Q is required to give a bandwidth of 36 MHz at a frequency of 4 GHz?",
    answer: "The required Q is approximately 111.1.",
    topic: 1,
    steps: [
      [
        "Put both frequencies in the same units",
        "fᵣ = 4 GHz = 4,000 MHz; BW = 36 MHz.",
      ],
      ["Calculate Q", "Q = fᵣ / BW = 4,000 / 36 ≈ 111.1."],
    ],
  },
  {
    prompt:
      "Find the impedance of a parallel resonant circuit with L = 60 μH, Rw = 7 Ω, and C = 22 pF.",
    answer:
      "The impedance at parallel resonance is approximately 389.6 kΩ and is resistive, using the chapter’s high-Q coil-loss model.",
    topic: 1,
    steps: [
      [
        "Choose the parallel-resonance relationship",
        "For an inductor with series winding resistance Rw in parallel with C, use Zᵣ ≈ L / (C × Rw) in the high-Q approximation.",
      ],
      [
        "Substitute the values",
        "Zᵣ ≈ (60 × 10⁻⁶) / [(22 × 10⁻¹²)(7)] ≈ 389,610 Ω = 389.6 kΩ.",
      ],
    ],
  },
  {
    prompt:
      "Write the first four terms of the Fourier equation of a sawtooth wave that has a peak-to-peak amplitude of 5 V and a frequency of 100 kHz.",
    answer:
      "For the zero-mean rising sawtooth in Fig. 2-60(c): v(t) ≈ 1.59155 sin(ωt) − 0.79577 sin(2ωt) + 0.53052 sin(3ωt) − 0.39789 sin(4ωt) V, where ω = 2π × 100,000 rad/s and t is in seconds.",
    topic: 3,
    steps: [
      [
        "Convert peak-to-peak to peak",
        "Vp = Vpp / 2 = 5 / 2 = 2.5 V. The waveform is centered on zero, as in Fig. 2-60(c).",
      ],
      [
        "Use the rising-sawtooth series",
        "v(t) = (2Vp / π)[sin(ωt) − sin(2ωt)/2 + sin(3ωt)/3 − sin(4ωt)/4 + …].",
      ],
      [
        "Substitute the amplitude and frequency",
        "2Vp / π = 5 / π ≈ 1.59155 V. The first four terms have frequencies 100, 200, 300, and 400 kHz, with alternating signs.",
      ],
      [
        "State the waveform convention",
        "These are the first four nonzero sinusoidal terms; the dc term is zero. A vertical offset would add dc, and reversing the ramp would reverse the signs.",
      ],
    ],
  },
  {
    prompt:
      "An oscilloscope has a rise time of 8 ns. What is the highest-frequency sine wave that the scope can display?",
    answer:
      "The estimated upper −3-dB bandwidth is 43.75 MHz. This is the chapter’s conventional bandwidth estimate, rather than a sharp limit beyond which no signal is visible.",
    topic: 3,
    steps: [
      [
        "Relate bandwidth to rise time",
        "BW ≈ 0.35 / tr for the response assumed by the chapter.",
      ],
      [
        "Convert and calculate",
        "tr = 8 ns = 8 × 10⁻⁹ s; BW ≈ 0.35 / (8 × 10⁻⁹) = 43.75 × 10⁶ Hz = 43.75 MHz.",
      ],
    ],
  },
  {
    prompt:
      "A low-pass filter has a cutoff frequency of 24 MHz. What is the fastest rise time that a rectangular wave that will pass through the filter can have?",
    answer:
      "Using the chapter’s rise-time–bandwidth approximation, the minimum output rise time is approximately 14.58 ns.",
    topic: 3,
    steps: [
      [
        "Rearrange the bandwidth relation",
        "tr ≈ 0.35 / BW. Take the low-pass upper cutoff as BW = 24 MHz.",
      ],
      [
        "Calculate the rise time",
        "tr ≈ 0.35 / (24 × 10⁶) = 1.4583 × 10⁻⁸ s ≈ 14.58 ns. This is the filter-limited estimate for a sufficiently fast input edge.",
      ],
    ],
  },
];

export const problems = exercises.map((item, i) => ({
  ...item,
  id: `p-${i + 1}`,
  number: i + 1,
  type: "problem",
  topic: topics[item.topic],
  page: i < 13 ? 90 : 91,
}));
export const items = [...questions, ...problems];
