# Assessment 1 Verbal / Written Justification

## Design approach

The interface was designed around a simple teacher workflow: configure an activity, preview the result, and generate a portable classroom file. I used separate Home, About, Wordle, Word Search and Settings routes so the purpose of each page is immediately clear and the project can expand in later assessments without making one page overloaded. The global header provides primary navigation on larger screens and a compact hamburger menu on smaller screens. The same footer appears on every page with student and assessment information, which creates consistency and meets the required interface structure.

The visual design uses a restrained card-based layout, generous spacing, readable typography and a single accent colour. Configuration controls sit beside a live preview on wide screens and stack vertically on smaller screens. This layout allows teachers to see the effect of a setting without moving to another page. The design avoids decorative complexity because the intended users need to create learning activities efficiently rather than explore a content-heavy site.

## Component structure and scalability

The application uses the Next.js App Router and React components. Shared concerns are separated from activity-specific logic. `Shell` manages navigation, header and footer. `ThemeProvider` manages persistent presentation preferences. `phonemes.ts` contains the Assessment 1 HCE corpus subset, the supplied keyboard structure and readable phoneme hint labels. `WordleBuilder` and `WordSearchBuilder` each own their game configuration, preview state and HTML-export logic.

This separation makes the prototype scalable. In a later assessment, the local `WORDS` array could be replaced by data returned from a database or API without redesigning the navigation or visual shell. Similarly, additional activity types could reuse the same cards, fields, theme and download patterns. React is particularly suitable because the interface can be broken into reusable components and each preview can react immediately to state changes.

## Wordle decisions

The Wordle builder treats each phoneme as one game unit rather than splitting text into ordinary characters. This matters for symbols such as `tʃ`, `dʒ`, `iː` and diphthongs, which visually contain multiple characters but represent one phoneme in the supplied material. The teacher chooses one target word, as required for Assessment 1, and can set the number of guesses and whether hints are shown. The preview uses green for a correct phoneme in the correct position, amber for a phoneme that appears elsewhere and grey for an absent phoneme. The answer's English equivalence appears when the activity ends.

The on-screen keyboard is based on the supplied HCE keyboard. Each button has a title and accessible name such as `/θ/ — TH (as in thin)`. This gives a quick explanation without forcing extra text into the main game grid. The standalone generated HTML contains its own CSS, JavaScript, target word and keyboard data, so it remains playable without the Next.js application or an internet connection.

## Word Search decisions

The Word Search uses a small fixed list of three to five phoneme words, consistent with the Assessment 1 scope. A random placement algorithm attempts horizontal, vertical and diagonal directions and fills unused cells from the same phoneme pool. The builder lets the teacher regenerate the grid before export. In the playable preview, a user selects the first and last cells of a straight line. This interaction works with pointer input and with keyboard focus because every grid cell is a native button.

The supplied standalone Word Search example informed the layout and eight-direction placement concept. I adapted the interaction to use button cells and explicit start/end selection because native buttons provide a clearer keyboard focus model than mouse-drag-only cells.

## Usability and accessibility

Accessibility influenced both the visual system and the interaction model. Controls use semantic HTML labels and buttons, focus indicators are deliberately visible, and game feedback is announced through `aria-live` status regions. The responsive layout avoids horizontal page-level scrolling, while the game grid itself can scroll when necessary on very narrow devices. Text and controls maintain strong foreground/background contrast in both themes. A reduced-motion media query avoids unnecessary motion for users who prefer it.

Keyboard access was treated as a core requirement rather than an optional enhancement. Wordle can be completed entirely using focusable phoneme buttons plus Enter and Delete controls. Word Search cells are buttons, so a user can Tab to a start cell, activate it with Enter or Space, then activate an end cell. Hover hints are also exposed in accessible names so the information is not available only to mouse users.

## Themes and persistence

The Settings page provides light and dark themes and an optional compact layout. Preferences are written to browser cookies and read when the application loads. Cookies were chosen because the brief explicitly requires theme persistence in cookies. CSS custom properties allow the entire interface to switch themes consistently rather than styling individual pages separately.

## Trade-offs

Assessment 1 is intentionally frontend-only, so I did not add authentication, a database, teacher accounts or dynamic corpus management. The word selection is deliberately constrained to the supplied corpus subset. The generated activities are also self-contained rather than depending on the main application. This increases the amount of export code but directly supports the requirement that teachers can download one HTML file and open it in a normal browser.

Another trade-off is keeping the visual design professional but restrained. More animation and decorative graphics could make the interface look more complex, but they would not improve the teacher's core task and could reduce clarity. The design therefore prioritises workflow, accessibility and maintainability over visual novelty.

## Project continuity

The resulting frontend establishes a reusable foundation for later assessments. The current hard-coded corpus can be replaced by database-driven word management, additional settings can be added to the existing builders, and generated activities can become richer without changing the overall teacher workflow. This satisfies the immediate frontend requirements while keeping the codebase suitable for continued development.
