export default {
  "phys-u1-s1": [
    {
      id: "phys-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State Huygens' principle regarding the propagation of a primary wavefront.",
      ans: "Huygens' principle states that: (1) every point on an advancing primary wavefront acts as an independent secondary source of spherical wavelets spreading forward at wave speed $c$, and (2) the tangential envelope surface to these forward secondary wavelets at any later time $t + \\Delta t$ gives the new position of the primary wavefront."
    },
    {
      id: "phys-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between division of wavefront and division of amplitude with two examples each.",
      ans: "1. **Division of Wavefront:** A wavefront from a narrow slit/pinhole source is geometrically split into two coherent parts by apertures or prisms; fringes are non-localized. Examples: Young's Double Slit Experiment (YDSE), Fresnel Biprism, Lloyd's Mirror.\n2. **Division of Amplitude:** The amplitude of an incident wave is split by partial reflection and partial refraction at boundaries; broad extended sources can be used and fringes are localized. Examples: Newton's Rings, Thin Dielectric Films, Michelson Interferometer."
    },
    {
      id: "phys-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Why is the central spot of Newton's rings dark when viewed in reflected light?",
      ans: "At the point of contact $O$ between the plano-convex lens and the flat glass plate, the air film thickness is $t = 0$. Due to Stokes' phase shift theorem, the ray reflected from the optically denser air-to-glass interface undergoes an abrupt phase change of $\\pi$ radians (equivalent to an optical path difference of $\\lambda/2$). Thus, the net path difference at the center is $\\Delta = 2t - \\lambda/2 = -\\lambda/2$, which satisfies the condition for destructive interference, making the center dark."
    },
    {
      id: "phys-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "In a Newton's rings experiment using monochromatic light of wavelength $\\lambda = 589\\text{ nm}$ and a lens of radius of curvature $R = 1.0\\text{ m}$, calculate the diameter of the $9^{\\text{th}}$ dark ring.",
      ans: "The diameter of the $n^{\\text{th}}$ dark ring is given by $D_n = 2\\sqrt{n\\lambda R}$.\nSubstitute $n = 9$, $\\lambda = 589 \\times 10^{-9}\\text{ m}$, and $R = 1.0\\text{ m}$:\n$$D_9 = 2\\sqrt{9 \\times 589 \\times 10^{-9} \\times 1.0} = 2 \\times 3 \\times \\sqrt{5.89 \\times 10^{-7}} = 6 \\times 7.6746 \\times 10^{-4} \\approx 4.605 \\times 10^{-3}\\text{ m} = 4.605\\text{ mm}$$"
    },
    {
      id: "phys-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Prove that in Newton's rings (reflected system), the diameters of bright rings are proportional to the square roots of odd natural numbers.",
      ans: "For normal incidence in an air film ($\\mu = 1$) of thickness $t$, the net optical path difference including Stokes' $\\lambda/2$ phase shift is $\\Delta = 2t - \\frac{\\lambda}{2}$.\nFrom the lens-sphere geometry, $r_n^2 = t(2R - t) \\approx 2Rt$, so $2t = \\frac{r_n^2}{R} = \\frac{D_n^2}{4R}$.\nFor constructive interference (bright rings), $\\Delta = (n - 1)\\lambda$ or $2t - \\frac{\\lambda}{2} = (n - 1)\\lambda \\implies 2t = (2n - 1)\\frac{\\lambda}{2}$ for $n = 1, 2, 3, \\dots$\nSubstituting $2t = \\frac{D_n^2}{4R}$:\n$$\\frac{D_n^2}{4R} = (2n - 1)\\frac{\\lambda}{2} \\implies D_n = \\sqrt{2(2n - 1)\\lambda R}$$\nSince $2\\lambda R$ is constant for a given setup, $D_n \\propto \\sqrt{2n - 1}$, i.e., proportional to $\\sqrt{1}, \\sqrt{3}, \\sqrt{5}, \\dots$"
    },
    {
      id: "phys-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "In a Newton's rings arrangement, the diameter of the $5^{\\text{th}}$ dark ring is $3.0\\text{ mm}$ and the diameter of the $15^{\\text{th}}$ dark ring is $6.0\\text{ mm}$. If the wavelength of light is $\\lambda = 600\\text{ nm}$, find the radius of curvature $R$ of the plano-convex lens.",
      ans: "Using the difference-of-squares formula $\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}$, we have $n = 5$, $n + p = 15 \\implies p = 10$, $D_5 = 3.0 \\times 10^{-3}\\text{ m}$, $D_{15} = 6.0 \\times 10^{-3}\\text{ m}$.\n1. Compute $D_{15}^2 - D_5^2 = (36 - 9) \\times 10^{-6} = 27 \\times 10^{-6}\\text{ m}^2$.\n2. Solve for $R$:\n$$R = \\frac{D_{15}^2 - D_5^2}{4p\\lambda} = \\frac{27 \\times 10^{-6}}{4 \\times 10 \\times 600 \\times 10^{-9}} = \\frac{27 \\times 10^{-6}}{24 \\times 10^{-6}} = 1.125\\text{ m}$$"
    },
    {
      id: "phys-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Calculate the diameter of the $5^{\\text{th}}$ bright ring in a Newton's rings experiment with $\\lambda = 540\\text{ nm}$ and $R = 1.2\\text{ m}$.",
      ans: "The diameter of the $n^{\\text{th}}$ bright ring is $D_n = \\sqrt{2(2n - 1)\\lambda R}$.\nFor $n = 5$, $2n - 1 = 9$, $\\lambda = 540 \\times 10^{-9}\\text{ m}$, and $R = 1.2\\text{ m}$:\n$$D_5 = \\sqrt{2 \\times 9 \\times 540 \\times 10^{-9} \\times 1.2} = \\sqrt{1.1664 \\times 10^{-5}} = \\sqrt{11.664 \\times 10^{-6}} \\approx 3.415 \\times 10^{-3}\\text{ m} = 3.415\\text{ mm}$$"
    },
    {
      id: "phys-u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Why do Newton's rings get closer together as the ring order $n$ increases?",
      ans: "For dark rings, $D_n = 2\\sqrt{n\\lambda R}$, so the radius is $r_n = \\sqrt{n\\lambda R}$. The radial spacing between consecutive rings is:\n$$\\Delta r_n = r_{n+1} - r_n = \\sqrt{\\lambda R}\\left(\\sqrt{n+1} - \\sqrt{n}\\right) = \\frac{\\sqrt{\\lambda R}}{\\sqrt{n+1} + \\sqrt{n}}$$\nAs $n$ increases, the denominator $\\sqrt{n+1} + \\sqrt{n}$ increases, so $\\Delta r_n$ decreases. Physically, the air film thickness $t \\approx r^2/(2R)$ increases quadratically with $r$, meaning a unit change in $t$ (by $\\lambda/2$) requires a smaller radial step $\\Delta r$ at larger radii."
    },
    {
      id: "phys-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "In a Newton's rings setup, the diameter of the $10^{\\text{th}}$ dark ring changes from $1.40\\text{ cm}$ in air to $1.20\\text{ cm}$ when a transparent liquid is introduced between the lens and the plate. Calculate the refractive index $\\mu$ of the liquid. If $R = 1.0\\text{ m}$ and the central ring is dark ($D_0 = 0$), also determine the wavelength $\\lambda$ of light used.",
      ans: "1. **Refractive index $\\mu$:** Since $D_n^2 = 4n\\lambda R / \\mu$, for the same ring order $n = 10$:\n$$\\mu = \\frac{(D_{10}^2)_{\\text{air}}}{(D_{10}^2)_{\\text{liquid}}} = \\left(\\frac{1.40}{1.20}\\right)^2 = \\left(\\frac{7}{6}\\right)^2 = \\frac{49}{36} \\approx 1.361$$\n2. **Wavelength $\\lambda$:** Using the air-film value $D_{10} = 1.40 \\times 10^{-2}\\text{ m}$, $n = 10$, and $R = 1.0\\text{ m}$:\n$$\\lambda = \\frac{D_{10}^2}{4nR} = \\frac{(1.40 \\times 10^{-2})^2}{4 \\times 10 \\times 1.0} = \\frac{1.96 \\times 10^{-4}}{40} = 4.90 \\times 10^{-6}\\text{ m} = 4900\\text{ nm}$$\n(Note: This large value arises from the given $1.40\\text{ cm}$ ring diameter at $R = 1.0\\text{ m}$.)"
    },
    {
      id: "phys-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Explain how Newton's rings would change if: (a) the plano-convex lens is lifted vertically by $\\lambda/4$ from the glass plate, and (b) the system is observed in transmitted light instead of reflected light.",
      ans: "(a) **Lifting the lens by $\\lambda/4$:** At the center, the air film thickness becomes $t = \\lambda/4$, so $2t = \\lambda/2$. Including Stokes' $\\lambda/2$ phase shift, the net path difference at the center is $\\Delta = \\lambda/2 - \\lambda/2 = 0$, which satisfies constructive interference. Thus, the central spot turns **bright**, and all dark and bright rings interchange positions (radii shrink inward).\n(b) **Transmitted light:** In transmitted light, the direct ray and the twice-reflected ray both undergo two internal reflections at glass-to-air boundaries (or zero denser-medium reflections), so there is **no** $\\pi$ Stokes' phase shift. Hence $\\Delta = 2t$. At the center ($t=0$), $\\Delta = 0$, so the center is **bright**, and the conditions for bright and dark rings are complementary to the reflected pattern."
    }
  ],
  "phys-u1-s2": [
    {
      id: "phys-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What type of wavefront is incident on the diffracting aperture in Fraunhofer diffraction?",
      ans: "In Fraunhofer diffraction, the source and screen are effectively at infinite distances (achieved using collimating and focusing convex lenses), so the incident and diffracted wavefronts are strictly **plane wavefronts**."
    },
    {
      id: "phys-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State any four differences between Fresnel and Fraunhofer diffraction.",
      ans: "1. **Source/Screen Distance:** Finite in Fresnel; effectively infinite in Fraunhofer.\n2. **Incident Wavefront:** Spherical or cylindrical in Fresnel; plane in Fraunhofer.\n3. **Lenses:** No lenses required in Fresnel; requires two convex lenses (collimator and focusing lens) in Fraunhofer.\n4. **Center of Pattern:** Can be bright or dark depending on zone count in Fresnel; always a bright Central Principal Maximum in Fraunhofer."
    },
    {
      id: "phys-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Write the Fraunhofer single-slit intensity distribution formula and define the parameter $\\alpha$.",
      ans: "The intensity distribution in Fraunhofer single-slit diffraction is:\n$$I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2$$\nwhere $I_0$ is the intensity of the central principal maximum ($\\theta = 0$), and $\\alpha = \\frac{\\pi a \\sin\\theta}{\\lambda}$ represents half the total phase difference between the extreme edge rays of a slit of width $a$."
    },
    {
      id: "phys-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Light of wavelength $\\lambda = 500\\text{ nm}$ falls normally on a single slit of width $a = 0.25\\text{ mm}$. Find the angular position $\\theta$ of the first minimum.",
      ans: "For the $m^{\\text{th}}$ minimum, $a\\sin\\theta = m\\lambda$. Setting $m = 1$:\n$$\\sin\\theta = \\frac{\\lambda}{a} = \\frac{500 \\times 10^{-9}}{0.25 \\times 10^{-3}} = 2.0 \\times 10^{-3}$$\nUsing the small-angle approximation $\\sin\\theta \\approx \\theta$, $\\theta = 2.0 \\times 10^{-3}\\text{ rad} \\approx 0.115^\\circ$."
    },
    {
      id: "phys-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the angular width and linear width of the central principal maximum in Fraunhofer single-slit diffraction.",
      ans: "The central maximum lies between the two first-order minima ($m = \\pm 1$) on either side of $\\theta = 0$.\n1. From $a\\sin\\theta = \\lambda$, for small angles $\\sin\\theta \\approx \\theta = \\frac{\\lambda}{a}$.\n2. **Total angular width:** $2\\theta = \\frac{2\\lambda}{a}$.\n3. If a convex lens of focal length $f$ focuses the pattern onto a screen at distance $f$ (or screen at distance $D$), the half-width is $y = f\\tan\\theta \\approx f\\theta = \\frac{f\\lambda}{a}$.\n4. **Total linear width:** $W = 2y = \\frac{2f\\lambda}{a}$."
    },
    {
      id: "phys-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A single slit of width $a = 0.14\\text{ mm}$ is illuminated by light of wavelength $\\lambda = 630\\text{ nm}$. A screen is placed at the focal plane of a lens of focal length $f = 1.5\\text{ m}$. Calculate the linear distance between the first minimum and the third minimum on the same side of the central maximum.",
      ans: "For the $m^{\\text{th}}$ minimum, $y_m = f\\sin\\theta_m = \\frac{mf\\lambda}{a}$.\n1. Distance between $m = 3$ and $m = 1$ minima on the same side:\n$$\\Delta y = y_3 - y_1 = \\frac{(3 - 1)f\\lambda}{a} = \\frac{2f\\lambda}{a}$$\n2. Substitute $f = 1.5\\text{ m}$, $\\lambda = 630 \\times 10^{-9}\\text{ m}$, and $a = 0.14 \\times 10^{-3}\\text{ m}$:\n$$\\Delta y = \\frac{2 \\times 1.5 \\times 630 \\times 10^{-9}}{0.14 \\times 10^{-3}} = \\frac{1.89 \\times 10^{-6}}{1.4 \\times 10^{-4}} = 1.35 \\times 10^{-2}\\text{ m} = 13.5\\text{ mm}$$"
    },
    {
      id: "phys-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Show that the intensity of the first secondary maximum in Fraunhofer single-slit diffraction is approximately $4.5\\%$ of the central maximum intensity.",
      ans: "Secondary maxima occur where $\\frac{dI}{d\\alpha} = 0$, which yields $\\tan\\alpha = \\alpha$.\nThe first non-zero root is $\\alpha_1 \\approx 1.4303\\pi \\approx 4.4934\\text{ rad}$.\nSubstituting into $I/I_0 = \\left(\\frac{\\sin\\alpha_1}{\\alpha_1}\\right)^2$ (or using $\\sin\\alpha_1 = \\frac{\\tan\\alpha_1}{\\sqrt{1 + \\tan^2\\alpha_1}} = \\frac{\\alpha_1}{\\sqrt{1 + \\alpha_1^2}}$):\n$$\\frac{I_1}{I_0} = \\frac{1}{1 + \\alpha_1^2} \\approx \\frac{1}{1 + (4.4934)^2} = \\frac{1}{1 + 20.19} \\approx 0.0472 \\text{ (or } \\approx 0.045\\text{ using } \\alpha_1 \\approx 3\\pi/2\\text{)}$$\nUsing the standard syllabus approximation $\\alpha_1 \\approx \\frac{3\\pi}{2}$: $\\frac{I_1}{I_0} = \\left(\\frac{1}{3\\pi/2}\\right)^2 = \\frac{4}{9\\pi^2} \\approx 0.0450 = 4.5\\%$."
    },
    {
      id: "phys-u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "In a single-slit diffraction pattern, the central maximum has an angular width of $0.5^\\circ$ for light of wavelength $\\lambda = 550\\text{ nm}$. Calculate the slit width $a$.",
      ans: "Total angular width of the central maximum is $2\\theta = 0.5^\\circ$, so $\\theta = 0.25^\\circ$.\n1. Convert $\\theta$ to radians:\n$$\\theta = 0.25 \\times \\frac{\\pi}{180} \\approx 4.363 \\times 10^{-3}\\text{ rad}$$\n2. Using $a\\theta \\approx \\lambda$ for the first minimum:\n$$a = \\frac{\\lambda}{\\theta} = \\frac{550 \\times 10^{-9}}{4.363 \\times 10^{-3}} \\approx 1.261 \\times 10^{-4}\\text{ m} = 0.126\\text{ mm}$$"
    },
    {
      id: "phys-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Derive the resultant amplitude $R = A_0 \\frac{\\sin\\alpha}{\\alpha}$ for Fraunhofer diffraction at a single slit of width $a$ using the phasor method.",
      ans: "Divide the slit of width $a$ into $N$ equal infinitesimal elements of width $dx = a/N$. Each element contributes an equal wavelet amplitude $da$, with total phase difference across the slit $\\delta = \\frac{2\\pi}{\\lambda} a\\sin\\theta = 2\\alpha$, where $\\alpha = \\frac{\\pi a\\sin\\theta}{\\lambda}$.\n1. In the phasor polygon of $N$ small vectors each of length $da$ turning by $\\Delta\\phi = \\delta/N$, as $N \\to \\infty$, the polygon becomes a circular arc of total length $A_0 = N\\,da$ subtending angle $\\delta = 2\\alpha$ at the center of curvature of radius $r$.\n2. Arc length relation: $A_0 = r\\delta = 2r\\alpha \\implies r = \\frac{A_0}{2\\alpha}$.\n3. The resultant amplitude $R$ is the chord connecting the start and end of the arc:\n$$R = 2r\\sin\\left(\\frac{\\delta}{2}\\right) = 2\\left(\\frac{A_0}{2\\alpha}\\right)\\sin\\alpha = A_0 \\frac{\\sin\\alpha}{\\alpha}$$\n4. Squaring gives the intensity distribution $I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2$."
    },
    {
      id: "phys-u1-s2-q10",
      level: "hard",
      marks: "6M",
      q: "A single slit of width $a = 0.10\\text{ mm}$ is illuminated by a mixture of two wavelengths $\\lambda_1 = 480\\text{ nm}$ and $\\lambda_2 = 640\\text{ nm}$. Find the lowest non-zero angle $\\theta$ at which the diffraction minima of both wavelengths coincide.",
      ans: "Minima for $\\lambda_1$ occur at $a\\sin\\theta = m_1 \\lambda_1$ and for $\\lambda_2$ at $a\\sin\\theta = m_2 \\lambda_2$.\n1. For coincidence at the same angle $\\theta$:\n$$m_1 \\lambda_1 = m_2 \\lambda_2 \\implies \\frac{m_1}{m_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{640}{480} = \\frac{4}{3}$$\n2. The smallest positive integers are $m_1 = 4$ and $m_2 = 3$.\n3. Calculate $\\sin\\theta$:\n$$\\sin\\theta = \\frac{m_1 \\lambda_1}{a} = \\frac{4 \\times 480 \\times 10^{-9}}{0.10 \\times 10^{-3}} = 1.92 \\times 10^{-2}$$\n4. Thus $\\theta = \\sin^{-1}(0.0192) \\approx 1.10^\\circ$ (or $0.0192\\text{ rad}$)."
    }
  ],
  "phys-u1-s3": [
    {
      id: "phys-u1-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What phenomenon proves that light waves are transverse in nature?",
      ans: "**Polarization** of light proves its transverse nature, because only transverse waves (where electric field $\\vec{E}$ vibrates perpendicular to the propagation direction) can be restricted to vibrate in a single plane."
    },
    {
      id: "phys-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "State Brewster's law and write its mathematical expression.",
      ans: "Brewster's law states that when unpolarized light is incident on a transparent dielectric surface of refractive index $\\mu$ at the polarizing angle $i_p$, the reflected light is completely plane-polarized perpendicular to the plane of incidence, and the tangent of the polarizing angle equals the refractive index:\n$$\\mu = \\tan(i_p)$$"
    },
    {
      id: "phys-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "State Malus's law. What is the transmitted intensity when the polarizer and analyzer are crossed ($\\theta = 90^\\circ$)?",
      ans: "Malus's law states that when plane-polarized light of intensity $I_0$ passes through an analyzer whose transmission axis is inclined at angle $\\theta$ to the plane of polarization, the transmitted intensity is $I = I_0 \\cos^2\\theta$. When crossed ($\\theta = 90^\\circ$), $\\cos(90^\\circ) = 0 \\implies I = 0$ (complete extinction)."
    },
    {
      id: "phys-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Find the polarizing angle for water of refractive index $\\mu = 1.333$.",
      ans: "By Brewster's law, $\\tan i_p = \\mu = 1.333$.\n$$i_p = \\tan^{-1}(1.333) \\approx 53.12^\\circ$$"
    },
    {
      id: "phys-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Prove using Snell's law that at Brewster's polarizing angle $i_p$, the reflected and refracted rays are mutually perpendicular.",
      ans: "From Brewster's law, $\\mu = \\tan i_p = \\frac{\\sin i_p}{\\cos i_p}$.\nFrom Snell's law of refraction, $\\mu = \\frac{\\sin i_p}{\\sin r}$, where $r$ is the angle of refraction.\nEquating both expressions:\n$$\\frac{\\sin i_p}{\\cos i_p} = \\frac{\\sin i_p}{\\sin r} \\implies \\sin r = \\cos i_p = \\sin(90^\\circ - i_p)$$\nHence $r = 90^\\circ - i_p \\implies i_p + r = 90^\\circ$.\nSince the angle of reflection equals $i_p$, the angle between the reflected ray and refracted ray is $180^\\circ - (i_p + r) = 90^\\circ$."
    },
    {
      id: "phys-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Unpolarized light of intensity $I_{\\text{un}} = 100\\text{ W/m}^2$ passes through a polarizer and then through an analyzer oriented at $45^\\circ$ to the polarizer's pass-axis. Calculate the final transmitted intensity.",
      ans: "1. When unpolarized light passes through an ideal polarizer, its intensity is halved:\n$$I_1 = \\frac{I_{\\text{un}}}{2} = \\frac{100}{2} = 50\\text{ W/m}^2$$\n2. Applying Malus's law at the analyzer ($\\theta = 45^\\circ$):\n$$I_2 = I_1 \\cos^2(45^\\circ) = 50 \\times \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = 50 \\times \\frac{1}{2} = 25\\text{ W/m}^2$$"
    },
    {
      id: "phys-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Distinguish between the Ordinary ray (O-ray) and Extraordinary ray (E-ray) in a birefringent crystal such as calcite.",
      ans: "1. **O-ray:** Obeys Snell's law of refraction; travels with the same velocity in all directions inside the crystal (spherical wavefront); refractive index $\\mu_o$ is constant.\n2. **E-ray:** Does not generally obey Snell's law; its velocity depends on the direction of propagation relative to the optic axis (ellipsoidal wavefront); refractive index $\\mu_e$ varies with direction. Both rays are plane-polarized in mutually perpendicular planes."
    },
    {
      id: "phys-u1-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Calculate the minimum thickness of a calcite quarter-wave plate for light of wavelength $\\lambda = 589\\text{ nm}$, given $\\mu_o = 1.658$ and $\\mu_e = 1.486$.",
      ans: "For a quarter-wave plate (QWP), the minimum thickness is:\n$$t = \\frac{\\lambda}{4(\\mu_o - \\mu_e)}$$\n1. Compute $\\mu_o - \\mu_e = 1.658 - 1.486 = 0.172$.\n2. Substitute $\\lambda = 589 \\times 10^{-9}\\text{ m}$:\n$$t = \\frac{589 \\times 10^{-9}}{4 \\times 0.172} = \\frac{589 \\times 10^{-9}}{0.688} \\approx 8.561 \\times 10^{-7}\\text{ m} = 0.856\\text{ }\\mu\\text{m}$$"
    },
    {
      id: "phys-u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Two polarizers $P_1$ and $P_3$ are crossed ($90^\\circ$ apart). A third polarizer $P_2$ is inserted between them at an angle $\\theta$ to $P_1$. If unpolarized light of intensity $I_0$ is incident on $P_1$, find the transmitted intensity after $P_3$ as a function of $\\theta$, and determine the angle $\\theta$ that maximizes transmission.",
      ans: "1. After $P_1$: $I_1 = \\frac{I_0}{2}$.\n2. After $P_2$ (angle $\\theta$ to $P_1$): $I_2 = I_1 \\cos^2\\theta = \\frac{I_0}{2}\\cos^2\\theta$.\n3. Since $P_3$ is at $90^\\circ$ to $P_1$, the angle between $P_2$ and $P_3$ is $(90^\\circ - \\theta)$. Thus after $P_3$:\n$$I_3 = I_2 \\cos^2(90^\\circ - \\theta) = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$$\n4. Maximum transmission occurs when $\\sin^2(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$, giving $I_{3,\\max} = \\frac{I_0}{8}$."
    },
    {
      id: "phys-u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "A quartz plate of thickness $t = 32.72\\text{ }\\mu\\text{m}$ has $\\mu_e = 1.553$ and $\\mu_o = 1.544$. Determine the phase difference introduced between the E-ray and O-ray for $\\lambda = 589\\text{ nm}$, and state how this plate acts (QWP or HWP) and its effect on incident plane-polarized light.",
      ans: "1. Optical path difference $\\Delta = |\\mu_e - \\mu_o| t = 0.009 \\times 32.72 \\times 10^{-6} = 2.9448 \\times 10^{-7}\\text{ m} = 294.48\\text{ nm}$.\n2. Phase difference:\n$$\\phi = \\frac{2\\pi}{\\lambda}\\Delta = \\frac{2\\pi \\times 294.48}{589} \\approx \\pi\\text{ rad}$$\n3. Since $\\Delta = \\lambda/2$ ($\\phi = \\pi$), the plate acts as a **Half-Wave Plate (HWP)**.\n4. When plane-polarized light whose vibration plane makes an angle $\\theta$ with the optic axis enters an HWP, the emerging light remains plane-polarized, but its plane of polarization is rotated by $2\\theta$."
    }
  ],
  "phys-u1-s4": [
    {
      id: "phys-u1-s4-q1",
      level: "easy",
      marks: "1M",
      q: "What does the acronym LASER stand for, and what are its four defining properties?",
      ans: "LASER stands for **Light Amplification by Stimulated Emission of Radiation**. Its four defining properties are: (1) extreme monochromaticity, (2) high directionality (low divergence), (3) high temporal and spatial coherence, and (4) enormous intensity."
    },
    {
      id: "phys-u1-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Define population inversion and metastable state in the context of laser action.",
      ans: "**Population Inversion** is a non-equilibrium condition in which the number of atoms in a higher excited energy state $E_2$ exceeds that in a lower energy state $E_1$ ($N_2 > N_1$), enabling net optical amplification by stimulated emission.\nA **Metastable State** is an excited energy level with an unusually long lifetime ($\\sim 10^{-3}\\text{ s}$ compared to $\\sim 10^{-8}\\text{ s}$ for ordinary excited states), allowing atoms to accumulate there to achieve population inversion."
    },
    {
      id: "phys-u1-s4-q3",
      level: "easy",
      marks: "2M",
      q: "What is the role of Helium in a Helium-Neon (He-Ne) laser?",
      ans: "In a He-Ne laser (10:1 He:Ne mixture), Helium acts as the **pumping gas**. Fast electrons in the DC discharge excite He atoms to metastable levels $2^1S_0$ ($20.61\\text{ eV}$) and $2^3S_1$ ($19.82\\text{ eV}$). These excited He atoms transfer their energy to ground-state Neon atoms via resonant inelastic collisions, selectively populating Neon's $3s$ ($20.66\\text{ eV}$) and $2s$ ($19.78\\text{ eV}$) upper laser levels."
    },
    {
      id: "phys-u1-s4-q4",
      level: "easy",
      marks: "2M",
      q: "A laser emits light at $\\lambda = 694.3\\text{ nm}$ (Ruby laser). Calculate the energy of each emitted photon in $\\text{eV}$. ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3.0 \\times 10^8\\text{ m/s}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$.)",
      ans: "$$E = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{694.3 \\times 10^{-9}} \\approx 2.863 \\times 10^{-19}\\text{ J}$$\nConvert to $\\text{eV}$:\n$$E = \\frac{2.863 \\times 10^{-19}}{1.6 \\times 10^{-19}} \\approx 1.79\\text{ eV}$$"
    },
    {
      id: "phys-u1-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the relation between Einstein's $A$ and $B$ coefficients for a two-level atomic system in thermal equilibrium.",
      ans: "Consider two levels $E_1$ and $E_2$ ($E_2 - E_1 = h\\nu$) in thermal equilibrium with radiation density $u(\\nu)$ at temperature $T$.\n1. Upward absorption rate: $R_{12} = B_{12} N_1 u(\\nu)$.\n2. Downward rate = spontaneous + stimulated: $R_{21} = A_{21} N_2 + B_{21} N_2 u(\\nu)$.\n3. At equilibrium, $R_{12} = R_{21} \\implies u(\\nu) = \\frac{A_{21}}{B_{12}(N_1/N_2) - B_{21}}$.\n4. Using Boltzmann statistics $N_1/N_2 = e^{h\\nu/(k_B T)}$:\n$$u(\\nu) = \\frac{A_{21}}{B_{21}} \\frac{1}{(B_{12}/B_{21})e^{h\\nu/(k_B T)} - 1}$$\n5. Comparing with Planck's radiation law $u(\\nu) = \\frac{8\\pi h\\nu^3}{c^3} \\frac{1}{e^{h\\nu/(k_B T)} - 1}$ gives:\n$$B_{12} = B_{21} \\qquad \\text{and} \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}$$"
    },
    {
      id: "phys-u1-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the physical significance of $\\frac{A_{21}}{B_{21}} \\propto \\nu^3$ in laser engineering.",
      ans: "Since $\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}$, the ratio of spontaneous emission probability to stimulated emission probability scales as the cube of frequency ($\\nu^3$). Consequently, at higher frequencies (UV, X-ray, gamma-ray), spontaneous emission dominates overwhelmingly over stimulated emission, making population inversion and laser action exponentially harder and requiring vastly higher pumping power compared to microwave (MASER) or visible/IR lasers."
    },
    {
      id: "phys-u1-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Describe the 4-level energy scheme of the He-Ne laser and explain why it operates in continuous-wave (CW) mode more easily than a 3-level Ruby laser.",
      ans: "In the He-Ne 4-level system: (1) DC discharge excites He to metastable $2^1S_0 / 2^3S_1$; (2) resonant collision excites Ne from ground state to $3s$ ($20.66\\text{ eV}$); (3) stimulated $3s \\to 2p$ transition emits $632.8\\text{ nm}$ red laser light; (4) $2p$ rapidly decays spontaneously to $1s$ and then via wall collisions to the ground state.\nBecause the lower laser level ($2p$) is well above the ground state and empties rapidly, it remains nearly unpopulated, so population inversion ($N_{3s} > N_{2p}$) is maintained continuously with modest pumping power—unlike a 3-level Ruby laser where the lower level is the ground state itself."
    },
    {
      id: "phys-u1-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Calculate the ratio of spontaneous to stimulated emission rates for a microwave transition at frequency $\\nu = 10\\text{ GHz}$ at $T = 300\\text{ K}$. ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$.)",
      ans: "1. Compute $\\frac{h\\nu}{k_B T}$:\n$$\\frac{h\\nu}{k_B T} = \\frac{6.626 \\times 10^{-34} \\times 10^{10}}{1.38 \\times 10^{-23} \\times 300} = \\frac{6.626 \\times 10^{-24}}{4.14 \\times 10^{-21}} \\approx 1.600 \\times 10^{-3}$$\n2. The emission rate ratio is:\n$$\\frac{R_{\\text{sp}}}{R_{\\text{st}}} = e^{h\\nu/(k_B T)} - 1 \\approx \\frac{h\\nu}{k_B T} = 1.60 \\times 10^{-3}$$\nThus, at microwave frequencies and room temperature, stimulated emission dominates spontaneous emission even in thermal equilibrium."
    },
    {
      id: "phys-u1-s4-q9",
      level: "hard",
      marks: "6M",
      q: "A He-Ne laser emits a $5.0\\text{ mW}$ continuous beam at $\\lambda = 632.8\\text{ nm}$. Calculate: (a) the number of photons emitted per second, and (b) the Einstein ratio $A_{21}/B_{21}$ at this wavelength.",
      ans: "(a) **Photons per second ($N/t$):**\nEnergy per photon $E = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{632.8 \\times 10^{-9}} \\approx 3.1413 \\times 10^{-19}\\text{ J}$.\n$$\\frac{N}{t} = \\frac{P}{E} = \\frac{5.0 \\times 10^{-3}}{3.1413 \\times 10^{-19}} \\approx 1.592 \\times 10^{16}\\text{ photons/s}$$\n(b) **Einstein ratio $A_{21}/B_{21}$:**\nFrequency $\\nu = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^8}{632.8 \\times 10^{-9}} \\approx 4.741 \\times 10^{14}\\text{ Hz}$.\n$$\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3} = \\frac{8\\pi (6.626 \\times 10^{-34})(4.741 \\times 10^{14})^3}{(3.0 \\times 10^8)^3} \\approx \\frac{1.774 \\times 10^{-15}}{2.7 \\times 10^{25}} \\approx 6.57 \\times 10^{-14}\\text{ J}\\cdot\\text{s/m}^3$$"
    },
    {
      id: "phys-u1-s4-q10",
      level: "hard",
      marks: "6M",
      q: "For a laser transition at $\\lambda = 1.06\\text{ }\\mu\\text{m}$ (Nd:YAG), find the temperature $T$ at which the thermal population ratio $N_2 / N_1 = 0.01$. ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3.0 \\times 10^8\\text{ m/s}$, $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$.)",
      ans: "1. Photon energy $\\Delta E = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{1.06 \\times 10^{-6}} \\approx 1.875 \\times 10^{-19}\\text{ J}$.\n2. By Maxwell-Boltzmann statistics, $\\frac{N_2}{N_1} = e^{-\\Delta E/(k_B T)} = 0.01 \\implies \\frac{\\Delta E}{k_B T} = \\ln(100) \\approx 4.6052$.\n3. Solve for $T$:\n$$T = \\frac{\\Delta E}{k_B \\ln(100)} = \\frac{1.875 \\times 10^{-19}}{1.38 \\times 10^{-23} \\times 4.6052} \\approx 2950\\text{ K}$$"
    }
  ],
  "phys-u2-s1": [
    {
      id: "phys-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Write the differential form of Gauss's law in electrostatics and magnetostatics, and state the physical meaning of $\\nabla \\cdot \\vec{B} = 0$.",
      ans: "Electrostatics: $\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}$. Magnetostatics: $\\nabla \\cdot \\vec{B} = 0$.\nThe equation $\\nabla \\cdot \\vec{B} = 0$ signifies that isolated magnetic monopoles do not exist and magnetic field lines always form closed continuous loops."
    },
    {
      id: "phys-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Why can an electrostatic field $\\vec{E}$ be expressed as the negative gradient of a scalar potential $V$ ($\\vec{E} = -\\nabla V$)?",
      ans: "Because an electrostatic field is conservative, its curl is identically zero ($\\nabla \\times \\vec{E} = 0$). By the vector calculus identity $\\nabla \\times (-\\nabla V) \\equiv 0$, any curl-free vector field can be expressed as the negative gradient of a scalar potential $V$."
    },
    {
      id: "phys-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Given $V(x,y,z) = 2x + 3y^2 - 4z\\text{ V}$, find the electric field $\\vec{E}$ at $(1, 1, 2)$.",
      ans: "$$\\vec{E} = -\\nabla V = -\\left(2\\hat{i} + 6y\\hat{j} - 4\\hat{k}\\right)$$\nAt $(1, 1, 2)$:\n$$\\vec{E}(1,1,2) = -2\\hat{i} - 6\\hat{j} + 4\\hat{k}\\text{ V/m}$$"
    },
    {
      id: "phys-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "State Poisson's equation and Laplace's equation in electrostatics.",
      ans: "Poisson's equation is $\\nabla^2 V = -\\frac{\\rho}{\\varepsilon_0}$, where $\\rho$ is the volume charge density. In a charge-free region ($\\rho = 0$), it reduces to Laplace's equation: $\\nabla^2 V = 0$."
    },
    {
      id: "phys-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Derive $\\nabla^2 \\vec{A} = -\\mu_0 \\vec{J}$ for the magnetic vector potential $\\vec{A}$ under the Coulomb gauge condition.",
      ans: "1. Since $\\nabla \\cdot \\vec{B} = 0$, we define the magnetic vector potential $\\vec{A}$ such that $\\vec{B} = \\nabla \\times \\vec{A}$.\n2. Substitute into static Ampere's law $\\nabla \\times \\vec{B} = \\mu_0 \\vec{J}$:\n$$\\nabla \\times (\\nabla \\times \\vec{A}) = \\mu_0 \\vec{J}$$\n3. Using the vector identity $\\nabla \\times (\\nabla \\times \\vec{A}) = \\nabla(\\nabla \\cdot \\vec{A}) - \\nabla^2 \\vec{A}$:\n$$\\nabla(\\nabla \\cdot \\vec{A}) - \\nabla^2 \\vec{A} = \\mu_0 \\vec{J}$$\n4. Imposing the Coulomb gauge condition $\\nabla \\cdot \\vec{A} = 0$ yields $\\nabla^2 \\vec{A} = -\\mu_0 \\vec{J}$."
    },
    {
      id: "phys-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Check whether the potential $V(x,y,z) = x^2 - y^2 + 2z$ satisfies Laplace's equation, and if $\\vec{E} = -\\nabla V$, verify that $\\nabla \\times \\vec{E} = 0$.",
      ans: "1. Compute the Laplacian:\n$$\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 2 - 2 + 0 = 0$$\nHence $V$ satisfies Laplace's equation (charge-free region).\n2. $\\vec{E} = -\\nabla V = -2x\\hat{i} + 2y\\hat{j} - 2\\hat{k}$.\n3. Taking curl: $(\\nabla \\times \\vec{E})_x = \\partial_y(-2) - \\partial_z(2y) = 0$, $(\\nabla \\times \\vec{E})_y = \\partial_z(-2x) - \\partial_x(-2) = 0$, $(\\nabla \\times \\vec{E})_z = \\partial_x(2y) - \\partial_y(-2x) = 0$. Thus $\\nabla \\times \\vec{E} = 0$."
    },
    {
      id: "phys-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "A magnetic vector potential is given by $\\vec{A} = (x^2 y)\\hat{i} + (y^2 z)\\hat{j} + (z^2 x)\\hat{k}\\text{ Wb/m}$. Find $\\vec{B}$ at $(1, 2, 1)$.",
      ans: "Using $\\vec{B} = \\nabla \\times \\vec{A}$:\n- $B_x = \\frac{\\partial A_z}{\\partial y} - \\frac{\\partial A_y}{\\partial z} = 0 - y^2 = -y^2$\n- $B_y = \\frac{\\partial A_x}{\\partial z} - \\frac{\\partial A_z}{\\partial x} = 0 - z^2 = -z^2$\n- $B_z = \\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y} = 0 - x^2 = -x^2$\nAt $(1, 2, 1)$:\n$$\\vec{B}(1,2,1) = -(2)^2\\hat{i} - (1)^2\\hat{j} - (1)^2\\hat{k} = -4\\hat{i} - \\hat{j} - \\hat{k}\\text{ T}$$"
    },
    {
      id: "phys-u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "In a region of space, the electric field is $\\vec{E} = 4x\\hat{i} - 2y\\hat{j} + 3z\\hat{k}\\text{ V/m}$. Determine the volume charge density $\\rho$ in this region.",
      ans: "By Gauss's law in differential form, $\\rho = \\varepsilon_0 (\\nabla \\cdot \\vec{E})$.\n1. Compute the divergence:\n$$\\nabla \\cdot \\vec{E} = \\frac{\\partial (4x)}{\\partial x} + \\frac{\\partial (-2y)}{\\partial y} + \\frac{\\partial (3z)}{\\partial z} = 4 - 2 + 3 = 5\\text{ V/m}^2$$\n2. Multiply by $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ F/m}$:\n$$\\rho = 5 \\times 8.854 \\times 10^{-12} = 4.427 \\times 10^{-11}\\text{ C/m}^3$$"
    },
    {
      id: "phys-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Solve 1D Laplace's equation $\\frac{d^2 V}{dx^2} = 0$ for two parallel plates at $x = 0$ ($V = 20\\text{ V}$) and $x = 0.05\\text{ m}$ ($V = 120\\text{ V}$). Find $V(x)$, $\\vec{E}(x)$, and the surface charge density $\\sigma$ on the plate at $x = 0.05\\text{ m}$.",
      ans: "1. Integrating $\\frac{d^2 V}{dx^2} = 0$ twice gives $V(x) = C_1 x + C_2$.\n2. At $x = 0$, $V(0) = 20 \\implies C_2 = 20$. At $x = 0.05$, $0.05 C_1 + 20 = 120 \\implies C_1 = 2000\\text{ V/m}$. Thus $V(x) = 2000x + 20\\text{ V}$.\n3. Electric field: $\\vec{E} = -\\frac{dV}{dx}\\hat{i} = -2000\\hat{i}\\text{ V/m}$.\n4. Since $\\vec{E}$ points in the $-x$ direction (toward the lower-potential plate), the plate at $x = 0.05\\text{ m}$ has positive surface charge density $\\sigma = \\varepsilon_0 E = 8.854 \\times 10^{-12} \\times 2000 = 1.771 \\times 10^{-8}\\text{ C/m}^2$."
    },
    {
      id: "phys-u2-s1-q10",
      level: "hard",
      marks: "6M",
      q: "A solid non-conducting sphere of radius $R$ has a uniform volume charge density $\\rho_0$. Using Gauss's law in differential or integral form, find $\\vec{E}(r)$ for both $r < R$ and $r > R$, and verify $\\nabla \\cdot \\vec{E} = \\rho_0 / \\varepsilon_0$ inside the sphere.",
      ans: "1. **Inside ($r < R$):** Enclosed charge $Q_{\\text{enc}} = \\frac{4}{3}\\pi r^3 \\rho_0$. By Gauss's law, $E(4\\pi r^2) = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\implies \\vec{E}(r) = \\frac{\\rho_0}{3\\varepsilon_0}\\vec{r}$.\n2. **Outside ($r > R$):** $Q_{\\text{enc}} = \\frac{4}{3}\\pi R^3 \\rho_0 \\implies \\vec{E}(r) = \\frac{\\rho_0 R^3}{3\\varepsilon_0 r^2}\\hat{r}$.\n3. **Divergence check inside ($r < R$):** Since $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ and $\\nabla \\cdot \\vec{r} = 3$,\n$$\\nabla \\cdot \\vec{E} = \\frac{\\rho_0}{3\\varepsilon_0}(\\nabla \\cdot \\vec{r}) = \\frac{\\rho_0}{3\\varepsilon_0}(3) = \\frac{\\rho_0}{\\varepsilon_0}$$"
    }
  ],
  "phys-u2-s2": [
    {
      id: "phys-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Write the equation of continuity for electric charge and state its physical meaning.",
      ans: "The equation of continuity is $\\nabla \\cdot \\vec{J} + \\frac{\\partial \\rho}{\\partial t} = 0$. It expresses the fundamental law of **conservation of electric charge**: any net current flowing out of a closed volume must equal the rate of decrease of charge inside that volume."
    },
    {
      id: "phys-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Define Maxwell's displacement current density $\\vec{J}_d$ and write its formula in vacuum and in a linear dielectric.",
      ans: "Displacement current density is the effective current density associated with a time-varying electric field:\n$$\\vec{J}_d = \\frac{\\partial \\vec{D}}{\\partial t} = \\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t} \\quad \\text{(in vacuum)}, \\qquad \\vec{J}_d = \\varepsilon \\frac{\\partial \\vec{E}}{\\partial t} \\quad \\text{(in a linear dielectric)}$$"
    },
    {
      id: "phys-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Write all four Maxwell's equations in differential form.",
      ans: "1. Gauss's Law (E): $\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}$\n2. Gauss's Law (B): $\\nabla \\cdot \\vec{B} = 0$\n3. Faraday's Law: $\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$\n4. Ampere-Maxwell Law: $\\nabla \\times \\vec{B} = \\mu_0 \\vec{J} + \\mu_0\\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}$"
    },
    {
      id: "phys-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "A parallel-plate capacitor of area $A = 0.05\\text{ m}^2$ experiences a uniform rate of change of electric field $\\frac{dE}{dt} = 2.0 \\times 10^{11}\\text{ V/(m}\\cdot\\text{s)}$. Find the displacement current $I_d$.",
      ans: "$$I_d = \\varepsilon_0 A \\frac{dE}{dt} = (8.854 \\times 10^{-12})(0.05)(2.0 \\times 10^{11}) = 0.08854\\text{ A} = 88.54\\text{ mA}$$"
    },
    {
      id: "phys-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the inconsistency in static Ampere's circuital law and show how Maxwell resolved it using the continuity equation.",
      ans: "1. Taking the divergence of static Ampere's law $\\nabla \\times \\vec{B} = \\mu_0 \\vec{J}$ gives $\\nabla \\cdot (\\nabla \\times \\vec{B}) = \\mu_0 (\\nabla \\cdot \\vec{J}) \\implies \\nabla \\cdot \\vec{J} = 0$ (since divergence of any curl is identically zero).\n2. This contradicts the continuity equation $\\nabla \\cdot \\vec{J} = -\\frac{\\partial \\rho}{\\partial t}$ whenever charge density changes with time (e.g., charging a capacitor).\n3. Using Gauss's law $\\rho = \\varepsilon_0 \\nabla \\cdot \\vec{E}$, Maxwell rewrote the continuity equation as:\n$$\\nabla \\cdot \\left(\\vec{J} + \\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}\\right) = 0$$\n4. Replacing $\\vec{J}$ by $\\vec{J} + \\vec{J}_d$ yields the consistent Ampere-Maxwell law: $\\nabla \\times \\vec{B} = \\mu_0 \\vec{J} + \\mu_0\\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}$."
    },
    {
      id: "phys-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Write Maxwell's four equations in integral form and state the physical significance of each.",
      ans: "1. $\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$: Net electric flux equals enclosed charge divided by $\\varepsilon_0$.\n2. $\\oint_S \\vec{B}\\cdot d\\vec{A} = 0$: Net magnetic flux through any closed surface is zero (no monopoles).\n3. $\\oint_C \\vec{E}\\cdot d\\vec{l} = -\\frac{d}{dt}\\int_S \\vec{B}\\cdot d\\vec{A}$: Time-varying magnetic flux induces an electromotive force (circular $\\vec{E}$).\n4. $\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_c + \\mu_0\\varepsilon_0\\frac{d}{dt}\\int_S \\vec{E}\\cdot d\\vec{A}$: Both conduction current and time-varying electric flux produce a circulating magnetic field."
    },
    {
      id: "phys-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "A parallel-plate capacitor with capacitance $C = 2.0\\text{ }\\mu\\text{F}$ is connected to a voltage $V(t) = 100 \\sin(1000 t)\\text{ V}$. Find the peak displacement current inside the capacitor.",
      ans: "1. Instantaneous conduction current charging the capacitor equals the displacement current inside:\n$$I_d(t) = I_c(t) = C\\frac{dV}{dt} = (2.0 \\times 10^{-6}) \\cdot 100 \\cdot 1000 \\cos(1000t) = 0.2\\cos(1000t)\\text{ A}$$\n2. Peak displacement current $I_{d,\\max} = 0.2\\text{ A}$."
    },
    {
      id: "phys-u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "A circular parallel-plate capacitor of radius $R = 0.08\\text{ m}$ carries a charging current $I_c = 4.0\\text{ A}$. Calculate the magnetic field $B$ between the plates at radial distance $r = 0.04\\text{ m}$ from the axis.",
      ans: "1. Total displacement current $I_d = I_c = 4.0\\text{ A}$.\n2. Enclosed displacement current within radius $r = 0.04\\text{ m}$:\n$$I_{d,\\text{enc}} = I_d \\left(\\frac{r}{R}\\right)^2 = 4.0 \\left(\\frac{0.04}{0.08}\\right)^2 = 1.0\\text{ A}$$\n3. By the integral Ampere-Maxwell law:\n$$B(2\\pi r) = \\mu_0 I_{d,\\text{enc}} \\implies B = \\frac{4\\pi \\times 10^{-7} \\times 1.0}{2\\pi \\times 0.04} = 5.0 \\times 10^{-6}\\text{ T} = 5.0\\text{ }\\mu\\text{T}$$"
    },
    {
      id: "phys-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Seawater has $\\sigma = 4.0\\text{ S/m}$ and $\\varepsilon_r = 81$. At what frequency $f$ does the amplitude of the conduction current density equal the amplitude of the displacement current density?",
      ans: "For a harmonic field $E = E_0 e^{i\\omega t}$, $J_{c,\\max} = \\sigma E_0$ and $J_{d,\\max} = \\omega \\varepsilon E_0 = 2\\pi f \\varepsilon_r \\varepsilon_0 E_0$.\nSetting $J_{c,\\max} = J_{d,\\max}$:\n$$\\sigma = 2\\pi f \\varepsilon_r \\varepsilon_0 \\implies f = \\frac{\\sigma}{2\\pi \\varepsilon_r \\varepsilon_0}$$\nSubstitute $\\sigma = 4.0\\text{ S/m}$, $\\varepsilon_r = 81$, $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ F/m}$:\n$$f = \\frac{4.0}{2\\pi \\times 81 \\times 8.854 \\times 10^{-12}} = \\frac{4.0}{4.506 \\times 10^{-9}} \\approx 8.88 \\times 10^8\\text{ Hz} = 888\\text{ MHz}$$"
    },
    {
      id: "phys-u2-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Show that Faraday's law ($\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$) is automatically consistent with Gauss's law for magnetism ($\\nabla \\cdot \\vec{B} = 0$) over all time.",
      ans: "Take the divergence of Faraday's law:\n$$\\nabla \\cdot (\\nabla \\times \\vec{E}) = -\\nabla \\cdot \\left(\\frac{\\partial \\vec{B}}{\\partial t}\\right) = -\\frac{\\partial}{\\partial t}(\\nabla \\cdot \\vec{B})$$\nSince the divergence of any curl is identically zero ($\\nabla \\cdot (\\nabla \\times \\vec{E}) \\equiv 0$):\n$$\\frac{\\partial}{\\partial t}(\\nabla \\cdot \\vec{B}) = 0$$\nThis proves $\\nabla \\cdot \\vec{B}$ is constant in time. Since $\\nabla \\cdot \\vec{B} = 0$ initially (no magnetic monopoles), it remains zero at all future times."
    }
  ],
  "phys-u2-s3": [
    {
      id: "phys-u2-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Write the formula for the speed of electromagnetic waves in free space in terms of $\\mu_0$ and $\\varepsilon_0$.",
      ans: "The speed of electromagnetic waves in free space is:\n$$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 2.998 \\times 10^8\\text{ m/s}$$"
    },
    {
      id: "phys-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What is the intrinsic impedance $Z_0$ of free space? Calculate its numerical value.",
      ans: "The intrinsic impedance of free space is the ratio $Z_0 = \\frac{E_0}{H_0} = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$.\nSubstituting $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H/m}$ and $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ F/m}$:\n$$Z_0 = \\sqrt{\\frac{4\\pi \\times 10^{-7}}{8.854 \\times 10^{-12}}} \\approx 376.73\\ \\Omega \\approx 377\\ \\Omega$$"
    },
    {
      id: "phys-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "An electromagnetic wave in vacuum has magnetic flux density amplitude $B_0 = 2.0 \\times 10^{-7}\\text{ T}$. Find the electric field amplitude $E_0$.",
      ans: "Using $E_0 = c B_0$ with $c = 3.0 \\times 10^8\\text{ m/s}$:\n$$E_0 = (3.0 \\times 10^8)(2.0 \\times 10^{-7}) = 60\\text{ V/m}$$"
    },
    {
      id: "phys-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "State the directional relationship between $\\vec{E}$, $\\vec{B}$, and the propagation wavevector $\\vec{k}$ for a plane EM wave in free space.",
      ans: "A plane EM wave is strictly transverse: $\\vec{k} \\cdot \\vec{E} = 0$ and $\\vec{k} \\cdot \\vec{B} = 0$. Moreover, $\\vec{E}$, $\\vec{B}$, and $\\vec{k}$ form a mutually orthogonal right-handed triad such that $\\vec{E} \\times \\vec{B}$ points in the direction of propagation $\\hat{k}$."
    },
    {
      id: "phys-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the 3D electromagnetic wave equation $\\nabla^2 \\vec{E} = \\mu_0\\varepsilon_0 \\frac{\\partial^2 \\vec{E}}{\\partial t^2}$ in free space starting from Maxwell's equations.",
      ans: "In source-free vacuum ($\\rho = 0, \\vec{J} = 0$), Maxwell's equations are: (1) $\\nabla \\cdot \\vec{E} = 0$, (2) $\\nabla \\cdot \\vec{B} = 0$, (3) $\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$, (4) $\\nabla \\times \\vec{B} = \\mu_0\\varepsilon_0\\frac{\\partial \\vec{E}}{\\partial t}$.\nTake the curl of Faraday's law (3):\n$$\\nabla \\times (\\nabla \\times \\vec{E}) = -\\frac{\\partial}{\\partial t}(\\nabla \\times \\vec{B})$$\nApply $\\nabla \\times (\\nabla \\times \\vec{E}) = \\nabla(\\nabla \\cdot \\vec{E}) - \\nabla^2 \\vec{E}$ and substitute (1) and (4):\n$$0 - \\nabla^2 \\vec{E} = -\\frac{\\partial}{\\partial t}\\left(\\mu_0\\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}\\right) \\implies \\nabla^2 \\vec{E} = \\mu_0\\varepsilon_0 \\frac{\\partial^2 \\vec{E}}{\\partial t^2}$$"
    },
    {
      id: "phys-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Prove that plane electromagnetic waves in free space are transverse using Gauss's laws ($\\nabla \\cdot \\vec{E} = 0$, $\\nabla \\cdot \\vec{B} = 0$).",
      ans: "Assume a plane wave of the form $\\vec{E}(\\vec{r}, t) = \\vec{E}_0 e^{i(\\vec{k}\\cdot\\vec{r} - \\omega t)}$ and $\\vec{B}(\\vec{r}, t) = \\vec{B}_0 e^{i(\\vec{k}\\cdot\\vec{r} - \\omega t)}$.\nSince $\\nabla \\to i\\vec{k}$ for plane waves:\n1. $\\nabla \\cdot \\vec{E} = 0 \\implies i\\vec{k} \\cdot \\vec{E}_0 = 0 \\implies \\vec{k} \\cdot \\vec{E}_0 = 0$.\n2. $\\nabla \\cdot \\vec{B} = 0 \\implies i\\vec{k} \\cdot \\vec{B}_0 = 0 \\implies \\vec{k} \\cdot \\vec{B}_0 = 0$.\nThus both $\\vec{E}$ and $\\vec{B}$ have zero component along $\\vec{k}$, proving the wave is purely transverse."
    },
    {
      id: "phys-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "A plane EM wave in free space has $\\vec{B}(x,t) = 3.0 \\times 10^{-8} \\sin(1.5 \\times 10^9 t - kx)\\hat{k}\\text{ T}$. Determine the wavenumber $k$, wavelength $\\lambda$, and the vector expression for $\\vec{E}(x,t)$.",
      ans: "1. Here $\\omega = 1.5 \\times 10^9\\text{ rad/s}$, so:\n$$k = \\frac{\\omega}{c} = \\frac{1.5 \\times 10^9}{3.0 \\times 10^8} = 5.0\\text{ rad/m}, \\qquad \\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{5.0} \\approx 1.257\\text{ m}$$\n2. $E_0 = c B_0 = (3.0 \\times 10^8)(3.0 \\times 10^{-8}) = 9.0\\text{ V/m}$.\n3. Propagation is along $+\\hat{i}$ and $\\vec{B}$ is along $+\\hat{k}$. Since $\\hat{E} \\times \\hat{k} = \\hat{i}$, $\\vec{E}$ must point along $-\\hat{j}$.\n$$\\vec{E}(x,t) = -9.0\\sin(1.5 \\times 10^9 t - 5.0 x)\\hat{j}\\text{ V/m}$$"
    },
    {
      id: "phys-u2-s3-q8",
      level: "medium",
      marks: "4M",
      q: "An EM wave travels in a non-magnetic dielectric medium ($\\mu = \\mu_0$) at speed $v = 2.4 \\times 10^8\\text{ m/s}$. Find the relative permittivity $\\varepsilon_r$ and the refractive index $n$ of the medium.",
      ans: "1. Refractive index $n = \\frac{c}{v} = \\frac{3.0 \\times 10^8}{2.4 \\times 10^8} = 1.25$.\n2. For a non-magnetic medium, $n = \\sqrt{\\varepsilon_r} \\implies \\varepsilon_r = n^2 = (1.25)^2 = 1.5625$."
    },
    {
      id: "phys-u2-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Show that in a plane electromagnetic wave in free space, the time-averaged electric energy density $\\langle u_E \\rangle$ equals the time-averaged magnetic energy density $\\langle u_B \\rangle$, and express the total energy density in terms of $E_0$.",
      ans: "1. Instantaneous electric energy density: $u_E = \\frac{1}{2}\\varepsilon_0 E^2$, magnetic energy density: $u_B = \\frac{B^2}{2\\mu_0}$.\n2. Since $B = E/c$ and $c^2 = 1/(\\mu_0\\varepsilon_0)$:\n$$u_B = \\frac{E^2}{2\\mu_0 c^2} = \\frac{\\mu_0\\varepsilon_0 E^2}{2\\mu_0} = \\frac{1}{2}\\varepsilon_0 E^2 = u_E$$\n3. Taking the time average over one cycle ($\\langle \\cos^2(\\omega t - kz)\\rangle = \\frac{1}{2}$):\n$$\\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2$$\n4. Total time-averaged energy density: $\\langle u_{\\text{EM}} \\rangle = \\langle u_E \\rangle + \\langle u_B \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2$."
    },
    {
      id: "phys-u2-s3-q10",
      level: "hard",
      marks: "6M",
      q: "A lossless non-magnetic dielectric has $\\varepsilon_r = 4.0$. A plane wave at $f = 300\\text{ MHz}$ propagates through it with $H_0 = 0.20\\text{ A/m}$. Calculate: (a) wavelength $\\lambda$ in the medium, (b) intrinsic impedance $Z$, and (c) electric field amplitude $E_0$.",
      ans: "(a) Wave speed $v = \\frac{c}{\\sqrt{\\varepsilon_r}} = \\frac{3.0 \\times 10^8}{2} = 1.5 \\times 10^8\\text{ m/s}$.\n$$\\lambda = \\frac{v}{f} = \\frac{1.5 \\times 10^8}{300 \\times 10^6} = 0.50\\text{ m}$$\n(b) Intrinsic impedance $Z = \\frac{Z_0}{\\sqrt{\\varepsilon_r}} = \\frac{376.73}{2} \\approx 188.37\\ \\Omega$.\n(c) Electric field amplitude $E_0 = Z H_0 = 188.37 \\times 0.20 \\approx 37.67\\text{ V/m}$."
    }
  ],
  "phys-u2-s4": [
    {
      id: "phys-u2-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Define skin depth $\\delta$ for an electromagnetic wave entering a good conductor.",
      ans: "Skin depth $\\delta$ is the penetration depth into a conducting medium at which the amplitude of the electromagnetic wave decays to $1/e$ (approximately $36.8\\%$) of its value at the surface."
    },
    {
      id: "phys-u2-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Write the formula for skin depth $\\delta$ in a good conductor and state how $\\delta$ varies with frequency $f$ and conductivity $\\sigma$.",
      ans: "For a good conductor ($\\sigma \\gg \\omega\\varepsilon$):\n$$\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}$$\nSkin depth is inversely proportional to $\\sqrt{f}$ and inversely proportional to $\\sqrt{\\sigma}$ (higher frequency or higher conductivity leads to shallower penetration)."
    },
    {
      id: "phys-u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Define the Poynting vector $\\vec{S}$ and state its SI unit.",
      ans: "The Poynting vector is $\\vec{S} = \\vec{E} \\times \\vec{H}$, representing the instantaneous electromagnetic power flow per unit area (energy flux density) in the direction of wave propagation. Its SI unit is $\\text{W/m}^2$."
    },
    {
      id: "phys-u2-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Calculate the skin depth of aluminum ($\\sigma = 3.5 \\times 10^7\\text{ S/m}$, $\\mu = \\mu_0$) at $f = 50\\text{ Hz}$ (power-line frequency).",
      ans: "$$\\delta = \\frac{1}{\\sqrt{\\pi f \\mu_0 \\sigma}} = \\frac{1}{\\sqrt{\\pi (50)(4\\pi \\times 10^{-7})(3.5 \\times 10^7)}} = \\frac{1}{\\sqrt{6908.7}} \\approx \\frac{1}{83.12} \\approx 0.0120\\text{ m} = 12.0\\text{ mm}$$"
    },
    {
      id: "phys-u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the attenuation constant $\\alpha = \\sqrt{\\pi f \\mu \\sigma}$ and skin depth $\\delta = 1/\\alpha$ for a good conductor.",
      ans: "In a conducting medium ($\\vec{J} = \\sigma\\vec{E}$), the wave equation is $\\nabla^2 \\vec{E} = \\mu\\sigma\\frac{\\partial\\vec{E}}{\\partial t} + \\mu\\varepsilon\\frac{\\partial^2\\vec{E}}{\\partial t^2}$.\n1. For $E(z,t) = E_0 e^{i(\\omega t - \\gamma z)}$, we get $\\gamma^2 = \\omega^2 \\mu\\varepsilon - i\\omega\\mu\\sigma$.\n2. For a good conductor ($\\sigma \\gg \\omega\\varepsilon$), $\\gamma^2 \\approx -i\\omega\\mu\\sigma \\implies \\gamma = \\sqrt{\\omega\\mu\\sigma}\\,e^{-i\\pi/4} = \\sqrt{\\frac{\\omega\\mu\\sigma}{2}} - i\\sqrt{\\frac{\\omega\\mu\\sigma}{2}}$.\n3. Writing $\\gamma = \\beta - i\\alpha$ (so $e^{-i\\gamma z} = e^{-\\alpha z}e^{-i\\beta z}$), the attenuation constant is $\\alpha = \\sqrt{\\frac{\\omega\\mu\\sigma}{2}} = \\sqrt{\\pi f\\mu\\sigma}$.\n4. Skin depth is $\\delta = \\frac{1}{\\alpha} = \\frac{1}{\\sqrt{\\pi f\\mu\\sigma}}$."
    },
    {
      id: "phys-u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Explain Poynting's theorem and the physical meaning of each term in its integral form.",
      ans: "Poynting's theorem in integral form is:\n$$-\\oint_S (\\vec{E} \\times \\vec{H}) \\cdot d\\vec{A} = \\frac{\\partial}{\\partial t} \\int_V \\left(\\frac{1}{2}\\varepsilon E^2 + \\frac{1}{2}\\mu H^2\\right) dV + \\int_V (\\vec{J} \\cdot \\vec{E}) dV$$\n- **Left-hand side:** Net electromagnetic power flowing inward across closed surface $S$.\n- **First RHS term:** Rate of increase of stored electric and magnetic energy inside volume $V$.\n- **Second RHS term:** Rate of Ohmic Joule heat dissipation inside volume $V$."
    },
    {
      id: "phys-u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Sunlight reaches Earth with an average intensity (Poynting flux) of $\\langle S \\rangle = 1360\\text{ W/m}^2$. Calculate the peak electric field $E_0$ and peak magnetic field $B_0$ of sunlight at Earth.",
      ans: "1. Using $\\langle S \\rangle = \\frac{E_0^2}{2 Z_0}$ with $Z_0 = 376.73\\ \\Omega$:\n$$E_0 = \\sqrt{2 Z_0 \\langle S \\rangle} = \\sqrt{2 \\times 376.73 \\times 1360} = \\sqrt{1.0247 \\times 10^6} \\approx 1012.3\\text{ V/m}$$\n2. Peak magnetic field:\n$$B_0 = \\frac{E_0}{c} = \\frac{1012.3}{3.0 \\times 10^8} \\approx 3.374 \\times 10^{-6}\\text{ T} = 3.37\\text{ }\\mu\\text{T}$$"
    },
    {
      id: "phys-u2-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Why does radio-frequency communication fail underwater (RF blackout)? Support your answer with a calculation for seawater ($\\sigma = 4.0\\text{ S/m}$, $\\mu = \\mu_0$) at $f = 1.0\\text{ MHz}$.",
      ans: "At RF frequencies, seawater behaves as a good conductor, causing rapid exponential attenuation $E(z) = E_0 e^{-z/\\delta}$.\nFor $f = 1.0 \\times 10^6\\text{ Hz}$ and $\\sigma = 4.0\\text{ S/m}$:\n$$\\delta = \\frac{1}{\\sqrt{\\pi (10^6)(4\\pi \\times 10^{-7})(4.0)}} = \\frac{1}{\\sqrt{16\\pi^2 \\times 10^{-1}}} = \\frac{1}{4\\pi\\sqrt{0.1}} \\approx 0.252\\text{ m}$$\nThe wave amplitude drops to $36.8\\%$ within just $25\\text{ cm}$, preventing deep underwater RF reception."
    },
    {
      id: "phys-u2-s4-q9",
      level: "hard",
      marks: "6M",
      q: "A $100\\text{ W}$ isotropic point light source radiates uniformly in all directions. At a distance $r = 2.0\\text{ m}$ from the source, calculate: (a) the average Poynting vector magnitude $\\langle S \\rangle$, and (b) the RMS electric field $E_{\\text{rms}}$ and RMS magnetic field $H_{\\text{rms}}$.",
      ans: "(a) At distance $r = 2.0\\text{ m}$, power is distributed over a sphere of area $4\\pi r^2$:\n$$\\langle S \\rangle = \\frac{P}{4\\pi r^2} = \\frac{100}{4\\pi (2.0)^2} = \\frac{100}{16\\pi} \\approx 1.989\\text{ W/m}^2$$\n(b) Since $\\langle S \\rangle = \\frac{E_{\\text{rms}}^2}{Z_0}$:\n$$E_{\\text{rms}} = \\sqrt{\\langle S \\rangle Z_0} = \\sqrt{1.989 \\times 376.73} \\approx \\sqrt{749.3} \\approx 27.37\\text{ V/m}$$\n$$H_{\\text{rms}} = \\frac{E_{\\text{rms}}}{Z_0} = \\frac{27.37}{376.73} \\approx 0.0727\\text{ A/m}$$"
    },
    {
      id: "phys-u2-s4-q10",
      level: "hard",
      marks: "6M",
      q: "A copper shield ($\\sigma = 5.8 \\times 10^7\\text{ S/m}$, $\\mu = \\mu_0$) is used to attenuate a $10\\text{ MHz}$ electromagnetic wave. What thickness $d$ of copper is required to reduce the wave's electric field amplitude to $1\\%$ of its incident surface value?",
      ans: "1. First calculate the skin depth $\\delta$ at $f = 10\\text{ MHz} = 10^7\\text{ Hz}$:\n$$\\delta = \\frac{1}{\\sqrt{\\pi (10^7)(4\\pi \\times 10^{-7})(5.8 \\times 10^7)}} = \\frac{1}{\\sqrt{4\\pi^2 \\times 5.8 \\times 10^7}} \\approx \\frac{1}{4.785 \\times 10^4} \\approx 2.090 \\times 10^{-5}\\text{ m} = 20.90\\text{ }\\mu\\text{m}$$\n2. Attenuation is $E(d) = E_0 e^{-d/\\delta} = 0.01 E_0 \\implies d/\\delta = \\ln(100) \\approx 4.6052$.\n3. Required thickness:\n$$d = 4.6052 \\times 20.90\\text{ }\\mu\\text{m} \\approx 96.25\\text{ }\\mu\\text{m}$$"
    }
  ],
  "phys-u3-s1": [
    {
      id: "phys-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Write the de Broglie wavelength formula for an electron accelerated from rest through a potential difference $V$ volts.",
      ans: "For a non-relativistic electron accelerated through potential $V$:\n$$\\lambda = \\frac{h}{\\sqrt{2m_e e V}} = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$$"
    },
    {
      id: "phys-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between phase velocity ($v_p$) and group velocity ($v_g$) of a matter wave.",
      ans: "1. **Phase Velocity ($v_p = \\omega/k$):** The speed at which individual monochromatic wave crests (surfaces of constant phase) propagate.\n2. **Group Velocity ($v_g = d\\omega/dk$):** The speed at which the composite wave packet envelope (carrying energy and momentum) propagates. For a matter wave, $v_g$ equals the classical particle velocity $v$."
    },
    {
      id: "phys-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State Heisenberg's uncertainty principle for position-momentum and energy-time.",
      ans: "It is impossible to simultaneously measure both position and momentum (or energy and time) with arbitrary precision:\n$$\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2} \\qquad \\text{and} \\qquad \\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}$$"
    },
    {
      id: "phys-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Calculate the de Broglie wavelength of an electron accelerated through a potential difference of $100\\text{ V}$.",
      ans: "$$\\lambda = \\frac{12.27}{\\sqrt{100}}\\text{ \\AA} = 1.227\\text{ \\AA} = 0.1227\\text{ nm}$$\n(This matches typical crystal lattice spacings, as confirmed by the Davisson-Germer experiment.)"
    },
    {
      id: "phys-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Prove that the group velocity $v_g$ of a non-relativistic de Broglie wave packet equals the particle velocity $v$.",
      ans: "For a non-relativistic free particle of mass $m$ and momentum $p = mv$, total energy is $E = \\frac{p^2}{2m}$.\n1. Using Planck-Einstein and de Broglie relations: $\\omega = \\frac{E}{\\hbar} = \\frac{p^2}{2m\\hbar}$ and $k = \\frac{p}{\\hbar} \\implies p = \\hbar k$.\n2. Express $\\omega$ as a function of $k$: $\\omega(k) = \\frac{\\hbar k^2}{2m}$.\n3. Differentiate with respect to $k$:\n$$v_g = \\frac{d\\omega}{dk} = \\frac{\\hbar k}{m} = \\frac{p}{m} = v$$"
    },
    {
      id: "phys-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Using Heisenberg's uncertainty principle, prove that free electrons cannot exist inside an atomic nucleus.",
      ans: "1. Typical nuclear diameter is $\\sim 10^{-14}\\text{ m}$, so an electron confined inside has position uncertainty $\\Delta x \\le 10^{-14}\\text{ m}$.\n2. Minimum momentum uncertainty:\n$$\\Delta p \\ge \\frac{\\hbar}{2\\Delta x} = \\frac{1.054 \\times 10^{-34}}{2 \\times 10^{-14}} = 5.27 \\times 10^{-21}\\text{ kg}\\cdot\\text{m/s}$$\n3. Relativistic kinetic energy $E \\approx pc$:\n$$E \\approx (5.27 \\times 10^{-21})(3.0 \\times 10^8) \\approx 1.58 \\times 10^{-12}\\text{ J} \\approx 9.9\\text{ MeV}$$\n(Using $\\Delta p \\ge \\hbar/\\Delta x$ gives $\\sim 20\\text{ MeV}$.)\n4. Experimentally, electrons emitted in $\\beta$-decay have energies of only $2\\text{ to }3\\text{ MeV}$. Therefore, free electrons cannot exist inside the nucleus."
    },
    {
      id: "phys-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Calculate the de Broglie wavelength of a thermal neutron at $T = 300\\text{ K}$. ($m_n = 1.675 \\times 10^{-27}\\text{ kg}$, $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$, $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$.)",
      ans: "1. Average kinetic energy of a thermal neutron is $E_k = \\frac{3}{2}k_B T$ (or $k_B T$ in some conventions; using $\\frac{3}{2}k_B T$):\n$$E_k = 1.5 \\times 1.38 \\times 10^{-23} \\times 300 = 6.21 \\times 10^{-21}\\text{ J}$$\n2. Wavelength $\\lambda = \\frac{h}{\\sqrt{2 m_n E_k}}$:\n$$\\lambda = \\frac{6.626 \\times 10^{-34}}{\\sqrt{2 \\times 1.675 \\times 10^{-27} \\times 6.21 \\times 10^{-21}}} = \\frac{6.626 \\times 10^{-34}}{4.561 \\times 10^{-24}} \\approx 1.453 \\times 10^{-10}\\text{ m} = 1.453\\text{ \\AA}$$"
    },
    {
      id: "phys-u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Derive the relation $v_p \\cdot v_g = c^2$ for a relativistic de Broglie wave.",
      ans: "For a relativistic particle of rest mass $m_0$, $E^2 = p^2 c^2 + m_0^2 c^4$.\n1. Phase velocity: $v_p = \\frac{\\omega}{k} = \\frac{E}{p}$.\n2. Differentiating $E^2 = p^2 c^2 + m_0^2 c^4$ with respect to $p$: $2E\\,dE = 2p c^2\\,dp \\implies \\frac{dE}{dp} = \\frac{p c^2}{E}$.\n3. Group velocity: $v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = \\frac{p c^2}{E}$.\n4. Multiplying $v_p$ and $v_g$:\n$$v_p \\cdot v_g = \\left(\\frac{E}{p}\\right)\\left(\\frac{p c^2}{E}\\right) = c^2$$"
    },
    {
      id: "phys-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "An excited atomic state has an average lifetime of $\\Delta t = 1.0 \\times 10^{-8}\\text{ s}$ before decaying to the ground state by emitting a photon of wavelength $\\lambda = 500\\text{ nm}$. Estimate the minimum uncertainty in frequency $\\Delta \\nu$ and the natural spectral linewidth $\\Delta \\lambda$.",
      ans: "1. From $\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}$ and $\\Delta E = h\\Delta\\nu$:\n$$\\Delta\\nu_{\\min} = \\frac{\\hbar}{2h\\Delta t} = \\frac{1}{4\\pi \\Delta t} = \\frac{1}{4\\pi \\times 10^{-8}} \\approx 7.958 \\times 10^6\\text{ Hz}$$\n2. Since $\\nu = c/\\lambda$, $|\\Delta\\nu| = \\frac{c}{\\lambda^2}|\\Delta\\lambda| \\implies \\Delta\\lambda = \\frac{\\lambda^2 \\Delta\\nu}{c}$:\n$$\\Delta\\lambda = \\frac{(500 \\times 10^{-9})^2 \\times 7.958 \\times 10^6}{3.0 \\times 10^8} = \\frac{2.5 \\times 10^{-13} \\times 7.958 \\times 10^6}{3.0 \\times 10^8} \\approx 6.63 \\times 10^{-15}\\text{ m} = 6.63 \\times 10^{-5}\\text{ \\AA}$$"
    },
    {
      id: "phys-u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "An electron and a proton are both accelerated from rest through the same potential difference $V$. Which has the larger de Broglie wavelength, and what is the ratio $\\lambda_e / \\lambda_p$? ($m_p / m_e \\approx 1836$.)",
      ans: "For a particle of mass $m$ and charge $e$ accelerated through potential $V$, $E_k = eV$, so $\\lambda = \\frac{h}{\\sqrt{2meV}}$.\nSince $e$ and $V$ are identical for both particles, $\\lambda \\propto \\frac{1}{\\sqrt{m}}$.\n1. The lighter particle (**electron**) has the larger de Broglie wavelength.\n2. Ratio:\n$$\\frac{\\lambda_e}{\\lambda_p} = \\sqrt{\\frac{m_p}{m_e}} = \\sqrt{1836} \\approx 42.85$$"
    }
  ],
  "phys-u3-s2": [
    {
      id: "phys-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State Max Born's statistical interpretation of the wave function $\\psi(\\vec{r}, t)$.",
      ans: "Max Born postulated that while $\\psi(\\vec{r}, t)$ itself is a complex probability amplitude with no direct physical meaning, its squared modulus $|\\psi(\\vec{r}, t)|^2 = \\psi^* \\psi$ represents the **probability density** of finding the particle at position $\\vec{r}$ at time $t$, so $P(\\vec{r},t)\\,dV = |\\psi(\\vec{r},t)|^2 dV$."
    },
    {
      id: "phys-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "List the four conditions required for a wave function $\\psi$ to be physically acceptable (well-behaved).",
      ans: "1. $\\psi$ must be **finite** everywhere (cannot blow up to $\\infty$).\n2. $\\psi$ must be **single-valued** at every spatial point.\n3. $\\psi$ and its first spatial derivative $\\frac{\\partial\\psi}{\\partial x}$ must be **continuous** everywhere (except at infinite potential steps).\n4. $\\psi$ must be **square-integrable** (normalizable): $\\int_{-\\infty}^{+\\infty} |\\psi|^2 dV = 1$."
    },
    {
      id: "phys-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Write the quantum mechanical operators for (a) linear momentum $\\hat{p}_x$, (b) total energy $\\hat{E}$, and (c) the Hamiltonian $\\hat{H}$.",
      ans: "(a) Momentum operator: $\\hat{p}_x = -i\\hbar\\frac{\\partial}{\\partial x}$\n(b) Energy operator: $\\hat{E} = i\\hbar\\frac{\\partial}{\\partial t}$\n(c) Hamiltonian operator: $\\hat{H} = -\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\vec{r},t)$"
    },
    {
      id: "phys-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Why must a wave function $\\psi(x)$ be normalized such that $\\int_{-\\infty}^{+\\infty} |\\psi(x)|^2 dx = 1$?",
      ans: "Because $|\\psi(x)|^2 dx$ is the probability of finding the particle in the interval $[x, x+dx]$. Since the particle must exist somewhere in all of space with $100\\%$ certainty, the sum (integral) of probabilities over all space must equal $1$."
    },
    {
      id: "phys-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Normalize the wave function $\\psi(x) = A e^{-x^2 / (2a^2)}$ over $-\\infty < x < +\\infty$. (Given $\\int_{-\\infty}^{+\\infty} e^{-u^2} du = \\sqrt{\\pi}$.)",
      ans: "1. Apply $\\int_{-\\infty}^{+\\infty} |\\psi(x)|^2 dx = 1$:\n$$A^2 \\int_{-\\infty}^{+\\infty} e^{-x^2/a^2} dx = 1$$\n2. Substitute $u = x/a \\implies dx = a\\,du$:\n$$A^2 a \\int_{-\\infty}^{+\\infty} e^{-u^2} du = A^2 a \\sqrt{\\pi} = 1$$\n3. Solve for positive $A$:\n$$A = \\frac{1}{(a\\sqrt{\\pi})^{1/2}} = \\left(\\frac{1}{a^2\\pi}\\right)^{1/4}$$"
    },
    {
      id: "phys-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Find the normalization constant $A$ for $\\psi(x) = A x (L - x)$ on $0 \\le x \\le L$ (and $\\psi = 0$ elsewhere).",
      ans: "1. Set up the normalization integral:\n$$A^2 \\int_0^L x^2(L - x)^2 dx = A^2 \\int_0^L (L^2 x^2 - 2Lx^3 + x^4) dx = 1$$\n2. Integrate term by term:\n$$A^2 \\left[ \\frac{L^2 x^3}{3} - \\frac{2Lx^4}{4} + \\frac{x^5}{5} \\right]_0^L = A^2 L^5 \\left(\\frac{1}{3} - \\frac{1}{2} + \\frac{1}{5}\\right) = A^2 L^5 \\left(\\frac{10 - 15 + 6}{30}\\right) = \\frac{A^2 L^5}{30} = 1$$\n3. Solve for $A$: $A = \\sqrt{\\frac{30}{L^5}}$."
    },
    {
      id: "phys-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "A particle is described by $\\psi(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{\\pi x}{L}\\right)$ on $0 \\le x \\le L$. Calculate the expectation value of position $\\langle x \\rangle$ using symmetry or integration.",
      ans: "1. $\\langle x \\rangle = \\int_0^L x |\\psi(x)|^2 dx = \\frac{2}{L}\\int_0^L x \\sin^2\\left(\\frac{\\pi x}{L}\\right) dx$.\n2. Note that $|\\psi(x)|^2 = \\frac{2}{L}\\sin^2\\left(\\frac{\\pi x}{L}\\right)$ is symmetric about the midpoint $x = L/2$ ($|\\psi(L - x)|^2 = |\\psi(x)|^2$).\n3. By symmetry (or direct integration by parts), the average position is the midpoint:\n$$\\langle x \\rangle = \\frac{L}{2}$$"
    },
    {
      id: "phys-u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Explain why $\\psi_1(x) = e^{+x}$ on $(-\\infty, \\infty)$ and $\\psi_2(x) = \\tan(x)$ on $(0, \\pi)$ are unacceptable as physical wave functions.",
      ans: "1. $\\psi_1(x) = e^{+x}$ diverges to $+\\infty$ as $x \\to +\\infty$, violating both **finiteness** and **square-integrability** ($\\int_{-\\infty}^{\\infty} e^{2x}dx = \\infty$).\n2. $\\psi_2(x) = \\tan(x)$ diverges to $\\pm\\infty$ at $x = \\pi/2$ inside the domain $(0, \\pi)$, violating **finiteness** and **continuity**."
    },
    {
      id: "phys-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "For the normalized wave function $\\psi(x) = \\sqrt{2a}\\,e^{-ax}$ ($x \\ge 0$, $a > 0$), compute $\\langle x \\rangle$, $\\langle x^2 \\rangle$, and the position uncertainty $\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2}$.",
      ans: "Using $\\int_0^\\infty x^n e^{-kx} dx = \\frac{n!}{k^{n+1}}$ with $k = 2a$:\n1. $\\langle x \\rangle = 2a \\int_0^\\infty x e^{-2ax} dx = 2a \\cdot \\frac{1!}{(2a)^2} = \\frac{1}{2a}$.\n2. $\\langle x^2 \\rangle = 2a \\int_0^\\infty x^2 e^{-2ax} dx = 2a \\cdot \\frac{2!}{(2a)^3} = \\frac{4a}{8a^3} = \\frac{1}{2a^2}$.\n3. Position uncertainty:\n$$\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2} = \\sqrt{\\frac{1}{2a^2} - \\frac{1}{4a^2}} = \\sqrt{\\frac{1}{4a^2}} = \\frac{1}{2a}$$"
    },
    {
      id: "phys-u3-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Evaluate the commutator $[\\hat{x}, \\hat{p}_x]\\psi(x)$ for an arbitrary smooth wave function $\\psi(x)$, and state its physical implication.",
      ans: "By definition, $[\\hat{x}, \\hat{p}_x]\\psi = (\\hat{x}\\hat{p}_x - \\hat{p}_x\\hat{x})\\psi$:\n1. $\\hat{x}\\hat{p}_x\\psi = x\\left(-i\\hbar\\frac{d\\psi}{dx}\\right) = -i\\hbar x\\frac{d\\psi}{dx}$.\n2. $\\hat{p}_x\\hat{x}\\psi = -i\\hbar\\frac{d}{dx}(x\\psi) = -i\\hbar\\left(\\psi + x\\frac{d\\psi}{dx}\\right)$.\n3. Subtracting:\n$$[\\hat{x}, \\hat{p}_x]\\psi = -i\\hbar x\\frac{d\\psi}{dx} + i\\hbar\\psi + i\\hbar x\\frac{d\\psi}{dx} = i\\hbar\\psi$$\nHence $[\\hat{x}, \\hat{p}_x] = i\\hbar \\neq 0$. Because the operators do not commute, position and momentum are incompatible observables and cannot be simultaneously known with exact precision (Heisenberg uncertainty)."
    }
  ],
  "phys-u3-s3": [
    {
      id: "phys-u3-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Write the 1D Time-Dependent Schrödinger Equation (TDSE) for a particle of mass $m$ in a potential $V(x,t)$.",
      ans: "$$i\\hbar\\frac{\\partial \\psi(x,t)}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2 \\psi(x,t)}{\\partial x^2} + V(x,t)\\psi(x,t)$$"
    },
    {
      id: "phys-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Write the 1D Time-Independent Schrödinger Equation (TISE) and define all symbols.",
      ans: "$$\\frac{d^2\\phi(x)}{dx^2} + \\frac{2m}{\\hbar^2}[E - V(x)]\\phi(x) = 0$$\nwhere $\\phi(x)$ is the spatial wave function, $m$ is particle mass, $\\hbar = h/(2\\pi)$ is reduced Planck's constant, $E$ is total energy, and $V(x)$ is potential energy."
    },
    {
      id: "phys-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "What is a stationary state in quantum mechanics, and how does its probability density depend on time?",
      ans: "A stationary state is a separable solution $\\psi(x,t) = \\phi(x)e^{-iEt/\\hbar}$ of the TDSE with definite energy $E$. Its probability density is $|\\psi(x,t)|^2 = |\\phi(x)|^2 |e^{-iEt/\\hbar}|^2 = |\\phi(x)|^2$, which is completely **independent of time**."
    },
    {
      id: "phys-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "A free particle has wave function $\\psi(x,t) = A e^{i(kx - \\omega t)}$ with $k = 5.0 \\times 10^9\\text{ m}^{-1}$. Calculate its linear momentum $p$. ($\\hbar = 1.054 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$.)",
      ans: "$$p = \\hbar k = (1.054 \\times 10^{-34})(5.0 \\times 10^9) = 5.27 \\times 10^{-25}\\text{ kg}\\cdot\\text{m/s}$$"
    },
    {
      id: "phys-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the 1D Time-Dependent Schrödinger Equation (TDSE) starting from a free-particle plane wave $\\psi(x,t) = A e^{i(px - Et)/\\hbar}$.",
      ans: "1. Differentiate $\\psi$ with respect to $t$: $\\frac{\\partial \\psi}{\\partial t} = -\\frac{iE}{\\hbar}\\psi \\implies E\\psi = i\\hbar\\frac{\\partial\\psi}{\\partial t}$.\n2. Differentiate $\\psi$ twice with respect to $x$: $\\frac{\\partial^2\\psi}{\\partial x^2} = -\\frac{p^2}{\\hbar^2}\\psi \\implies p^2\\psi = -\\hbar^2\\frac{\\partial^2\\psi}{\\partial x^2}$.\n3. Multiply classical energy conservation $E = \\frac{p^2}{2m} + V(x,t)$ by $\\psi$ and substitute the operator expressions:\n$$i\\hbar\\frac{\\partial\\psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\psi}{\\partial x^2} + V(x,t)\\psi$$"
    },
    {
      id: "phys-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Derive the 1D Time-Independent Schrödinger Equation (TISE) from the TDSE using separation of variables.",
      ans: "Assume $V = V(x)$ is time-independent and substitute $\\psi(x,t) = \\phi(x)T(t)$ into the TDSE:\n$$i\\hbar\\phi(x)\\frac{dT}{dt} = T(t)\\left[-\\frac{\\hbar^2}{2m}\\frac{d^2\\phi}{dx^2} + V(x)\\phi(x)\\right]$$\nDivide both sides by $\\phi(x)T(t)$:\n$$\\frac{i\\hbar}{T(t)}\\frac{dT}{dt} = \\frac{1}{\\phi(x)}\\left[-\\frac{\\hbar^2}{2m}\\frac{d^2\\phi}{dx^2} + V(x)\\phi(x)\\right] = E$$\nSetting the spatial side equal to the separation constant $E$ gives:\n$$\\frac{d^2\\phi}{dx^2} + \\frac{2m}{\\hbar^2}[E - V(x)]\\phi = 0$$"
    },
    {
      id: "phys-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "For a particle in a constant potential $V(x) = V_0$ with $E < V_0$, write the 1D TISE and obtain its general real exponential solution.",
      ans: "1. TISE: $\\frac{d^2\\phi}{dx^2} - \\frac{2m(V_0 - E)}{\\hbar^2}\\phi = 0$.\n2. Define the real decay constant $\\alpha = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar} > 0$, so $\\frac{d^2\\phi}{dx^2} - \\alpha^2\\phi = 0$.\n3. General solution:\n$$\\phi(x) = C e^{\\alpha x} + D e^{-\\alpha x}$$\n(For a barrier extending to $x \\to +\\infty$, finiteness requires $C = 0$, leaving decaying wave $\\phi(x) = D e^{-\\alpha x}$.)"
    },
    {
      id: "phys-u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Verify that $\\phi(x) = A e^{-ax^2}$ ($a > 0$) is a solution of the 1D TISE for a harmonic oscillator potential $V(x) = \\frac{1}{2}m\\omega^2 x^2$ when $a = \\frac{m\\omega}{2\\hbar}$, and find the energy $E$.",
      ans: "1. $\\frac{d\\phi}{dx} = -2ax\\phi$, $\\frac{d^2\\phi}{dx^2} = (4a^2 x^2 - 2a)\\phi$.\n2. Substitute into $-\\frac{\\hbar^2}{2m}\\frac{d^2\\phi}{dx^2} + V(x)\\phi = E\\phi$:\n$$\\left[-\\frac{\\hbar^2}{2m}(4a^2 x^2 - 2a) + \\frac{1}{2}m\\omega^2 x^2\\right]\\phi = E\\phi$$\n3. With $a = \\frac{m\\omega}{2\\hbar}$, the $x^2$ coefficient is $-\\frac{2\\hbar^2}{m}\\left(\\frac{m^2\\omega^2}{4\\hbar^2}\\right) + \\frac{1}{2}m\\omega^2 = 0$.\n4. The constant term gives the ground-state energy:\n$$E = \\frac{\\hbar^2 a}{m} = \\frac{\\hbar^2}{m}\\left(\\frac{m\\omega}{2\\hbar}\\right) = \\frac{1}{2}\\hbar\\omega$$"
    },
    {
      id: "phys-u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Show that if $\\psi_1(x,t)$ and $\\psi_2(x,t)$ are two stationary states with distinct energies $E_1 \\neq E_2$, their linear superposition $\\Psi(x,t) = c_1\\psi_1(x,t) + c_2\\psi_2(x,t)$ is a valid solution of the TDSE, and show that $|\\Psi(x,t)|^2$ oscillates in time at the Bohr frequency $\\omega_{21} = (E_2 - E_1)/\\hbar$.",
      ans: "1. Since the TDSE operator $i\\hbar\\frac{\\partial}{\\partial t} - \\hat{H}$ is linear, any linear combination $\\Psi = c_1\\psi_1 + c_2\\psi_2$ satisfies the TDSE.\n2. Write $\\psi_j(x,t) = \\phi_j(x)e^{-iE_j t/\\hbar}$ (with real $\\phi_j, c_j$ for simplicity):\n$$|\\Psi(x,t)|^2 = c_1^2\\phi_1^2 + c_2^2\\phi_2^2 + c_1 c_2 \\phi_1\\phi_2\\left(e^{i(E_2 - E_1)t/\\hbar} + e^{-i(E_2 - E_1)t/\\hbar}\\right)$$\n$$|\\Psi(x,t)|^2 = c_1^2\\phi_1^2 + c_2^2\\phi_2^2 + 2c_1 c_2 \\phi_1(x)\\phi_2(x)\\cos\\left(\\frac{E_2 - E_1}{\\hbar}t\\right)$$\nThus the probability density oscillates at angular frequency $\\omega_{21} = \\frac{E_2 - E_1}{\\hbar}$."
    },
    {
      id: "phys-u3-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Using the TDSE and its complex conjugate, derive the 1D quantum probability continuity equation $\\frac{\\partial P}{\\partial t} + \\frac{\\partial J}{\\partial x} = 0$, where $P = |\\psi|^2$, and identify the probability current density $J$.",
      ans: "1. TDSE: $\\frac{\\partial\\psi}{\\partial t} = \\frac{i\\hbar}{2m}\\frac{\\partial^2\\psi}{\\partial x^2} - \\frac{i}{\\hbar}V\\psi$.\n2. Complex conjugate (for real $V$): $\\frac{\\partial\\psi^*}{\\partial t} = -\\frac{i\\hbar}{2m}\\frac{\\partial^2\\psi^*}{\\partial x^2} + \\frac{i}{\\hbar}V\\psi^*$.\n3. Compute $\\frac{\\partial P}{\\partial t} = \\psi^*\\frac{\\partial\\psi}{\\partial t} + \\psi\\frac{\\partial\\psi^*}{\\partial t}$:\n$$\\frac{\\partial P}{\\partial t} = \\frac{i\\hbar}{2m}\\left(\\psi^*\\frac{\\partial^2\\psi}{\\partial x^2} - \\psi\\frac{\\partial^2\\psi^*}{\\partial x^2}\\right) = -\\frac{\\partial}{\\partial x}\\left[\\frac{\\hbar}{2mi}\\left(\\psi^*\\frac{\\partial\\psi}{\\partial x} - \\psi\\frac{\\partial\\psi^*}{\\partial x}\\right)\\right]$$\n4. Comparing with $\\frac{\\partial P}{\\partial t} + \\frac{\\partial J}{\\partial x} = 0$, the probability current density is:\n$$J = \\frac{\\hbar}{2mi}\\left(\\psi^*\\frac{\\partial\\psi}{\\partial x} - \\psi\\frac{\\partial\\psi^*}{\\partial x}\\right)$$"
    }
  ],
  "phys-u3-s4": [
    {
      id: "phys-u3-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Write the quantized energy eigenvalues $E_n$ and normalized eigenfunctions $\\psi_n(x)$ for a particle of mass $m$ in a 1D infinite potential well of width $L$.",
      ans: "$$E_n = \\frac{n^2 h^2}{8mL^2} = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2}, \\qquad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right) \\quad (n = 1, 2, 3, \\dots)$$"
    },
    {
      id: "phys-u3-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Why is the ground-state (zero-point) energy $E_1$ of a particle in a 1D infinite box non-zero?",
      ans: "If $E_1 = 0$, the particle would have zero kinetic energy and hence exact zero momentum ($p = 0$, $\\Delta p = 0$) while being confined within width $\\Delta x \\le L$. This would give $\\Delta x\\cdot\\Delta p = 0 < \\hbar/2$, violating Heisenberg's uncertainty principle."
    },
    {
      id: "phys-u3-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Write the energy levels of a 1D quantum harmonic oscillator and state its zero-point energy.",
      ans: "The energy levels of a 1D quantum harmonic oscillator are:\n$$E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega \\quad (n = 0, 1, 2, \\dots)$$\nThe zero-point energy ($n = 0$) is $E_0 = \\frac{1}{2}\\hbar\\omega$."
    },
    {
      id: "phys-u3-s4-q4",
      level: "easy",
      marks: "2M",
      q: "An electron in a 1D infinite potential well has ground-state energy $E_1 = 2.0\\text{ eV}$. Find the energies of the next two excited states ($n = 2$ and $n = 3$).",
      ans: "Since $E_n = n^2 E_1$:\n- $E_2 = 2^2 \\times 2.0 = 8.0\\text{ eV}$\n- $E_3 = 3^2 \\times 2.0 = 18.0\\text{ eV}$"
    },
    {
      id: "phys-u3-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the quantized energy eigenvalues $E_n = \\frac{n^2 h^2}{8mL^2}$ and normalized wave functions $\\psi_n(x)$ for a particle in a 1D infinite potential well ($0 \\le x \\le L$).",
      ans: "Inside the well ($V = 0$), $\\frac{d^2\\psi}{dx^2} + k^2\\psi = 0$ where $k = \\frac{\\sqrt{2mE}}{\\hbar}$. General solution: $\\psi(x) = A\\sin(kx) + B\\cos(kx)$.\n1. Boundary condition $\\psi(0) = 0 \\implies B = 0$.\n2. Boundary condition $\\psi(L) = 0 \\implies A\\sin(kL) = 0 \\implies k_n L = n\\pi$ ($n = 1, 2, 3, \\dots$).\n3. Energy quantization: $E_n = \\frac{\\hbar^2 k_n^2}{2m} = \\frac{n^2\\pi^2\\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}$.\n4. Normalization: $\\int_0^L A^2 \\sin^2(n\\pi x/L)\\,dx = \\frac{A^2 L}{2} = 1 \\implies A = \\sqrt{\\frac{2}{L}}$, so $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$."
    },
    {
      id: "phys-u3-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Calculate the wavelength of the photon emitted when an electron in a 1D box of width $L = 1.0\\text{ nm}$ transitions from $n = 2$ to $n = 1$. ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $c = 3.0 \\times 10^8\\text{ m/s}$.)",
      ans: "1. Ground-state energy:\n$$E_1 = \\frac{h^2}{8m_e L^2} = \\frac{(6.626 \\times 10^{-34})^2}{8 \\times 9.11 \\times 10^{-31} \\times (1.0 \\times 10^{-9})^2} \\approx 6.024 \\times 10^{-20}\\text{ J}$$\n2. Transition energy $\\Delta E = E_2 - E_1 = (2^2 - 1^2)E_1 = 3E_1 = 1.807 \\times 10^{-19}\\text{ J}$.\n3. Photon wavelength:\n$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{1.807 \\times 10^{-19}} \\approx 1.100 \\times 10^{-6}\\text{ m} = 1100\\text{ nm}$$"
    },
    {
      id: "phys-u3-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Find the positions $x$ inside a 1D infinite well ($0 \\le x \\le L$) where the probability density $|\\psi_3(x)|^2$ is maximum and where it is zero (nodes).",
      ans: "For $n = 3$, $|\\psi_3(x)|^2 = \\frac{2}{L}\\sin^2\\left(\\frac{3\\pi x}{L}\\right)$.\n1. **Maxima:** $\\sin^2(3\\pi x/L) = 1 \\implies \\frac{3\\pi x}{L} = \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{5\\pi}{2} \\implies x = \\frac{L}{6}, \\frac{L}{2}, \\frac{5L}{6}$.\n2. **Interior nodes (zeros):** $\\sin(3\\pi x/L) = 0 \\implies \\frac{3\\pi x}{L} = \\pi, 2\\pi \\implies x = \\frac{L}{3}, \\frac{2L}{3}$ (plus boundary zeros at $x = 0, L$)."
    },
    {
      id: "phys-u3-s4-q8",
      level: "medium",
      marks: "4M",
      q: "A 1D quantum harmonic oscillator has natural frequency $\\nu = 1.0 \\times 10^{13}\\text{ Hz}$. Calculate its zero-point energy $E_0$ and the spacing $\\Delta E$ between adjacent energy levels in $\\text{eV}$.",
      ans: "1. Level spacing $\\Delta E = h\\nu = (6.626 \\times 10^{-34})(1.0 \\times 10^{13}) = 6.626 \\times 10^{-21}\\text{ J}$.\nIn $\\text{eV}$: $\\Delta E = \\frac{6.626 \\times 10^{-21}}{1.6 \\times 10^{-19}} \\approx 0.0414\\text{ eV}$.\n2. Zero-point energy: $E_0 = \\frac{1}{2}\\Delta E \\approx 0.0207\\text{ eV}$."
    },
    {
      id: "phys-u3-s4-q9",
      level: "hard",
      marks: "6M",
      q: "An electron with energy $E = 4.0\\text{ eV}$ encounters a rectangular potential barrier of height $V_0 = 8.0\\text{ eV}$ and width $a = 0.40\\text{ nm}$. Calculate the tunneling transmission probability $T \\approx e^{-2\\alpha a}$. How does $T$ change if the barrier width is doubled to $0.80\\text{ nm}$?",
      ans: "1. $V_0 - E = 4.0\\text{ eV} = 4.0 \\times 1.6 \\times 10^{-19} = 6.4 \\times 10^{-19}\\text{ J}$.\n2. Decay constant:\n$$\\alpha = \\frac{\\sqrt{2m_e(V_0 - E)}}{\\hbar} = \\frac{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times 6.4 \\times 10^{-19}}}{1.054 \\times 10^{-34}} = \\frac{1.080 \\times 10^{-24}}{1.054 \\times 10^{-34}} \\approx 1.025 \\times 10^{10}\\text{ m}^{-1}$$\n3. For $a = 0.40\\text{ nm}$: $2\\alpha a = 2(1.025 \\times 10^{10})(0.40 \\times 10^{-9}) = 8.20 \\implies T_1 \\approx e^{-8.20} \\approx 2.75 \\times 10^{-4}$.\n4. When $a$ is doubled to $0.80\\text{ nm}$, $T_2 \\approx (T_1)^2 = e^{-16.40} \\approx 7.54 \\times 10^{-8}$ (drops by a factor of $\\sim 3640$)."
    },
    {
      id: "phys-u3-s4-q10",
      level: "hard",
      marks: "6M",
      q: "For a particle in the ground state ($n = 1$) of a 1D infinite potential well ($0 \\le x \\le L$), calculate the probability of finding the particle in the central third of the box ($L/3 \\le x \\le 2L/3$).",
      ans: "1. $P = \\int_{L/3}^{2L/3} \\frac{2}{L}\\sin^2\\left(\\frac{\\pi x}{L}\\right) dx = \\frac{1}{L}\\int_{L/3}^{2L/3} \\left[1 - \\cos\\left(\\frac{2\\pi x}{L}\\right)\\right] dx$.\n2. Integrate:\n$$P = \\frac{1}{L}\\left[x - \\frac{L}{2\\pi}\\sin\\left(\\frac{2\\pi x}{L}\\right)\\right]_{L/3}^{2L/3} = \\frac{1}{3} - \\frac{1}{2\\pi}\\left[\\sin\\left(\\frac{4\\pi}{3}\\right) - \\sin\\left(\\frac{2\\pi}{3}\\right)\\right]$$\n3. Since $\\sin(4\\pi/3) = -\\frac{\\sqrt{3}}{2}$ and $\\sin(2\\pi/3) = +\\frac{\\sqrt{3}}{2}$:\n$$P = \\frac{1}{3} - \\frac{1}{2\\pi}\\left(-\\sqrt{3}\\right) = \\frac{1}{3} + \\frac{\\sqrt{3}}{2\\pi} \\approx 0.3333 + 0.2757 = 0.609 \\text{ (or } 60.9\\%\\text{)}$$"
    }
  ],
  "phys-u4-s1": [
    {
      id: "phys-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Define space lattice and basis, and write the fundamental equation relating them to a crystal structure.",
      ans: "A **space lattice** is an infinite periodic 3D array of mathematical points where every point has identical surroundings. A **basis** (motif) is a group of one or more atoms attached identically to every lattice point.\n$$\\text{Crystal Structure} = \\text{Space Lattice} + \\text{Basis}$$"
    },
    {
      id: "phys-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "How many crystal systems and Bravais lattices exist in 3D crystallography? Name the crystal system with the largest number of Bravais lattices.",
      ans: "There are **7 crystal systems** and **14 Bravais lattices** in 3D. The **Orthorhombic** crystal system ($a \\neq b \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$) has the largest number of Bravais lattices: **4** (P, C, I, F)."
    },
    {
      id: "phys-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Identify the crystal system for a unit cell with $a = 5.0\\text{ \\AA}$, $b = 6.2\\text{ \\AA}$, $c = 7.5\\text{ \\AA}$, $\\alpha = \\gamma = 90^\\circ$, and $\\beta = 105^\\circ$.",
      ans: "Since $a \\neq b \\neq c$ and $\\alpha = \\gamma = 90^\\circ \\neq \\beta$, the crystal belongs to the **Monoclinic** crystal system (which has 2 Bravais lattices: P and C)."
    },
    {
      id: "phys-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "State the axial lengths and interaxial angles for the Hexagonal and Trigonal (Rhombohedral) crystal systems.",
      ans: "- **Hexagonal:** $a = b \\neq c$; $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$ (1 Bravais lattice: P).\n- **Trigonal (Rhombohedral):** $a = b = c$; $\\alpha = \\beta = \\gamma \\neq 90^\\circ$ (1 Bravais lattice: P)."
    },
    {
      id: "phys-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Tabulate all 7 crystal systems with their axial relations, interaxial angles, and number of Bravais lattices.",
      ans: "1. **Cubic:** $a=b=c$; $\\alpha=\\beta=\\gamma=90^\\circ$ (3: P, I, F)\n2. **Tetragonal:** $a=b\\neq c$; $\\alpha=\\beta=\\gamma=90^\\circ$ (2: P, I)\n3. **Orthorhombic:** $a\\neq b\\neq c$; $\\alpha=\\beta=\\gamma=90^\\circ$ (4: P, C, I, F)\n4. **Monoclinic:** $a\\neq b\\neq c$; $\\alpha=\\gamma=90^\\circ\\neq\\beta$ (2: P, C)\n5. **Triclinic:** $a\\neq b\\neq c$; $\\alpha\\neq\\beta\\neq\\gamma\\neq 90^\\circ$ (1: P)\n6. **Trigonal:** $a=b=c$; $\\alpha=\\beta=\\gamma\\neq 90^\\circ$ (1: P)\n7. **Hexagonal:** $a=b\\neq c$; $\\alpha=\\beta=90^\\circ, \\gamma=120^\\circ$ (1: P)\nTotal = 14 Bravais lattices."
    },
    {
      id: "phys-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Calculate the volume of a monoclinic unit cell with $a = 4.0\\text{ \\AA}$, $b = 5.0\\text{ \\AA}$, $c = 6.0\\text{ \\AA}$, $\\alpha = \\gamma = 90^\\circ$, and $\\beta = 120^\\circ$.",
      ans: "For a monoclinic cell ($\\alpha = \\gamma = 90^\\circ$, angle $\\beta$ between $a$ and $c$), the volume is $V = abc\\sin\\beta$:\n$$V = (4.0)(5.0)(6.0)\\sin(120^\\circ) = 120 \\times \\frac{\\sqrt{3}}{2} \\approx 103.92\\text{ \\AA}^3$$"
    },
    {
      id: "phys-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the difference between a primitive unit cell and a conventional (non-primitive) unit cell, giving an example.",
      ans: "A **primitive unit cell** contains only **1 effective lattice point** per cell (e.g., Simple Cubic `P`: $8 \\times 1/8 = 1$). A **conventional (non-primitive) unit cell** contains **more than 1 lattice point** per cell and is chosen to display the full symmetry of the crystal (e.g., BCC `I` has 2 lattice points; FCC `F` has 4 lattice points)."
    },
    {
      id: "phys-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "A tetragonal crystal has $a = b = 3.8\\text{ \\AA}$, $c = 6.5\\text{ \\AA}$, and molecular weight $M = 120\\text{ g/mol}$ with $2$ formula units per unit cell (body-centered). Calculate its theoretical density in $\\text{g/cm}^3$. ($N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$.)",
      ans: "1. Unit cell volume $V = a^2 c = (3.8 \\times 10^{-8})^2 (6.5 \\times 10^{-8}) = 9.386 \\times 10^{-23}\\text{ cm}^3$.\n2. Density:\n$$\\rho = \\frac{n_{\\text{eff}} M}{N_A V} = \\frac{2 \\times 120}{6.022 \\times 10^{23} \\times 9.386 \\times 10^{-23}} = \\frac{240}{56.52} \\approx 4.25\\text{ g/cm}^3$$"
    },
    {
      id: "phys-u4-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Cesium chloride ($\text{CsCl}$) has a simple cubic space lattice with $a = 4.12\\text{ \\AA}$ and a two-ion basis: $\\text{Cs}^+$ at $(0,0,0)$ and $\\text{Cl}^-$ at $(\\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2})$. Determine: (a) why $\\text{CsCl}$ is Simple Cubic and NOT BCC, (b) the number of formula units per cell, and (c) the nearest-neighbor $\\text{Cs}^+-\\text{Cl}^-$ distance.",
      ans: "(a) In a true BCC lattice, the corner site and body-center site must be occupied by **identical** atoms/groups. In $\\text{CsCl}$, $(0,0,0)$ has $\\text{Cs}^+$ while $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$ has $\\text{Cl}^-$, so their surroundings are chemically different; hence the Bravais lattice is **Simple Cubic (P)** with a 2-ion basis.\n(b) Each SC cell has $1$ lattice point $\\implies 1$ $\\text{CsCl}$ formula unit ($1\\text{ Cs}^+ + 1\\text{ Cl}^-$).\n(c) Nearest-neighbor distance is half the body diagonal:\n$$d = \\frac{\\sqrt{3}}{2}a = \\frac{1.73205 \\times 4.12}{2} \\approx 3.568\\text{ \\AA}$$"
    },
    {
      id: "phys-u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "A hexagonal close-packed (HCP) unit cell has lattice parameters $a = 2.95\\text{ \\AA}$ and $c = 4.68\\text{ \\AA}$. Calculate the $c/a$ ratio, the volume of the hexagonal prism (comprising 3 primitive rhombic cells), and the total number of atoms in that hexagonal prism.",
      ans: "1. Axial ratio $c/a = 4.68 / 2.95 \\approx 1.586$ (close to ideal HCP $\\sqrt{8/3} \\approx 1.633$).\n2. Volume of one primitive rhombic cell: $V_{\\text{prim}} = a^2 c \\sin(120^\\circ) = (2.95)^2(4.68)(0.8660) \\approx 35.27\\text{ \\AA}^3$.\nVolume of the full hexagonal prism $= 3 V_{\\text{prim}} \\approx 105.81\\text{ \\AA}^3$.\n3. Effective atoms in the full HCP hexagonal prism: $12$ corners $\\times \\frac{1}{6} + 2$ face centers $\\times \\frac{1}{2} + 3$ interior atoms $= 2 + 1 + 3 = 6$ atoms (or $2$ atoms per primitive cell)."
    }
  ],
  "phys-u4-s2": [
    {
      id: "phys-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Define Atomic Packing Factor (APF) and Coordination Number (CN).",
      ans: "**APF** is the fraction of total unit cell volume actually occupied by hard-sphere atoms: $\\text{APF} = \\frac{n_{\\text{eff}} \\cdot \\frac{4}{3}\\pi r^3}{a^3}$.\n**Coordination Number (CN)** is the number of equidistant nearest-neighbor atoms surrounding any given atom in a crystal lattice."
    },
    {
      id: "phys-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the effective number of atoms ($n_{\\text{eff}}$) and coordination number (CN) for SC, BCC, and FCC unit cells.",
      ans: "- **SC:** $n_{\\text{eff}} = 1$, $CN = 6$\n- **BCC:** $n_{\\text{eff}} = 2$, $CN = 8$\n- **FCC:** $n_{\\text{eff}} = 4$, $CN = 12$"
    },
    {
      id: "phys-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Write the relation between atomic radius $r$ and lattice parameter $a$ for SC, BCC, and FCC cubic crystals.",
      ans: "- **SC:** $r = \\frac{a}{2}$\n- **BCC:** $r = \\frac{\\sqrt{3}}{4}a$\n- **FCC:** $r = \\frac{\\sqrt{2}}{4}a = \\frac{a}{2\\sqrt{2}}$"
    },
    {
      id: "phys-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Sodium has a BCC structure with lattice parameter $a = 4.29\\text{ \\AA}$. Calculate its atomic radius $r$ and nearest-neighbor distance $d$.",
      ans: "$$r = \\frac{\\sqrt{3}}{4}a = \\frac{1.73205 \\times 4.29}{4} \\approx 1.858\\text{ \\AA}$$\n$$d = 2r = \\frac{\\sqrt{3}}{2}a \\approx 3.715\\text{ \\AA}$$"
    },
    {
      id: "phys-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the Atomic Packing Factor (APF) for a Body-Centered Cubic (BCC) unit cell.",
      ans: "1. Effective atoms: $n_{\\text{eff}} = 8 \\times \\frac{1}{8} + 1 = 2$.\n2. Atoms touch along the body diagonal of length $\\sqrt{3}a$: $4r = \\sqrt{3}a \\implies r = \\frac{\\sqrt{3}}{4}a$.\n3. Volume of 2 atoms: $V_{\\text{atoms}} = 2 \\times \\frac{4}{3}\\pi r^3 = \\frac{8}{3}\\pi \\left(\\frac{\\sqrt{3}a}{4}\\right)^3 = \\frac{8}{3}\\pi \\frac{3\\sqrt{3}a^3}{64} = \\frac{\\sqrt{3}\\pi}{8}a^3$.\n4. Divide by unit cell volume $a^3$:\n$$\\text{APF}_{\\text{BCC}} = \\frac{\\sqrt{3}\\pi}{8} \\approx 0.680 \\text{ (}68.0\\%\\text{)}$$"
    },
    {
      id: "phys-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Derive the Atomic Packing Factor (APF) for a Face-Centered Cubic (FCC) unit cell.",
      ans: "1. Effective atoms: $n_{\\text{eff}} = 8 \\times \\frac{1}{8} + 6 \\times \\frac{1}{2} = 4$.\n2. Atoms touch along the face diagonal of length $\\sqrt{2}a$: $4r = \\sqrt{2}a \\implies r = \\frac{a}{2\\sqrt{2}}$.\n3. Volume of 4 atoms: $V_{\\text{atoms}} = 4 \\times \\frac{4}{3}\\pi \\left(\\frac{a}{2\\sqrt{2}}\\right)^3 = \\frac{16}{3}\\pi \\frac{a^3}{16\\sqrt{2}} = \\frac{\\pi}{3\\sqrt{2}}a^3 = \\frac{\\sqrt{2}\\pi}{6}a^3$.\n4. Divide by $a^3$:\n$$\\text{APF}_{\\text{FCC}} = \\frac{\\sqrt{2}\\pi}{6} \\approx 0.7405 \\text{ (}74.0\\%\\text{)}$$"
    },
    {
      id: "phys-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Aluminum (FCC) has atomic weight $M = 26.98\\text{ g/mol}$ and lattice constant $a = 4.05\\text{ \\AA}$. Calculate its theoretical density $\\rho$. ($N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$.)",
      ans: "For FCC, $n_{\\text{eff}} = 4$ and $a = 4.05 \\times 10^{-8}\\text{ cm} \\implies a^3 = 6.643 \\times 10^{-23}\\text{ cm}^3$.\n$$\\rho = \\frac{n_{\\text{eff}} M}{N_A a^3} = \\frac{4 \\times 26.98}{6.022 \\times 10^{23} \\times 6.643 \\times 10^{-23}} = \\frac{107.92}{40.00} \\approx 2.70\\text{ g/cm}^3$$"
    },
    {
      id: "phys-u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Show that the APF of a Simple Cubic (SC) crystal is $\\frac{\\pi}{6} \\approx 52.4\\%$, and calculate the percentage of void space.",
      ans: "1. For SC, $n_{\\text{eff}} = 1$ and atoms touch along the cube edge: $2r = a \\implies r = a/2$.\n2. $\\text{APF}_{\\text{SC}} = \\frac{1 \\times \\frac{4}{3}\\pi(a/2)^3}{a^3} = \\frac{4\\pi}{3 \\times 8} = \\frac{\\pi}{6} \\approx 0.5236$ ($52.4\\%$).\n3. Void space $= 1 - 0.5236 = 0.4764$ ($47.6\\%$)."
    },
    {
      id: "phys-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Pure iron transforms from BCC ($\\alpha$-Fe, $r_{\\text{BCC}} = 1.24\\text{ \\AA}$) to FCC ($\\gamma$-Fe, $r_{\\text{FCC}} = 1.26\\text{ \\AA}$) upon heating above $912^\\circ\\text{C}$. Calculate the percentage change in volume per atom during this BCC $\\to$ FCC transformation.",
      ans: "1. Volume per atom in BCC ($n_{\\text{eff}} = 2$, $a_{\\text{BCC}} = 4r_{\\text{BCC}}/\\sqrt{3}$):\n$$a_{\\text{BCC}} = \\frac{4 \\times 1.24}{1.73205} = 2.8637\\text{ \\AA} \\implies V_{\\text{atom, BCC}} = \\frac{a_{\\text{BCC}}^3}{2} = \\frac{23.484}{2} = 11.742\\text{ \\AA}^3$$\n2. Volume per atom in FCC ($n_{\\text{eff}} = 4$, $a_{\\text{FCC}} = 2\\sqrt{2}\\,r_{\\text{FCC}}$):\n$$a_{\\text{FCC}} = 2.8284 \\times 1.26 = 3.5638\\text{ \\AA} \\implies V_{\\text{atom, FCC}} = \\frac{a_{\\text{FCC}}^3}{4} = \\frac{45.263}{4} = 11.316\\text{ \\AA}^3$$\n3. Percentage volume change:\n$$\\frac{V_{\\text{FCC}} - V_{\\text{BCC}}}{V_{\\text{BCC}}} \\times 100\\% = \\frac{11.316 - 11.742}{11.742} \\times 100\\% \\approx -3.63\\%$$\n(The volume contracts by $3.63\\%$ because FCC is closer-packed.)"
    },
    {
      id: "phys-u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "A cubic metal of atomic weight $M = 52.00\\text{ g/mol}$ has density $\\rho = 7.19\\text{ g/cm}^3$ and lattice constant $a = 2.88\\text{ \\AA}$. Determine whether its crystal structure is SC, BCC, or FCC, and find its atomic radius $r$.",
      ans: "1. Solve $\\rho = \\frac{n_{\\text{eff}} M}{N_A a^3}$ for $n_{\\text{eff}}$:\n$$n_{\\text{eff}} = \\frac{\\rho N_A a^3}{M} = \\frac{7.19 \\times 6.022 \\times 10^{23} \\times (2.88 \\times 10^{-8})^3}{52.00} = \\frac{7.19 \\times 6.022 \\times 2.389}{52.00} = \\frac{103.44}{52.00} \\approx 1.99 \\approx 2$$\n2. Since $n_{\\text{eff}} = 2$, the crystal structure is **Body-Centered Cubic (BCC)** (Chromium).\n3. Atomic radius: $r = \\frac{\\sqrt{3}}{4}a = \\frac{1.73205 \\times 2.88}{4} \\approx 1.247\\text{ \\AA}$."
    }
  ],
  "phys-u4-s3": [
    {
      id: "phys-u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Define Schottky defect and Frenkel defect in ionic crystals.",
      ans: "- **Schottky Defect:** A pair vacancy formed when an equal number of cations and anions are missing from their normal lattice sites.\n- **Frenkel Defect:** A point dislocation formed when an ion (usually a smaller cation) leaves its normal lattice site and occupies an interstitial void."
    },
    {
      id: "phys-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Which defect lowers the density of a crystal and which leaves the density unchanged? Why?",
      ans: "- **Schottky defect** lowers the density because ions leave the bulk lattice, reducing mass at constant volume.\n- **Frenkel defect** leaves the density unchanged because displaced ions remain inside the crystal at interstitial sites, conserving total mass and volume."
    },
    {
      id: "phys-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Name two ionic crystals that predominantly exhibit Schottky defects, two that exhibit Frenkel defects, and one crystal that exhibits both.",
      ans: "- **Schottky:** $\\text{NaCl}$, $\\text{KCl}$ (also $\\text{KBr}$, $\\text{CsCl}$).\n- **Frenkel:** $\\text{AgCl}$, $\\text{ZnS}$ (also $\\text{AgI}$).\n- **Both defects:** Silver Bromide ($\\text{AgBr}$)."
    },
    {
      id: "phys-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "How do coordination number and ionic radius ratio ($r_+/r_-$) favor Schottky vs. Frenkel defects?",
      ans: "- **Schottky defects** are favored in crystals with **high coordination number** ($CN = 6$ or $8$) and **comparable cation/anion sizes** ($r_+/r_- \\approx 1$).\n- **Frenkel defects** are favored in crystals with **low coordination number** ($CN = 4$) and a **large size difference** ($r_+ \\ll r_-$)."
    },
    {
      id: "phys-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Schottky and Frenkel defects across any six physical parameters.",
      ans: "1. **Mechanism:** Pair vacancy (Schottky) vs. cation interstitial dislocation (Frenkel).\n2. **Density:** Decreases (Schottky) vs. unchanged (Frenkel).\n3. **Radius Ratio:** $r_+/r_- \\approx 1$ vs. $r_+ \\ll r_-$.\n4. **Coordination Number:** High ($6, 8$) vs. low ($4$).\n5. **Dielectric Constant:** Negligible change vs. increases due to charge crowding.\n6. **Equilibrium Concentration:** $n_s \\approx N e^{-E_s/(2k_B T)}$ vs. $n_f \\approx \\sqrt{N N_i} e^{-E_f/(2k_B T)}$."
    },
    {
      id: "phys-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Calculate the equilibrium concentration of Schottky defects in $\\text{NaCl}$ at $T = 800\\text{ K}$, given $N = 2.2 \\times 10^{28}\\text{ m}^{-3}$ and $E_s = 2.1\\text{ eV}$. ($k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$.)",
      ans: "1. Compute exponent $\\frac{E_s}{2k_B T} = \\frac{2.1}{2 \\times 8.617 \\times 10^{-5} \\times 800} = \\frac{2.1}{0.13787} \\approx 15.232$.\n2. $n_s \\approx N e^{-15.232} = 2.2 \\times 10^{28} \\times 2.426 \\times 10^{-7} \\approx 5.34 \\times 10^{21}\\text{ m}^{-3}$."
    },
    {
      id: "phys-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Why do Frenkel defects increase the dielectric constant of an ionic crystal while Schottky defects have negligible effect?",
      ans: "In a Frenkel defect, a cation moves into a nearby interstitial site, creating a localized electric dipole (interstitial cation + vacant site) with charge crowding and high local lattice strain. Under an external electric field, these defect dipoles enhance polarization, increasing the dielectric constant. Schottky pair vacancies are distributed symmetrically without interstitial charge crowding."
    },
    {
      id: "phys-u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "At $T = 1000\\text{ K}$, the fraction of Schottky defects in a crystal is $n_s / N = 1.0 \\times 10^{-5}$. Estimate the Schottky pair formation energy $E_s$ in $\\text{eV}$. ($k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$.)",
      ans: "From $\\frac{n_s}{N} = e^{-E_s/(2k_B T)} = 10^{-5}$:\n$$\\frac{E_s}{2k_B T} = \\ln(10^5) \\approx 11.5129$$\n$$E_s = 2 k_B T \\ln(10^5) = 2 \\times 8.617 \\times 10^{-5} \\times 1000 \\times 11.5129 \\approx 1.984\\text{ eV}$$"
    },
    {
      id: "phys-u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "In an ionic crystal, the Frenkel defect concentration is $n_f = 1.0 \\times 10^{18}\\text{ m}^{-3}$ at $T_1 = 500\\text{ K}$, with formation energy $E_f = 1.50\\text{ eV}$. Predict the Frenkel defect concentration at $T_2 = 1000\\text{ K}$. ($k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$.)",
      ans: "1. Taking the ratio $n_f(T_2) / n_f(T_1)$ cancels $\\sqrt{N N_i}$:\n$$\\frac{n_f(T_2)}{n_f(T_1)} = \\exp\\left[\\frac{E_f}{2k_B}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]$$\n2. Compute the exponent:\n$$\\frac{1.50}{2 \\times 8.617 \\times 10^{-5}}\\left(\\frac{1}{500} - \\frac{1}{1000}\\right) = 8703.7 \\times 10^{-3} = 8.7037$$\n3. $n_f(1000\\text{ K}) = 1.0 \\times 10^{18} \\times e^{8.7037} \\approx 1.0 \\times 10^{18} \\times 6025 \\approx 6.03 \\times 10^{21}\\text{ m}^{-3}$."
    },
    {
      id: "phys-u4-s3-q10",
      level: "hard",
      marks: "6M",
      q: "A crystal has $N = 1.0 \\times 10^{28}\\text{ lattice sites/m}^3$ and $N_i = 2.0 \\times 10^{28}\\text{ interstitial sites/m}^3$ with Frenkel formation energy $E_f = 1.60\\text{ eV}$. Calculate the equilibrium concentration of Frenkel defects at $T = 600\\text{ K}$.",
      ans: "1. Pre-exponential factor: $\\sqrt{N N_i} = \\sqrt{1.0 \\times 10^{28} \\times 2.0 \\times 10^{28}} = \\sqrt{2}\\times 10^{28} \\approx 1.414 \\times 10^{28}\\text{ m}^{-3}$.\n2. Exponent: $\\frac{E_f}{2k_B T} = \\frac{1.60}{2 \\times 8.617 \\times 10^{-5} \\times 600} = \\frac{1.60}{0.10340} \\approx 15.473$.\n3. $n_f = 1.414 \\times 10^{28} \\times e^{-15.473} \\approx 1.414 \\times 10^{28} \\times 1.906 \\times 10^{-7} \\approx 2.70 \\times 10^{21}\\text{ m}^{-3}$."
    }
  ],
  "phys-u4-s4": [
    {
      id: "phys-u4-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Write the Fermi-Dirac distribution function $f(E)$ and state its value at $E = E_F$ for any $T > 0\\text{ K}$.",
      ans: "$$f(E) = \\frac{1}{e^{(E - E_F)/(k_B T)} + 1}$$\nAt $E = E_F$ for any $T > 0\\text{ K}$, $f(E_F) = \\frac{1}{e^0 + 1} = 0.5$ ($50\\%$ occupation probability)."
    },
    {
      id: "phys-u4-s4-q2",
      level: "easy",
      marks: "2M",
      q: "State two major failures of the classical Drude-Lorentz free electron theory of metals.",
      ans: "1. **Specific Heat Catastrophe:** Classical theory predicts electronic specific heat $C_{v,\\text{el}} = \\frac{3}{2}R$, which is $\\sim 100$ times larger than the observed value ($\\sim 0.01 R$) at room temperature.\n2. **Paramagnetic Susceptibility:** Classical theory predicts Curie-law temperature dependence $\\chi \\propto 1/T$, whereas metallic electron paramagnetism is experimentally nearly independent of temperature."
    },
    {
      id: "phys-u4-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Define Fermi energy $E_F(0)$ at $T = 0\\text{ K}$ and write its formula in terms of free-electron number density $n$.",
      ans: "Fermi energy $E_F(0)$ is the maximum kinetic energy of occupied electron states at absolute zero ($T = 0\\text{ K}$). Its formula is:\n$$E_F(0) = \\frac{\\hbar^2}{2m_e}(3\\pi^2 n)^{2/3}$$"
    },
    {
      id: "phys-u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Write the Richardson-Dushman equation for thermionic emission and define each symbol.",
      ans: "$$J = A T^2 e^{-\\phi/(k_B T)}$$\nwhere $J$ is thermionic emission current density, $A = \\frac{4\\pi m e k_B^2}{h^3}$ is the Richardson constant, $T$ is absolute temperature, $\\phi$ is the metal work function, and $k_B$ is Boltzmann's constant."
    },
    {
      id: "phys-u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the expression for Fermi energy $E_F(0) = \\frac{\\hbar^2}{2m_e}(3\\pi^2 n)^{2/3}$ at $0\\text{ K}$ from the 3D density of states $g(E)$.",
      ans: "The 3D density of states (including spin degeneracy $2$) is $g(E)\\,dE = \\frac{V}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2} E^{1/2}\\,dE$.\nAt $T = 0\\text{ K}$, $f(E) = 1$ for $E \\le E_F(0)$ and $0$ for $E > E_F(0)$. Total electrons $N$:\n$$N = \\int_0^{E_F(0)} g(E)\\,dE = \\frac{V}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2} \\frac{2}{3}[E_F(0)]^{3/2} = \\frac{V}{3\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2} [E_F(0)]^{3/2}$$\nSetting $n = N/V$ and raising both sides to the $2/3$ power:\n$$E_F(0) = \\frac{\\hbar^2}{2m_e}(3\\pi^2 n)^{2/3}$$"
    },
    {
      id: "phys-u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Copper has free-electron density $n = 8.47 \\times 10^{28}\\text{ m}^{-3}$. Calculate its Fermi energy $E_F(0)$ in $\\text{eV}$. ($\\hbar = 1.054 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$.)",
      ans: "1. $3\\pi^2 n = 3(9.8696)(8.47 \\times 10^{28}) = 2.508 \\times 10^{30}\\text{ m}^{-3}$.\n2. $(2.508 \\times 10^{30})^{2/3} = 1.846 \\times 10^{20}\\text{ m}^{-2}$.\n3. $E_F(0) = \\frac{(1.054 \\times 10^{-34})^2}{2 \\times 9.11 \\times 10^{-31}} \\times 1.846 \\times 10^{20} = 1.125 \\times 10^{-18}\\text{ J}$.\n4. In $\\text{eV}$: $E_F(0) = \\frac{1.125 \\times 10^{-18}}{1.6 \\times 10^{-19}} \\approx 7.03\\text{ eV}$."
    },
    {
      id: "phys-u4-s4-q7",
      level: "medium",
      marks: "4M",
      q: "At what temperature $T$ is the Fermi-Dirac occupation probability $f(E) = 0.10$ for an energy level $0.20\\text{ eV}$ above the Fermi level? ($k_B = 8.617 \\times 10^{-5}\\text{ eV/K}$.)",
      ans: "1. From $f(E) = \\frac{1}{e^{(E - E_F)/(k_B T)} + 1} = 0.10 \\implies e^{(E - E_F)/(k_B T)} + 1 = 10 \\implies e^{(E - E_F)/(k_B T)} = 9$.\n2. Take natural log: $\\frac{E - E_F}{k_B T} = \\ln 9 \\approx 2.1972$.\n3. Solve for $T$:\n$$T = \\frac{0.20}{8.617 \\times 10^{-5} \\times 2.1972} \\approx 1056\\text{ K}$$"
    },
    {
      id: "phys-u4-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Copper has electrical conductivity $\\sigma = 5.9 \\times 10^7\\text{ S/m}$ and free-electron density $n = 8.47 \\times 10^{28}\\text{ m}^{-3}$. Using Drude's formula $\\sigma = \\frac{n e^2 \\tau}{m_e}$, calculate the relaxation time $\\tau$ of conduction electrons.",
      ans: "$$\\tau = \\frac{m_e \\sigma}{n e^2} = \\frac{9.11 \\times 10^{-31} \\times 5.9 \\times 10^7}{8.47 \\times 10^{28} \\times (1.6 \\times 10^{-19})^2} = \\frac{5.375 \\times 10^{-23}}{2.168 \\times 10^{-9}} \\approx 2.48 \\times 10^{-14}\\text{ s}$$"
    },
    {
      id: "phys-u4-s4-q9",
      level: "hard",
      marks: "6M",
      q: "For a metal at $T = 0\\text{ K}$, prove that the average kinetic energy per free electron is $\\langle E \\rangle = \\frac{3}{5} E_F(0)$, and evaluate $\\langle E \\rangle$ for copper ($E_F(0) = 7.03\\text{ eV}$).",
      ans: "1. Total energy of $N$ electrons at $0\\text{ K}$:\n$$U_0 = \\int_0^{E_F(0)} E\\,g(E)\\,dE = C \\int_0^{E_F(0)} E^{3/2}\\,dE = \\frac{2}{5} C [E_F(0)]^{5/2}$$\nwhere $C = \\frac{V}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2}$.\n2. Since $N = \\int_0^{E_F(0)} g(E)\\,dE = \\frac{2}{3} C [E_F(0)]^{3/2}$:\n$$\\langle E \\rangle = \\frac{U_0}{N} = \\frac{\\frac{2}{5} C [E_F(0)]^{5/2}}{\\frac{2}{3} C [E_F(0)]^{3/2}} = \\frac{3}{5} E_F(0)$$\n3. For copper: $\\langle E \\rangle = \\frac{3}{5}(7.03\\text{ eV}) \\approx 4.22\\text{ eV}$."
    },
    {
      id: "phys-u4-s4-q10",
      level: "hard",
      marks: "6M",
      q: "A thoriated tungsten cathode has work function $\\phi = 2.60\\text{ eV}$ and Richardson constant $A = 3.0\\text{ A/cm}^2\\text{K}^2$. Calculate the thermionic emission current density $J$ at $T = 2000\\text{ K}$, and find the total emission current from a cylindrical filament of diameter $0.50\\text{ mm}$ and length $4.0\\text{ cm}$.",
      ans: "1. $\\frac{\\phi}{k_B T} = \\frac{2.60}{8.617 \\times 10^{-5} \\times 2000} = \\frac{2.60}{0.17234} \\approx 15.086$.\n2. $J = A T^2 e^{-15.086} = 3.0 \\times (2000)^2 \\times 2.807 \\times 10^{-7} = 1.2 \\times 10^7 \\times 2.807 \\times 10^{-7} \\approx 3.37\\text{ A/cm}^2$.\n3. Lateral surface area of filament ($r = 0.025\\text{ cm}$, $L = 4.0\\text{ cm}$):\n$$S = 2\\pi r L = 2\\pi (0.025)(4.0) = 0.2\\pi \\approx 0.6283\\text{ cm}^2$$\n4. Total emission current: $I = J \\cdot S = 3.37 \\times 0.6283 \\approx 2.12\\text{ A}$."
    }
  ]
};
