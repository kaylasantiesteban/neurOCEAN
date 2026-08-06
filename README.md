# neurOCEAN

**Swimming out of the stigma**

neurOCEAN is an educational website designed to raise awareness about neurodiversity and help families, educators, and business owners create more inclusive environments.

The project was created by Kode With Klossy scholars Charleen Chen, Destiny Duran, and Kayla Santiesteban.

## About the Project

Misconceptions and a lack of understanding can contribute to stigma surrounding neurodiversity. neurOCEAN aims to challenge that stigma by sharing educational information, practical guidance, and resources for supporting neurodivergent people.

The website provides content tailored to three audiences:

- Families supporting neurodivergent children
- Educators creating inclusive learning environments
- Business owners building inclusive workplaces

## Features

- An introduction to neurOCEAN and its mission
- Information for families, educators, and business owners
- Curated neurodiversity resources
- An interactive quiz about neurodivergent-friendly environments
- A slideshow featuring ocean-themed illustrations
- Team member profiles
- A newsletter subscription modal
- Responsive page styling

## Neurodivergent-Friendly Environment Quiz

The website includes a 10-question quiz that asks users about accessibility and inclusion in their environment.

Topics include:

- Low-noise spaces
- Low-light areas
- Sensory-friendly colors and smells
- Nonverbal communication options
- Opportunities for movement
- Predictable routines
- Text-to-audio resources
- Organized spaces

JavaScript and jQuery calculate the result based on the user's answers and provide suggestions for improving the environment.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- jQuery
- Google Fonts
- Font Awesome

This is a static front-end project and does not require a database or back-end server.

## Project Structure

```text
neurOCEAN/
├── index.html             # Home page and project mission
├── style.css              # Home page styling
├── script.js              # Slideshow and subscription modal
├── learnmore.html         # Educational resources
├── learnmore.css          # Resource page styling
├── family.html            # Information for families
├── family.css             # Family page styling
├── educator.html          # Information for educators
├── educator.css           # Educator page styling
├── businessowner.html     # Information for business owners
├── businessowner.css      # Business owner page styling
├── quiz.html              # Environment quiz
├── quiz.css               # Quiz styling
├── quiz.js                # Quiz scoring and feedback
└── LICENSE                # Project license
```

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/kaylasantiesteban/neurOCEAN.git
```

2. Move into the project directory:

```bash
cd neurOCEAN
```

3. Open `index.html` in a web browser.

You can also run the project with a local development server. If you have Python installed, run:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Pages

### Home

Introduces the neurOCEAN mission, project creators, slideshow, and audience-specific navigation.

### Learn More

Provides external resources covering neurodiversity in education, workplaces, and families.

### Families

Offers guidance for accepting, nurturing, and supporting neurodivergent children.

### Educators

Encourages educators to recognize students' strengths and maintain communication between school and home.

### Business Owners

Discusses building a workplace that understands and supports a neurodiverse workforce.

### Quiz

Helps users reflect on whether their school, workplace, or other environment accommodates neurodivergent people.

## Possible Future Improvements

- Make the search field functional
- Connect the newsletter form to an email service
- Add form validation and submission confirmation
- Replace placeholder social media links
- Improve keyboard navigation and accessibility
- Add more educational resources
- Add automated tests for the quiz
- Host image assets within the repository
- Expand quiz feedback based on individual answers

## Contributors

- Charleen Chen
- Destiny Duran
- [Kayla Santiesteban](https://github.com/kaylasantiesteban)

Created as a Kode With Klossy project.

## License

This project is available under the license included in the repository.
