/**
 * Whether the Detective has been switched off. While it is, its place shows a notice in place
 * of the chat, the buttons that ask it something are not shown, and nothing is sent to it.
 * The desktop app's twin is Data/DetectiveNotice.cs: change both, words included.
 */
export const detectiveClosed: boolean = true;

export const closedNotice = {
  heading: 'The Detective has closed',
  text: "The AI behind it has been switched off, so it no longer takes questions. Everything else in VIGIL still works: the globe, the findings and their evidence, and the zones you draw yourself.",
  thanks: 'Thank you to everyone who built VIGIL, tried it, or put a question to the Detective.',
};
