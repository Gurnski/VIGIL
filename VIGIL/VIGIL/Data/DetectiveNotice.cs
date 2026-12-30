namespace VIGIL.Data
{
    /// <summary>
    ///  Whether the Detective has been switched off, and what the app says in its place. While it
    ///  is, no question is sent, the buttons that ask one are hidden, and saved chats can only be read.
    ///  The web viewer's twin is <c>web/src/detective/closed.ts</c>: change both, words included.
    /// </summary>
    public static class DetectiveNotice
    {
        // Not a const, so the code for an open Detective still compiles without unreachable-code warnings.
        public static readonly bool Closed = true;

        public const string Heading = "The Detective has closed";

        public const string Text = "The AI behind it has been switched off, so it no longer takes questions. "
            + "Everything else in VIGIL still works: the globe, the findings and their evidence, and the zones you draw yourself.";

        public const string Thanks = "Thank you to everyone who built VIGIL, tried it, or put a question to the Detective.";
    }
}
